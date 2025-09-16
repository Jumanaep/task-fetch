import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
 
 const [quotes, setQuotes] = useState([])
 
  useEffect(() => {

    fetch('https://dummyjson.com/quotes')
      .then((res) => res.json())
      .then((data)=>setQuotes(data.quotes.slice(0,10)))
  },[])

  return (
    <div>
      <h1 className='item'>Quotes</h1>
       {quotes.map((q) => (  
          <h1 key={q.id}>{q.quote}</h1>
        ))}
      
    </div>
  )
}

export default App