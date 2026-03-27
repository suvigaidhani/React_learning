import { useEffect, useState } from 'react'
import moviesData from './mockdata/movies.json'
import  MovieList  from './components/Movies/MovieList';
import FavouriteMovieList from './components/Movies/FavouriteMovieList';

import type { Movie } from './components/Movies/type';

import './App.css'

function App() {
const [movies, setMovieList] = useState<Movie[]>([]);
const [showFav, setShowFav] = useState(false);

useEffect(()=>{
    fetch("http://localhost:3001/movies")
    .then((res)=> res.json())
    .then((data:Movie [])=>{
        setMovieList(data);
    })
    .catch((error)=>{
      console.log("ERROR : ", error)
    })
},[])

  return (
   <>
      <button onClick={() => setShowFav(!showFav)}>
        {showFav ? "⬅ Back to All Movies" : "❤️ Show Favourite Movies"}
      </button>

      {showFav ? (
        <FavouriteMovieList movies={movies} />
      ) : (
        <MovieList movies={movies} setMovieList={setMovieList} />
      )}
    </>
  )
}

export default App
