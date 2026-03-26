import { useState, useEffect } from 'react'
import ShoppingListPurchase from './components/ShoppingListPurchase'
function App() {
      const [list, setList] = useState([])
    
    useEffect(() => {
     fetch("http://localhost:3001/shoppingList")
      .then(res => res.json())
      .then(data => {setList(data);
        localStorage.setItem("shoppingList", JSON.stringify(data))
        JSON.parse(localStorage.getItem("shoppingList"));

    })
      .catch(() => {
        // const localData = JSON.parse(localStorage.getItem("shoppingList"));
        if (localData) setList(localData);
      });
  }, [list]);

  return (
    <>
    <ShoppingListPurchase list={list} setList={setList}/>
    </>
  )
}

export default App
