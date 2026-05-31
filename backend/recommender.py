import os
import json
import pickle
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DB_DIR = os.path.join(BASE_DIR, "database")
CACHE_FILE = os.path.join(BASE_DIR, "recommender_cache.pkl")

# Ensure database directory exists
if not os.path.exists(DB_DIR):
    os.makedirs(DB_DIR)

class MovieRecommender:
    def __init__(self):
        self.movies_df = None
        self.tfidf_matrix = None
        self.cosine_sim = None
        self.movies_list = []
        self.simulated_users = {}
        
    def load_data(self):
        movies_path = os.path.join(DATA_DIR, "tmdb_5000_movies.csv")
        credits_path = os.path.join(DATA_DIR, "tmdb_5000_credits.csv")
        
        if not os.path.exists(movies_path) or not os.path.exists(credits_path):
            raise FileNotFoundError("Dataset CSVs not found. Please run downloader.py first.")
            
        print("Loading datasets and building ML matrices...")
        movies = pd.read_csv(movies_path)
        credits = pd.read_csv(credits_path)
        
        # Merge on ID
        # TMDB credits has movie_id, movies has id
        if 'movie_id' in credits.columns:
            credits = credits.rename(columns={'movie_id': 'id'})
        
        # Drop duplicate columns except id and title
        credits_clean = credits[['id', 'cast', 'crew']]
        df = pd.merge(movies, credits_clean, on='id', how='inner')
        
        # Process and clean genres, keywords, cast, crew
        def safe_json_parse(val, default=[]):
            if pd.isna(val):
                return default
            try:
                return json.loads(val)
            except:
                return default
                
        def get_names(json_list, key='name', limit=5):
            items = safe_json_parse(json_list)
            return [x[key] for x in items[:limit]] if isinstance(items, list) else []
            
        def get_director(crew_json):
            items = safe_json_parse(crew_json)
            for x in items:
                if x.get('job') == 'Director':
                    return x.get('name')
            return ""

        # Extract textual tags
        df['genres_list'] = df['genres'].apply(lambda x: get_names(x))
        df['keywords_list'] = df['keywords'].apply(lambda x: get_names(x))
        df['cast_list'] = df['cast'].apply(lambda x: get_names(x, limit=3))
        df['director'] = df['crew'].apply(get_director)
        df['overview'] = df['overview'].fillna('')
        
        # Create tag soup for similarity vectors
        def create_soup(row):
            # Clean spaces from names to prevent "Sam Worthington" matching "Sam Rockwell"
            genres = [x.replace(" ", "").lower() for x in row['genres_list']]
            keywords = [x.replace(" ", "").lower() for x in row['keywords_list']]
            cast = [x.replace(" ", "").lower() for x in row['cast_list']]
            director = row['director'].replace(" ", "").lower() if row['director'] else ""
            
            soup = row['overview'] + " " + " ".join(genres) + " " + " ".join(keywords) + " " + " ".join(cast) + " " + director
            return soup
            
        df['soup'] = df.apply(create_soup, axis=1)
        
        # Keep clean columns for serving
        self.movies_df = df[[
            'id', 'title', 'tagline', 'overview', 'popularity', 
            'vote_average', 'vote_count', 'release_date', 'runtime', 
            'genres_list', 'keywords_list', 'cast_list', 'director', 'soup'
        ]].copy()
        
        # Standardize runtime/tagline types
        self.movies_df['runtime'] = self.movies_df['runtime'].fillna(0).astype(int)
        self.movies_df['tagline'] = self.movies_df['tagline'].fillna('')
        self.movies_df['release_date'] = self.movies_df['release_date'].fillna('Unknown')
        
        # Compute Content-Based similarity
        print("Vectorizing tags using TF-IDF...")
        tfidf = TfidfVectorizer(stop_words='english')
        self.tfidf_matrix = tfidf.fit_transform(self.movies_df['soup'])
        self.cosine_sim = cosine_similarity(self.tfidf_matrix, self.tfidf_matrix)
        
        # Prepopulate simple list of movies for search
        self.movies_list = self.movies_df.drop(columns=['soup']).to_dict(orient='records')
        print(f"Dataset preprocessed: {len(self.movies_list)} movies loaded.")
        
        # Load simulated users
        sim_path = os.path.join(DB_DIR, "simulated_users.json")
        if os.path.exists(sim_path):
            with open(sim_path, 'r') as f:
                self.simulated_users = json.load(f)
                
    def get_movie_details(self, movie_id):
        row = self.movies_df[self.movies_df['id'] == movie_id]
        if row.empty:
            return None
        return row.drop(columns=['soup']).to_dict(orient='records')[0]
        
    def recommend_content(self, movie_title, top_n=10):
        # Case insensitive match for movie title
        indices = pd.Series(self.movies_df.index, index=self.movies_df['title'].str.lower()).drop_duplicates()
        title_lower = movie_title.lower()
        
        if title_lower not in indices:
            # Fallback to a partial match
            matches = self.movies_df[self.movies_df['title'].str.lower().str.contains(title_lower)]
            if not matches.empty:
                idx = matches.index[0]
            else:
                return []
        else:
            idx = indices[title_lower]
            
        if isinstance(idx, pd.Series):
            idx = idx.iloc[0]
            
        # Get similarity scores
        sim_scores = list(enumerate(self.cosine_sim[idx]))
        sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
        
        # Top similarity indices (skipping the first one as it's the movie itself)
        sim_scores = sim_scores[1:top_n+1]
        movie_indices = [i[0] for i in sim_scores]
        
        recs = self.movies_df.iloc[movie_indices].drop(columns=['soup']).to_dict(orient='records')
        
        # Include the similarity score in the response metadata
        for i, score in enumerate(sim_scores):
            recs[i]['similarity_score'] = float(score[1])
            
        return recs

    def recommend_collaborative(self, active_user_ratings, top_n=10):
        """
        Runs a state-of-the-art Hybrid Recommendation Engine:
        1. Builds a high-dimensional preference profile of the Active User using TF-IDF vectors 
           weighted by their ratings (positive vs negative attraction).
        2. Computes User-User Cosine similarities to locate nearest cinematic neighbors.
        3. Boosts movies rated highly by similar neighbors (Collaborative behavioral boost).
        4. Predicts relevance scores across the entire 5,000-movie database.
        """
        if not active_user_ratings:
            # Cold-start: return top highly popular and highly-rated movies
            popular_recs = self.movies_df.sort_values(by=['popularity', 'vote_average'], ascending=[False, False])
            return popular_recs.head(top_n).drop(columns=['soup']).to_dict(orient='records')

        # 1. Build Active User Preference Vector Profile
        # Map movie titles to standard lowercase indices
        indices = pd.Series(self.movies_df.index, index=self.movies_df['title'].str.lower()).drop_duplicates()
        active_profile = np.zeros(self.tfidf_matrix.shape[1])
        rated_indices = []

        for title, rating in active_user_ratings.items():
            title_lower = title.lower().trim() if hasattr(title, 'trim') else title.lower().strip()
            if title_lower in indices:
                idx = indices[title_lower]
                if isinstance(idx, pd.Series):
                    idx = idx.iloc[0]
                rated_indices.append(idx)
                
                # Weight: rating - 3.0 (5 stars = +2, 4 = +1, 3 = 0, 2 = -1, 1 = -2)
                # This creates attraction to liked genres/keywords and repulsion from disliked ones!
                weight = float(rating) - 3.0
                movie_vector = self.tfidf_matrix[idx].toarray()[0]
                active_profile += weight * movie_vector

        # Fallback if no matching movies in database were successfully parsed
        if not rated_indices:
            popular_recs = self.movies_df.sort_values(by=['popularity', 'vote_average'], ascending=[False, False])
            return popular_recs.head(top_n).drop(columns=['soup']).to_dict(orient='records')

        # Normalize the active user profile vector
        norm = np.linalg.norm(active_profile)
        if norm > 0:
            active_profile = active_profile / norm

        # Compute cosine similarity between active preference profile and all 5000 movies
        profile_similarities = cosine_similarity(self.tfidf_matrix, active_profile.reshape(1, -1)).flatten()

        # 2. Collaborative Neighbor Boosts
        all_users = dict(self.simulated_users)
        all_users['Active_User'] = active_user_ratings

        # Build user-movie matrix for overlapping rated movies
        valid_titles = set(self.movies_df['title'].tolist())
        common_movies = list(set().union(*(u.keys() for u in all_users.values())).intersection(valid_titles))

        if common_movies:
            # Construct centered ratings correlation
            R = pd.DataFrame(np.nan, index=all_users.keys(), columns=common_movies)
            for user, ratings in all_users.items():
                for movie, rating in ratings.items():
                    if movie in R.columns:
                        R.loc[user, movie] = rating

            user_means = R.mean(axis=1)
            R_centered = R.sub(user_means, axis=0).fillna(0)

            # Compute similarities
            active_vector = R_centered.loc['Active_User'].values
            user_similarities = {}
            for user in all_users.keys():
                if user == 'Active_User':
                    continue
                user_vector = R_centered.loc[user].values
                dot = np.dot(active_vector, user_vector)
                mag_active = np.linalg.norm(active_vector)
                mag_user = np.linalg.norm(user_vector)
                user_similarities[user] = dot / (mag_active * mag_user) if (mag_active > 0 and mag_user > 0) else 0.0

            # Get top 3 nearest neighbors with positive taste correlation
            neighbors = sorted(user_similarities.items(), key=lambda x: x[1], reverse=True)
            neighbors = [n for n in neighbors if n[1] > 0][:3]

            # Accumulate neighbor boosts for movies they rated highly
            collaborative_boosts = np.zeros(len(self.movies_df))
            for neighbor, sim in neighbors:
                neighbor_ratings = all_users[neighbor]
                neighbor_mean = user_means[neighbor]
                
                for movie_title, rating in neighbor_ratings.items():
                    # Boost is neighbor similarity * how much they liked the movie relative to their average
                    boost = float(sim) * (float(rating) - float(neighbor_mean))
                    
                    # Locate this movie in the database and add boost
                    matches = self.movies_df[self.movies_df['title'].str.lower() == movie_title.lower()]
                    for idx in matches.index:
                        collaborative_boosts[idx] += boost
        else:
            collaborative_boosts = np.zeros(len(self.movies_df))

        # 3. Combine TF-IDF Profile Similarity and Collaborative Boosts
        # Score = Content Similarity + 0.3 * Collaborative Boost
        hybrid_scores = profile_similarities + 0.3 * collaborative_boosts

        # Exclude movies the active user has already rated!
        for idx in rated_indices:
            hybrid_scores[idx] = -9999.0

        # Retrieve top N indices
        top_indices = np.argsort(hybrid_scores)[::-1][:top_n]
        recs_df = self.movies_df.iloc[top_indices].copy()
        recs = recs_df.drop(columns=['soup']).to_dict(orient='records')

        # Convert scores to a friendly 1.0 - 5.0 predicted star rating display
        for i, idx in enumerate(top_indices):
            # Scale score between 3.5 and 5.0 for display relevance
            score = hybrid_scores[idx]
            raw_rating = 3.8 + 1.2 * float(np.clip(score * 3.0, -1.0, 1.0))
            recs[i]['predicted_rating'] = float(np.round(raw_rating, 1))

        return recs

    def recompute_similarity(self):
        tfidf = TfidfVectorizer(stop_words='english')
        self.tfidf_matrix = tfidf.fit_transform(self.movies_df['soup'])
        self.cosine_sim = cosine_similarity(self.tfidf_matrix, self.tfidf_matrix)

    def add_movie(self, movie_dict):
        genres = movie_dict.get('genres_list', [])
        keywords = movie_dict.get('keywords_list', [])
        cast = movie_dict.get('cast_list', [])
        director = movie_dict.get('director', '')
        overview = movie_dict.get('overview', '')
        
        genres_soup = [x.replace(" ", "").lower() for x in genres]
        keywords_soup = [x.replace(" ", "").lower() for x in keywords]
        cast_soup = [x.replace(" ", "").lower() for x in cast]
        director_soup = director.replace(" ", "").lower() if director else ""
        
        soup = overview + " " + " ".join(genres_soup) + " " + " ".join(keywords_soup) + " " + " ".join(cast_soup) + " " + director_soup
        
        new_row = {
            'id': int(movie_dict['id']),
            'title': movie_dict['title'],
            'tagline': movie_dict.get('tagline', ''),
            'overview': overview,
            'popularity': float(movie_dict.get('popularity', 1.0)),
            'vote_average': float(movie_dict.get('vote_average', 0.0)),
            'vote_count': int(movie_dict.get('vote_count', 0)),
            'release_date': movie_dict.get('release_date', 'Unknown'),
            'runtime': int(movie_dict.get('runtime', 0)),
            'genres_list': genres,
            'keywords_list': keywords,
            'cast_list': cast,
            'director': director,
            'soup': soup
        }
        
        self.movies_df = pd.concat([self.movies_df, pd.DataFrame([new_row])], ignore_index=True)
        self.recompute_similarity()
        self.movies_list = self.movies_df.drop(columns=['soup']).to_dict(orient='records')
        return new_row

    def update_movie(self, movie_id, movie_dict):
        idx = self.movies_df[self.movies_df['id'] == movie_id].index
        if idx.empty:
            return None
        
        idx = idx[0]
        for col in movie_dict:
            if col in self.movies_df.columns:
                self.movies_df.at[idx, col] = movie_dict[col]
        
        genres = self.movies_df.at[idx, 'genres_list']
        keywords = self.movies_df.at[idx, 'keywords_list']
        cast = self.movies_df.at[idx, 'cast_list']
        director = self.movies_df.at[idx, 'director']
        overview = self.movies_df.at[idx, 'overview']
        
        genres_soup = [x.replace(" ", "").lower() for x in genres]
        keywords_soup = [x.replace(" ", "").lower() for x in keywords]
        cast_soup = [x.replace(" ", "").lower() for x in cast]
        director_soup = director.replace(" ", "").lower() if director else ""
        
        soup = overview + " " + " ".join(genres_soup) + " " + " ".join(keywords_soup) + " " + " ".join(cast_soup) + " " + director_soup
        self.movies_df.at[idx, 'soup'] = soup
        
        self.recompute_similarity()
        self.movies_list = self.movies_df.drop(columns=['soup']).to_dict(orient='records')
        return self.movies_df.loc[idx].drop(labels=['soup']).to_dict()

    def delete_movie(self, movie_id):
        idx = self.movies_df[self.movies_df['id'] == movie_id].index
        if idx.empty:
            return False
        
        self.movies_df = self.movies_df.drop(index=idx).reset_index(drop=True)
        self.recompute_similarity()
        self.movies_list = self.movies_df.drop(columns=['soup']).to_dict(orient='records')
        return True

# Singleton instance
recommender = MovieRecommender()
