import MovieCard from "../components/movieCard";
import {useState, useEffect} from "react";
import {searchMovies, getPopularMovies} from "../services/api";
import "../css/home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try{
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch popular movies...");
      }
      finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);   

  /* 
  const movies = [
    {id: 1, title: "john wick", release_date: "2020"},
    {id: 1, title: "Terminator", release_date: "1999"},
    {id: 1, title: "the matrix", release_date: "1998"},
  ];
 */
  const handleSearch = (e) => {
    e.preventDefault();
    alert(searchQuery);
    setSearchQuery("---");// watch again min 46.
  }

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input 
        type="text" 
        placeholder="search for movies..." 
        className="search-input"
        value = {searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

        {error && <div className="error-missing">{error}</div>}
        

    {loading ? 
    <div className="loading">Loading...</div> : 
    <div className="movies-grid">
        {movies.map(
          (movie) => 
          movie.title.toLowerCase().startsWith(searchQuery) && ( <MovieCard movie={movie} key={movie.id} /> 

          )
        
        )}
      </div>
    }
      
    </div>
  );
}

export default Home