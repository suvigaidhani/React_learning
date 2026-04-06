import React from "react";
import type {restaurantType} from './restaurantType'
import '../TouristPlaces/touristPlace.scss'
type Props = {
        restaurants:restaurantType[]
    }

const RestaurantsListing : React.FC<Props>= ({restaurants})=>{
    
    return (
        <>
        <div className="container">
        
            <ul className="container__list">
                {
                    restaurants.map((restaurant)=>{
                        return(
                            <div className="container__card">
                                <li>
                                {restaurant.name}
                                <img src={restaurant.image} alt={restaurant.name} /> 
                                {restaurant.address}
                                <div></div>
                                {restaurant.contact}
                                <div></div>
                                {restaurant.email}
                            </li>
                            </div>
                            
                        )
                    })


                }

            </ul>
         
        </div>
       
        </>
    )
}

export default RestaurantsListing