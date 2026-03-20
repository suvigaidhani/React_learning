import { useState } from 'react'
import RecipeBook from './components/RecipeBook'
import './App.css'

function App() {
const reciepes=["Pizza","Cupcake","Burger","Fries","Puranpoli"]
  return (
    <>
    <RecipeBook data={reciepes} />      
    </>
  )
}

export default App
