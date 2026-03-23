import { useState } from 'react'

import booksData from './mockdata/books.json'
import BookList from './components/BookList'

import './App.css'

function App() {
  return (
    <>
    <BookList books={booksData}/>
    </>
  )
}

export default App
