import React, { useState } from 'react'

function ShoppingListPurchase({list, setList}) {
const handleToggle = (item) =>{
    const updateItem = {
        ...item,
        isPurchased: !item.isPurchased
    };
    try {
        fetch(`http://localhost:3001/shoppingList/${item.id}`,{
            method: "PATCH",
            headers:{"content-type" : "application/json"},
            body:
                JSON.stringify({
                    isPurchased :updateItem.isPurchased
                })
            
        })
    }catch(error){
        console.log("ERROR : ", error)
    }

    setList(prev=> 
        prev.map(i=> i.id===item.id ? updateItem :i)
    );
};
  return (
        <>
        <div className="container">
        <ul>
            {list.map(item=>(
                    <li key = {item.id}>
                    <div>{item.name}</div>
                    <div>{item.quantity}</div>
                    {/* <div>{item.isPurchased ? "Purchased" : "Not Purchased"}</div> */}
                    <input
            type="checkbox"
            checked={item.isPurchased}
            onChange={() => handleToggle(item)}
          />
                    </li>
            ))}
        </ul>
        </div>
        </>    
  );
}

export default ShoppingListPurchase