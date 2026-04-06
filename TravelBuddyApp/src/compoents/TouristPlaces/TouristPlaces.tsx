import React from "react";
import type { touristType } from './touristType'
import './touristPlace.scss'

type Props = {
    touristPlaces : touristType[]
}

const TouristPlaces : React.FC<Props> = ({touristPlaces}) =>{
    return(
        <>
        <div className="container">
        <ul className= "container__list">
         {
            touristPlaces.map((place)=>{
                return(
                  <div className = "container__card">
                  <li  key={place.id}>
                        {place.name}
                    <img src={place.image} alt={place.name} />                    </li>
                </div>
                )
            })
         }
         </ul>
        </div>
       
        </>
    ) 

}
 export default TouristPlaces;