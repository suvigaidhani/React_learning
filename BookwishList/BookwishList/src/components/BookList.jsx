import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './booklist.css'



function BookList({books}) {
    console.log("Books ==>",books)
    const [selectedBook , setSelectedBook]= useState('');
   
  return (
    <>
      <div>BookList</div>
        <div className="book-container">

    { books.map((item, index)=>(
  <div 
  className={`book-card ${selectedBook === index ? "active-card" : ""}`}
  key={index}
  onClick={() => setSelectedBook(index)}
>            <ul>
               
                <li key={index}><img src={item.image}></img></li>
                <li><h5>{item.title}</h5></li>
                <li >Category: {item.category}</li>

                <li >Price : Rs.{item.price} /-</li>
                <li >Ratings: {item.rating} <i className="fa-solid fa-star star"></i></li>
               {
  item.isWishlisted ? (
    <button className="btn heart-btn">
      <i className="fa-solid fa-heart"></i>
    </button>
  ) : (
    <button className="btn">
      <i className="fa-regular fa-heart"></i>
    </button>
  )

  
}
<button className="cart-btn">
   <i class="fa-solid fa-cart-arrow-down"></i>   Add to Cart
    </button>
                </ul>
                </div> 
          
        
    ))}
    </div>
  
    </>
  )
}
export default BookList