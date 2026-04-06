import { useEffect, useState } from 'react'
import Header from './compoents/Header/Header'
import Footer from './compoents/Footer/Footer'
import TouristPlaces from './compoents/TouristPlaces/TouristPlaces'
import RestaurantsListing from './compoents/RestaurantsListing/RestaurantsListing'
import type { touristType } from './compoents/TouristPlaces/touristType'
import type {restaurantType} from './compoents/RestaurantsListing/restaurantType'
import touristData from './mockdata/touristplaces.json'
import restaurantsData from './mockdata/restaurants.json'
import { Route, Routes } from 'react-router-dom'

 
import './App.css'

function App() {
  const [touristPlace, setTouristPlace] = useState<touristType[]>([])
  const [restaurants, setRestaurants] = useState<restaurantType[]>([])

  useEffect(()=>{
    setTouristPlace(touristData.touristPlaces)
  },[])

  useEffect(()=>{
    setRestaurants(restaurantsData.restaurants)
  },[])

  return (
   <div className='app'>
   <Header />
   <div className='app__content'>
   <Routes>
    <Route path="/" element={<TouristPlaces touristPlaces={touristPlace}/>} />
    <Route path="/restaurants" element={<RestaurantsListing restaurants= {restaurants}/>} />
   </Routes>
  </div>
   <Footer />
   </div>
  )
}

export default App
