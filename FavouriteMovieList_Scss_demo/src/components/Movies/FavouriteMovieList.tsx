import React, { useEffect } from "react";
import type { Movie }   from './type'
import '../../styles/MovieList.scss'

type Props= {
movies: Movie[]
}

const FavouriteMovieList : React.FC<Props>= ({movies})=>{

   const favoriteMovies = movies.filter(movie => movie.isFavorite);
  console.log(favoriteMovies)
  return (
    <>
    <div className="movie-list">
      <h2>❤️ Favourite Movies</h2>
    <ul>
      {favoriteMovies.map(movie => (
         <li key = {movie.id}>{movie.name}
               <div> {movie.rating}</div>
               <div>{movie.year}</div> 
               </li>
      ))}
      </ul>
    </div>
    </>
  )

}

export default FavouriteMovieList;