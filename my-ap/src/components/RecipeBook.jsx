import React from 'react'
import "./recipe.css"

function RecipeBook({data}) {
  console.log(data);
  return (
    <>
    <div className="container">
      <h3>Select Recipe to begin!</h3>
      <div className="card">
        <img src="../../public/images/reciepebook.jpg" className='rbookimg'/>
     {
        data.map(recipe=><ul><a href=""><li  className="recipe">{recipe}</li></a></ul>)
     }
    </div>
    </div>
   


    </>
  )
}

export default RecipeBook