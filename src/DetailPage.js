import React from 'react'
import { useLocation } from 'react-router-dom'

export default function DetailPage() {
    const location = useLocation()
    const product = location.state
  return (
    <div>
        <div style={{height:"80vh", width:"70vh", border: "2px solid black"}}>
        <img src={product.image} style={{height:"50vh", width:"70vh"}}/>
        <h1>{product.name}</h1>
        <h3>{product.price}</h3>
        <h4>{product.description}</h4>
    </div>
    </div>
  )
}

