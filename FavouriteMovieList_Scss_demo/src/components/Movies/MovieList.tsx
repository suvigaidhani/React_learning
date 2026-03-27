import React from "react";
import type {Movie} from './type'
import '../../styles/MovieList.scss'
import FavouriteMovieList from "./FavouriteMovieList";

type Props ={
    movies : Movie[];
    setMovieList: React.Dispatch<React.SetStateAction<Movie[]>>
}

const MovieList: React.FC<Props> = ({movies, setMovieList})=>{
    const handleChange = (movie: Movie) =>{
        console.log("before:", movie.isFavorite);

        const updateMovie = {
            ...movie,
            isFavorite : !movie.isFavorite
            
        };
                console.log("After:", !movie.isFavorite);

        try {fetch(`http://localhost:3001/movies/${movie.id}`,{
            method:"PATCH",
            headers:{
                "content-type":"application/json"
            },
            body:
            JSON.stringify({isFavorite : updateMovie.isFavorite})
        })
    }catch(error){
        console.log(error)
    }
    setMovieList((prev)=> 
        prev.map((i)=> Number(i.id)=== Number(movie.id) ? updateMovie :i)
    );
    }
    return(
        <>
        <div className="movie-list">
        <h2>Select any movie to add to favourite from the below MovieList</h2>
            <ul>
            {
            movies.map(movie=>{
               return (
                <li key = {movie.id}>{movie.name}
               <div> {movie.rating}</div>
               <div>{movie.year}</div> 
               <input type="checkbox" checked = {movie.isFavorite}  onChange={()=>handleChange(movie)}/>
                </li>);
            })
            }
            </ul>
        </div>
        </>

    )

}
export default MovieList