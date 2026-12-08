import "../css/favorites.css";
import {useMovieContext} from "../contexts/movieContext";
import MovieCard from "../components/movieCard";

function Favorite() {
  const {favorites} = useMovieContext()

  if (favorites){
    return (
       <div className="movies-grid">
        <h2>your Favorite Movies</h2>
        {favorites.map(
          (movie) => 
          movie.title.toLowerCase().startsWith(searchQuery) && ( <MovieCard movie={movie} key={movie.id} /> 

          )
        
        )}
      </div>
    )
  }

  return <div className="favorite-empty">
     <h2>no Favorite Movies Yet</h2>
     <p>Start adding movies to your favourites and they will appear here</p>
  </div>
}
export default Favorite