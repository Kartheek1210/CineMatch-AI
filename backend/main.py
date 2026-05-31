import os
import json
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List

from downloader import fetch_data
from recommender import recommender

app = FastAPI(title="Movie Recommendation System API")

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # React dev server or local HTML files
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_DIR = os.path.join(BASE_DIR, "database")
RATINGS_FILE = os.path.join(DB_DIR, "ratings.json")

# Model schemas
class RatingRequest(BaseModel):
    movie_title: str
    rating: float

# Startup Event: Ensure data exists and is preprocessed
@app.on_event("startup")
def startup_event():
    print("API starting up. Checking dataset status...")
    fetch_data()
    recommender.load_data()
    print("Startup complete. Data structures prepared!")

# Helper to read/write active user ratings
def get_user_ratings() -> dict:
    if os.path.exists(RATINGS_FILE):
        try:
            with open(RATINGS_FILE, 'r') as f:
                return json.load(f)
        except:
            return {}
    return {}

def save_user_ratings(ratings: dict):
    if not os.path.exists(DB_DIR):
        os.makedirs(DB_DIR)
    with open(RATINGS_FILE, 'w') as f:
        json.dump(ratings, f, indent=2)

@app.get("/")
def read_root():
    return {"message": "Movie Recommendation System API is active", "status": "running"}

@app.get("/api/movies")
def get_movies(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    genre: Optional[str] = None,
    sort_by: str = Query("popularity", regex="^(popularity|vote_average|release_date)$")
):
    """
    Returns a paginated list of movies, optionally filtered by genre.
    """
    df = recommender.movies_df.copy()
    
    # Filter by genre if provided
    if genre:
        df = df[df['genres_list'].apply(lambda genres: genre.lower() in [g.lower() for g in genres])]
        
    # Sort
    if sort_by == "popularity":
        df = df.sort_values(by="popularity", ascending=False)
    elif sort_by == "vote_average":
        df = df.sort_values(by="vote_average", ascending=False)
    elif sort_by == "release_date":
        df = df.sort_values(by="release_date", ascending=False)
        
    # Paginate
    total = len(df)
    start_idx = (page - 1) * limit
    end_idx = start_idx + limit
    
    paginated_df = df.iloc[start_idx:end_idx]
    movies = paginated_df.drop(columns=['soup']).to_dict(orient='records')
    
    # Get all unique genres for filtering headers
    all_genres = set()
    for g_list in recommender.movies_df['genres_list']:
        all_genres.update(g_list)
        
    return {
        "total": total,
        "page": page,
        "limit": limit,
        "genres": sorted(list(all_genres)),
        "movies": movies
    }

@app.get("/api/search")
def search_movies(q: str = Query("", min_length=1)):
    """
    Searches for movies by prefix or partial title match, returning top autocomplete suggestions.
    """
    if not q:
        return []
    
    # Filter movies containing the search query in their title
    matches = recommender.movies_df[recommender.movies_df['title'].str.lower().str.contains(q.lower())]
    # Sort matches by popularity
    matches_sorted = matches.sort_values(by="popularity", ascending=False).head(10)
    
    return matches_sorted.drop(columns=['soup']).to_dict(orient='records')

@app.get("/api/movies/{movie_id}")
def get_movie(movie_id: int):
    """
    Fetches full metadata details of a specific movie.
    """
    movie = recommender.get_movie_details(movie_id)
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    return movie

@app.get("/api/recommend/content/{movie_id}")
def get_content_recommendations(movie_id: int, limit: int = Query(10, ge=1, le=20)):
    """
    Fetches Content-Based Recommendations for a given movie based on text similarity.
    """
    movie = recommender.get_movie_details(movie_id)
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    
    recs = recommender.recommend_content(movie['title'], top_n=limit)
    return recs

@app.get("/api/recommend/collaborative")
def get_collaborative_recommendations(limit: int = Query(10, ge=1, le=20)):
    """
    Fetches Personalized Recommendations using User-Based Collaborative Filtering.
    Calculates suggestions in real-time based on current active user star ratings.
    """
    user_ratings = get_user_ratings()
    recs = recommender.recommend_collaborative(user_ratings, top_n=limit)
    return recs

@app.get("/api/ratings")
def get_ratings():
    """
    Gets the current active user rating dictionary.
    """
    return get_user_ratings()

@app.post("/api/rate")
def rate_movie(req: RatingRequest):
    """
    Saves a rating for a movie (1 to 5 stars) from the active user, triggering collaborative filters updates.
    """
    if req.rating < 1.0 or req.rating > 5.0:
        raise HTTPException(status_code=400, detail="Rating must be between 1.0 and 5.0 stars")
        
    ratings = get_user_ratings()
    ratings[req.movie_title] = req.rating
    save_user_ratings(ratings)
    
    return {"message": f"Rating of {req.rating} for '{req.movie_title}' saved successfully.", "current_ratings": ratings}

@app.post("/api/ratings/clear")
def clear_ratings():
    """
    Clears all active user ratings to reset recommendations.
    """
    save_user_ratings({})
    return {"message": "All ratings cleared successfully."}

class MovieRequest(BaseModel):
    id: int
    title: str
    tagline: Optional[str] = ""
    overview: Optional[str] = ""
    popularity: Optional[float] = 1.0
    vote_average: Optional[float] = 0.0
    vote_count: Optional[int] = 0
    release_date: Optional[str] = "Unknown"
    runtime: Optional[int] = 0
    genres_list: Optional[List[str]] = []
    keywords_list: Optional[List[str]] = []
    cast_list: Optional[List[str]] = []
    director: Optional[str] = ""

@app.post("/api/movies")
def add_new_movie(req: MovieRequest):
    """
    Administrative Endpoint: Adds a new movie record to the system catalog.
    """
    # Check if ID already exists
    exists = not recommender.movies_df[recommender.movies_df['id'] == req.id].empty
    if exists:
        raise HTTPException(status_code=400, detail=f"Movie with ID {req.id} already exists.")
        
    try:
        new_movie = recommender.add_movie(req.dict())
        return {"message": "Movie added successfully", "movie": new_movie}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/api/movies/{movie_id}")
def update_existing_movie(movie_id: int, req: MovieRequest):
    """
    Administrative Endpoint: Updates details of an existing movie catalog record.
    """
    try:
        updated = recommender.update_movie(movie_id, req.dict())
        if not updated:
            raise HTTPException(status_code=404, detail="Movie not found.")
        return {"message": "Movie updated successfully", "movie": updated}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/movies/{movie_id}")
def delete_existing_movie(movie_id: int):
    """
    Administrative Endpoint: Deletes a movie from the catalog.
    """
    try:
        success = recommender.delete_movie(movie_id)
        if not success:
            raise HTTPException(status_code=404, detail="Movie not found.")
        return {"message": f"Movie with ID {movie_id} deleted successfully."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
