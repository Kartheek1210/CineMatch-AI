import os
import requests
import json
import pandas as pd

MOVIES_URL = "https://raw.githubusercontent.com/noahjett/Movie-Goodreads-Analysis/master/tmdb_5000_movies.csv"
CREDITS_URL = "https://raw.githubusercontent.com/noahjett/Movie-Goodreads-Analysis/master/tmdb_5000_credits.csv"

DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")

def ensure_data_dir():
    if not os.path.exists(DATA_DIR):
        os.makedirs(DATA_DIR)

def download_file(url, filename):
    filepath = os.path.join(DATA_DIR, filename)
    if os.path.exists(filepath) and os.path.getsize(filepath) > 100000:
        print(f"File {filename} already exists and looks valid. Skipping download.")
        return True
    
    print(f"Attempting to download {filename} from {url}...")
    try:
        response = requests.get(url, timeout=15, stream=True)
        if response.status_code == 200:
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            print(f"Successfully downloaded {filename}.")
            return True
        else:
            print(f"Failed to download {filename}. HTTP Status: {response.status_code}")
            return False
    except Exception as e:
        print(f"Error downloading {filename}: {str(e)}")
        return False

def generate_fallback_data():
    print("Generating rich offline fallback dataset (20+ premium movies)...")
    
    # 1. Fallback Movies Data
    movies_data = [
        {
            "id": 19995,
            "title": "Avatar",
            "genres": '[{"id": 28, "name": "Action"}, {"id": 12, "name": "Adventure"}, {"id": 14, "name": "Fantasy"}, {"id": 878, "name": "Science Fiction"}]',
            "overview": "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following his orders and protecting the world he feels is his home.",
            "keywords": '[{"id": 1463, "name": "culture clash"}, {"id": 2964, "name": "future"}, {"id": 3386, "name": "space colony"}, {"id": 3388, "name": "space travel"}, {"id": 3679, "name": "alien"}]',
            "popularity": 150.43,
            "vote_average": 7.2,
            "vote_count": 11800,
            "release_date": "2009-12-10",
            "runtime": 162.0,
            "tagline": "Enter the World of Pandora."
        },
        {
            "id": 157336,
            "title": "Interstellar",
            "genres": '[{"id": 12, "name": "Adventure"}, {"id": 18, "name": "Drama"}, {"id": 878, "name": "Science Fiction"}]',
            "overview": "Interstellar chronicles the adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
            "keywords": '[{"id": 83, "name": "saving the world"}, {"id": 3388, "name": "space travel"}, {"id": 9663, "name": "future"}, {"id": 18101, "name": "wormhole"}, {"id": 191319, "name": "black hole"}]',
            "popularity": 284.07,
            "vote_average": 8.1,
            "vote_count": 10867,
            "release_date": "2014-11-05",
            "runtime": 169.0,
            "tagline": "Mankind was born on Earth. It was never meant to die here."
        },
        {
            "id": 27205,
            "title": "Inception",
            "genres": '[{"id": 28, "name": "Action"}, {"id": 878, "name": "Science Fiction"}, {"id": 12, "name": "Adventure"}, {"id": 9648, "name": "Mystery"}, {"id": 53, "name": "Thriller"}]',
            "overview": "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
            "keywords": '[{"id": 417, "name": "loss of lover"}, {"id": 2043, "name": "dream"}, {"id": 9713, "name": "subconscious"}, {"id": 156170, "name": "mind bending"}]',
            "popularity": 167.58,
            "vote_average": 8.1,
            "vote_count": 13752,
            "release_date": "2010-07-14",
            "runtime": 148.0,
            "tagline": "Your mind is the scene of the crime."
        },
        {
            "id": 155,
            "title": "The Dark Knight",
            "genres": '[{"id": 18, "name": "Drama"}, {"id": 28, "name": "Action"}, {"id": 80, "name": "Crime"}, {"id": 53, "name": "Thriller"}]',
            "overview": "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
            "keywords": '[{"id": 849, "name": "dc comics"}, {"id": 9715, "name": "superhero"}, {"id": 10349, "name": "joker"}, {"id": 14902, "name": "gotham city"}, {"id": 156220, "name": "vigilante"}]',
            "popularity": 187.32,
            "vote_average": 8.2,
            "vote_count": 12002,
            "release_date": "2008-07-16",
            "runtime": 152.0,
            "tagline": "Why So Serious?"
        },
        {
            "id": 24428,
            "title": "The Avengers",
            "genres": '[{"id": 28, "name": "Action"}, {"id": 12, "name": "Adventure"}, {"id": 878, "name": "Science Fiction"}]',
            "overview": "When an unexpected enemy emerges that threatens global safety and security, Nick Fury, Director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster. Spanning the globe, a daring recruitment effort begins.",
            "keywords": '[{"id": 9715, "name": "superhero"}, {"id": 9717, "name": "marvel cinematic universe"}, {"id": 180547, "name": "alien invasion"}]',
            "popularity": 144.45,
            "vote_average": 7.4,
            "vote_count": 11776,
            "release_date": "2012-04-25",
            "runtime": 143.0,
            "tagline": "Some assembly required."
        },
        {
            "id": 597,
            "title": "Titanic",
            "genres": '[{"id": 18, "name": "Drama"}, {"id": 10749, "name": "Romance"}, {"id": 53, "name": "Thriller"}]',
            "overview": "84 years later, a 101-year-old woman named Rose DeWitt Bukater tells the story to her granddaughter Lizzy Calvert, Brock Lovett, Lewis Bodine, Bobby Buell and Anatoly Mikailavich on the Keldysh about her life set in April 10 1912, on a ship called Titanic when young Rose boards the departing ship with the upper-class passengers and her mother, Ruth DeWitt Bukater, and her fiancé, Caledon Hockley. Meanwhile, a drifter and artist named Jack Dawson and his best friend Fabrizio De Rossi win third-class tickets to the ship in a game. And she explains the whole story from the departure until the death of Titanic on its first and last voyage April 15, 1912 at 2:20 in the morning.",
            "keywords": '[{"id": 2580, "name": "shipwreck"}, {"id": 2686, "name": "iceberg"}, {"id": 2969, "name": "star-crossed lovers"}, {"id": 9840, "name": "tragic love"}]',
            "popularity": 100.02,
            "vote_average": 7.5,
            "vote_count": 7562,
            "release_date": "1997-11-18",
            "runtime": 194.0,
            "tagline": "Nothing on Earth could come between them."
        },
        {
            "id": 680,
            "title": "Pulp Fiction",
            "genres": '[{"id": 53, "name": "Thriller"}, {"id": 80, "name": "Crime"}]',
            "overview": "A burger-loving hitman, his philosophical partner, a drug-addled gangster's moll, and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfurl in three stories that ingeniously trip back and forth in time.",
            "keywords": '[{"id": 612, "name": "nonlinear timeline"}, {"id": 2361, "name": "hitman"}, {"id": 156160, "name": "cult film"}, {"id": 180549, "name": "drugs"}]',
            "popularity": 121.46,
            "vote_average": 8.3,
            "vote_count": 8428,
            "release_date": "1994-09-10",
            "runtime": 154.0,
            "tagline": "Just because you are a character doesn't mean you have character."
        },
        {
            "id": 278,
            "title": "The Shawshank Redemption",
            "genres": '[{"id": 18, "name": "Drama"}, {"id": 80, "name": "Crime"}]',
            "overview": "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long years in prison, Dufresne befriends a fellow inmate named Red and helps the warden commit multiple financial crimes.",
            "keywords": '[{"id": 378, "name": "prison"}, {"id": 9660, "name": "hope"}, {"id": 156221, "name": "friendship"}, {"id": 180550, "name": "wrongful imprisonment"}]',
            "popularity": 136.78,
            "vote_average": 8.5,
            "vote_count": 8205,
            "release_date": "1994-09-23",
            "runtime": 142.0,
            "tagline": "Fear can hold you prisoner. Hope can set you free."
        },
        {
            "id": 550,
            "title": "Fight Club",
            "genres": '[{"id": 18, "name": "Drama"}]',
            "overview": "A ticking-time-bomb insomniac and a slippery soap-salesman channel male primal aggression into a shocking new form of therapy. Their concept catches on, with underground \"fight clubs\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
            "keywords": '[{"id": 825, "name": "insomnia"}, {"id": 2966, "name": "alter ego"}, {"id": 9661, "name": "anarchy"}, {"id": 156160, "name": "cult film"}]',
            "popularity": 146.75,
            "vote_average": 8.3,
            "vote_count": 9413,
            "release_date": "1999-10-15",
            "runtime": 139.0,
            "tagline": "Mischief. Mayhem. Soap."
        },
        {
            "id": 11,
            "title": "Star Wars",
            "genres": '[{"id": 12, "name": "Adventure"}, {"id": 28, "name": "Action"}, {"id": 878, "name": "Science Fiction"}]',
            "overview": "Princess Leia is held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team up with the loveable co-pilot Chewbacca and droid duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Galaxy.",
            "keywords": '[{"id": 2964, "name": "future"}, {"id": 3388, "name": "space travel"}, {"id": 161150, "name": "galactic empire"}, {"id": 180551, "name": "jedi"}]',
            "popularity": 126.39,
            "vote_average": 8.1,
            "vote_count": 6624,
            "release_date": "1977-05-25",
            "runtime": 121.0,
            "tagline": "A long time ago in a galaxy far, far away..."
        },
        {
            "id": 862,
            "title": "Toy Story",
            "genres": '[{"id": 16, "name": "Animation"}, {"id": 35, "name": "Comedy"}, {"id": 10751, "name": "Family"}]',
            "overview": "Led by Woody, Andy's toys live happily in his room until Andy's birthday brings Buzz Lightyear onto the scene. Afraid of losing his place in Andy's heart, Woody plots against Buzz. But when circumstances separate them from Andy, the duo must learn to put aside their differences.",
            "keywords": '[{"id": 2045, "name": "jealousy"}, {"id": 2967, "name": "toys"}, {"id": 9662, "name": "friendship"}, {"id": 180552, "name": "pixar"}]',
            "popularity": 73.44,
            "vote_average": 7.7,
            "vote_count": 5269,
            "release_date": "1995-10-30",
            "runtime": 81.0,
            "tagline": "The toys are back in town."
        },
        {
            "id": 12,
            "title": "Finding Nemo",
            "genres": '[{"id": 16, "name": "Animation"}, {"id": 10751, "name": "Family"}]',
            "overview": "Nemo, an adventurous young clownfish, is unexpectedly taken from his Great Barrier Reef home to a dentist's office aquarium. It's up to his worrisome father Marlin and a friendly but forgetful regal blue tang fish named Dory to bring Nemo home.",
            "keywords": '[{"id": 2046, "name": "ocean"}, {"id": 2968, "name": "clownfish"}, {"id": 9662, "name": "friendship"}, {"id": 180552, "name": "pixar"}]',
            "popularity": 85.02,
            "vote_average": 7.6,
            "vote_count": 6128,
            "release_date": "2003-05-30",
            "runtime": 100.0,
            "tagline": "There are 3.7 trillion fish in the ocean. They're looking for one."
        },
        {
            "id": 85,
            "title": "The Lion King",
            "genres": '[{"id": 16, "name": "Animation"}, {"id": 10751, "name": "Family"}, {"id": 18, "name": "Drama"}]',
            "overview": "A young lion cub named Simba can't wait to be king. But his uncle Scar plots to steal the throne, forcing Simba to flee into exile. Years later, Simba returns to reclaim his homeland and fulfill his destiny in the circle of life.",
            "keywords": '[{"id": 2047, "name": "africa"}, {"id": 2969, "name": "lion"}, {"id": 9660, "name": "hope"}, {"id": 180553, "name": "disney"}]',
            "popularity": 90.23,
            "vote_average": 8.0,
            "vote_count": 5302,
            "release_date": "1994-06-23",
            "runtime": 89.0,
            "tagline": "Life's greatest adventure is finding your place in the Circle of Life."
        },
        {
            "id": 238,
            "title": "The Godfather",
            "genres": '[{"id": 18, "name": "Drama"}, {"id": 80, "name": "Crime"}]',
            "overview": "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone, barely survives an attempt on his life, his youngest son, Michael, steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
            "keywords": '[{"id": 612, "name": "mafia"}, {"id": 2361, "name": "organized crime"}, {"id": 156160, "name": "cult film"}]',
            "popularity": 143.65,
            "vote_average": 8.6,
            "vote_count": 5893,
            "release_date": "1972-03-14",
            "runtime": 175.0,
            "tagline": "An offer you can't refuse."
        },
        {
            "id": 313369,
            "title": "La La Land",
            "genres": '[{"id": 35, "name": "Comedy"}, {"id": 18, "name": "Drama"}, {"id": 10749, "name": "Romance"}, {"id": 10402, "name": "Music"}]',
            "overview": "Mia, an aspiring actress, and Sebastian, a dedicated jazz musician, are struggling to make ends meet in a city known for crushing hopes and breaking hearts. Set in modern day Los Angeles, this original musical about everyday life explores the joy and pain of pursuing your dreams.",
            "keywords": '[{"id": 2043, "name": "jazz"}, {"id": 2969, "name": "star-crossed lovers"}, {"id": 9840, "name": "los angeles"}]',
            "popularity": 95.84,
            "vote_average": 7.9,
            "vote_count": 4820,
            "release_date": "2016-11-29",
            "runtime": 128.0,
            "tagline": "Here's to the fools who dream."
        },
        {
            "id": 1726,
            "title": "Iron Man",
            "genres": '[{"id": 28, "name": "Action"}, {"id": 12, "name": "Adventure"}, {"id": 878, "name": "Science Fiction"}]',
            "overview": "Tony Stark. Genius, billionaire, playboy, philanthropist. Son of legendary inventor and weapons contractor Howard Stark. When Tony Stark is tasked with giving a weapons presentation to an Iraqi unit led by James Rhodes, he's given an escort on enemy territory. That escort, patented by Stark Industries, is hijacked, and Tony is captured.",
            "keywords": '[{"id": 9715, "name": "superhero"}, {"id": 9717, "name": "marvel cinematic universe"}, {"id": 180554, "name": "iron suit"}]',
            "popularity": 120.76,
            "vote_average": 7.4,
            "vote_count": 8776,
            "release_date": "2008-04-30",
            "runtime": 126.0,
            "tagline": "Heroes aren't born. They're built."
        },
        {
            "id": 807,
            "title": "Se7en",
            "genres": '[{"id": 80, "name": "Crime"}, {"id": 9648, "name": "Mystery"}, {"id": 53, "name": "Thriller"}]',
            "overview": "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motifs.",
            "keywords": '[{"id": 612, "name": "serial killer"}, {"id": 2361, "name": "detective"}, {"id": 156160, "name": "seven deadly sins"}]',
            "popularity": 110.45,
            "vote_average": 8.2,
            "vote_count": 5762,
            "release_date": "1995-09-22",
            "runtime": 127.0,
            "tagline": "Seven deadly sins. Seven ways to die."
        },
        {
            "id": 274,
            "title": "The Silence of the Lambs",
            "genres": '[{"id": 18, "name": "Drama"}, {"id": 80, "name": "Crime"}, {"id": 53, "name": "Thriller"}, {"id": 9648, "name": "Mystery"}]',
            "overview": "Clarice Starling, a young intelligent FBI trainee, has been sent by Jack Crawford to interview an incarcerated cannibal serial killer, Dr. Hannibal Lecter, to help hunt another active serial killer known only as Buffalo Bill.",
            "keywords": '[{"id": 612, "name": "fbi"}, {"id": 2361, "name": "hannibal lecter"}, {"id": 156160, "name": "cannibalism"}]',
            "popularity": 115.34,
            "vote_average": 8.3,
            "vote_count": 4443,
            "release_date": "1991-02-01",
            "runtime": 118.0,
            "tagline": "To penetrate the mind of a killer, she must challenge the mind of a madman."
        },
        {
            "id": 14160,
            "title": "Up",
            "genres": '[{"id": 16, "name": "Animation"}, {"id": 35, "name": "Comedy"}, {"id": 10751, "name": "Family"}, {"id": 12, "name": "Adventure"}]',
            "overview": "78-year-old balloon salesman Carl Fredricksen finally fulfills his lifelong dream of a great adventure when he ties thousands of balloons to his house and flies away to the wilds of South America. But he discovers too late that his biggest nightmare has stowed away on the trip: an overly optimistic 8-year-old Wilderness Explorer named Russell.",
            "keywords": '[{"id": 2045, "name": "adventure"}, {"id": 2967, "name": "balloons"}, {"id": 9662, "name": "pixar"}]',
            "popularity": 89.43,
            "vote_average": 7.7,
            "vote_count": 5901,
            "release_date": "2009-05-28",
            "runtime": 96.0,
            "tagline": "Fly away to South America."
        },
        {
            "id": 109445,
            "title": "Frozen",
            "genres": '[{"id": 16, "name": "Animation"}, {"id": 10751, "name": "Family"}, {"id": 12, "name": "Adventure"}]',
            "overview": "Young princess Anna of Arendelle dreams of finding true love at her sister Elsa’s coronation. Elsa, who secretly has the power to freeze things, accidentally sets off an eternal winter in the kingdom and flees to the mountains.",
            "keywords": '[{"id": 2046, "name": "disney"}, {"id": 2968, "name": "snow queen"}, {"id": 9662, "name": "sisterhood"}]',
            "popularity": 82.56,
            "vote_average": 7.3,
            "vote_count": 5262,
            "release_date": "2013-11-27",
            "runtime": 102.0,
            "tagline": "Only true love can thaw a frozen heart."
        }
    ]

    # 2. Fallback Credits Data
    credits_data = [
        {"movie_id": 19995, "title": "Avatar", "cast": '[{"name": "Sam Worthington", "character": "Jake Sully"}, {"name": "Zoe Saldana", "character": "Neytiri"}, {"name": "Sigourney Weaver", "character": "Dr. Grace Augustine"}]', "crew": '[{"name": "James Cameron", "job": "Director"}]'},
        {"movie_id": 157336, "title": "Interstellar", "cast": '[{"name": "Matthew McConaughey", "character": "Cooper"}, {"name": "Anne Hathaway", "character": "Brand"}, {"name": "Jessica Chastain", "character": "Murph"}]', "crew": '[{"name": "Christopher Nolan", "job": "Director"}]'},
        {"movie_id": 27205, "title": "Inception", "cast": '[{"name": "Leonardo DiCaprio", "character": "Cobb"}, {"name": "Joseph Gordon-Levitt", "character": "Arthur"}, {"name": "Elliot Page", "character": "Ariadne"}]', "crew": '[{"name": "Christopher Nolan", "job": "Director"}]'},
        {"movie_id": 155, "title": "The Dark Knight", "cast": '[{"name": "Christian Bale", "character": "Bruce Wayne / Batman"}, {"name": "Heath Ledger", "character": "Joker"}, {"name": "Aaron Eckhart", "character": "Harvey Dent"}]', "crew": '[{"name": "Christopher Nolan", "job": "Director"}]'},
        {"movie_id": 24428, "title": "The Avengers", "cast": '[{"name": "Robert Downey Jr.", "character": "Tony Stark / Iron Man"}, {"name": "Chris Evans", "character": "Steve Rogers / Captain America"}, {"name": "Mark Ruffalo", "character": "Bruce Banner / Hulk"}]', "crew": '[{"name": "Joss Whedon", "job": "Director"}]'},
        {"movie_id": 597, "title": "Titanic", "cast": '[{"name": "Leonardo DiCaprio", "character": "Jack Dawson"}, {"name": "Kate Winslet", "character": "Rose DeWitt Bukater"}, {"name": "Billy Zane", "character": "Cal Hockley"}]', "crew": '[{"name": "James Cameron", "job": "Director"}]'},
        {"movie_id": 680, "title": "Pulp Fiction", "cast": '[{"name": "John Travolta", "character": "Vincent Vega"}, {"name": "Samuel L. Jackson", "character": "Jules Winnfield"}, {"name": "Uma Thurman", "character": "Mia Wallace"}]', "crew": '[{"name": "Quentin Tarantino", "job": "Director"}]'},
        {"movie_id": 278, "title": "The Shawshank Redemption", "cast": '[{"name": "Tim Robbins", "character": "Andy Dufresne"}, {"name": "Morgan Freeman", "character": "Ellis Boyd \'Red\' Redding"}]', "crew": '[{"name": "Frank Darabont", "job": "Director"}]'},
        {"movie_id": 550, "title": "Fight Club", "cast": '[{"name": "Brad Pitt", "character": "Tyler Durden"}, {"name": "Edward Norton", "character": "The Narrator"}, {"name": "Helena Bonham Carter", "character": "Marla Singer"}]', "crew": '[{"name": "David Fincher", "job": "Director"}]'},
        {"movie_id": 11, "title": "Star Wars", "cast": '[{"name": "Mark Hamill", "character": "Luke Skywalker"}, {"name": "Harrison Ford", "character": "Han Solo"}, {"name": "Carrie Fisher", "character": "Princess Leia Organa"}]', "crew": '[{"name": "George Lucas", "job": "Director"}]'},
        {"movie_id": 862, "title": "Toy Story", "cast": '[{"name": "Tom Hanks", "character": "Woody (voice)"}, {"name": "Tim Allen", "character": "Buzz Lightyear (voice)"}]', "crew": '[{"name": "John Lasseter", "job": "Director"}]'},
        {"movie_id": 12, "title": "Finding Nemo", "cast": '[{"name": "Albert Brooks", "character": "Marlin (voice)"}, {"name": "Ellen DeGeneres", "character": "Dory (voice)"}]', "crew": '[{"name": "Andrew Stanton", "job": "Director"}]'},
        {"movie_id": 85, "title": "The Lion King", "cast": '[{"name": "Matthew Broderick", "character": "Simba (voice)"}, {"name": "Jeremy Irons", "character": "Scar (voice)"}, {"name": "James Earl Jones", "character": "Mufasa (voice)"}]', "crew": '[{"name": "Roger Allers", "job": "Director"}]'},
        {"movie_id": 238, "title": "The Godfather", "cast": '[{"name": "Marlon Brando", "character": "Don Vito Corleone"}, {"name": "Al Pacino", "character": "Michael Corleone"}, {"name": "James Caan", "character": "Sonny Corleone"}]', "crew": '[{"name": "Francis Ford Coppola", "job": "Director"}]'},
        {"movie_id": 313369, "title": "La La Land", "cast": '[{"name": "Ryan Gosling", "character": "Sebastian"}, {"name": "Emma Stone", "character": "Mia"}]', "crew": '[{"name": "Damien Chazelle", "job": "Director"}]'},
        {"movie_id": 1726, "title": "Iron Man", "cast": '[{"name": "Robert Downey Jr.", "character": "Tony Stark / Iron Man"}, {"name": "Terrence Howard", "character": "James \'Rhodey\' Rhodes"}]', "crew": '[{"name": "Jon Favreau", "job": "Director"}]'},
        {"movie_id": 807, "title": "Se7en", "cast": '[{"name": "Brad Pitt", "character": "David Mills"}, {"name": "Morgan Freeman", "character": "William Somerset"}, {"name": "Gwyneth Paltrow", "character": "Tracy Mills"}]', "crew": '[{"name": "David Fincher", "job": "Director"}]'},
        {"movie_id": 274, "title": "The Silence of the Lambs", "cast": '[{"name": "Jodie Foster", "character": "Clarice Starling"}, {"name": "Anthony Hopkins", "character": "Dr. Hannibal Lecter"}]', "crew": '[{"name": "Jonathan Demme", "job": "Director"}]'},
        {"movie_id": 14160, "title": "Up", "cast": '[{"name": "Ed Asner", "character": "Carl Fredricksen (voice)"}, {"name": "Jordan Nagai", "character": "Russell (voice)"}]', "crew": '[{"name": "Pete Docter", "job": "Director"}]'},
        {"movie_id": 109445, "title": "Frozen", "cast": '[{"name": "Kristen Bell", "character": "Anna (voice)"}, {"name": "Idina Menzel", "character": "Elsa (voice)"}]', "crew": '[{"name": "Chris Buck", "job": "Director"}]'}
    ]

    df_movies = pd.DataFrame(movies_data)
    df_credits = pd.DataFrame(credits_data)

    df_movies.to_csv(os.path.join(DATA_DIR, "tmdb_5000_movies.csv"), index=False)
    df_credits.to_csv(os.path.join(DATA_DIR, "tmdb_5000_credits.csv"), index=False)
    print("Fallback dataset created successfully inside data/ folder.")

def fetch_data():
    ensure_data_dir()
    
    # Try downloading movies
    movies_success = download_file(MOVIES_URL, "tmdb_5000_movies.csv")
    credits_success = download_file(CREDITS_URL, "tmdb_5000_credits.csv")
    
    if not (movies_success and credits_success):
        print("Network download failed or was incomplete. Triggering local fallback data generation...")
        generate_fallback_data()
    else:
        print("Data loaded successfully.")

if __name__ == "__main__":
    fetch_data()
