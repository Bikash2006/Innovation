import React from 'react'
import { Link } from 'react-router-dom'

export default function Product() {
    // object
    let products = [
    {
        "name" : "First",
        "price": 300,
        "description" : "blue in color",
        "image" : "https://www.bbassets.com/media/uploads/p/l/263737_12-harpic-power-plus-disinfectant-toilet-cleaner-liquid-original.jpg"
    },
    {
        "name" : "Second",
        "price": 300,
        "description" : "blue in color",
        "image" : "https://www.bbassets.com/media/uploads/p/l/263737_12-harpic-power-plus-disinfectant-toilet-cleaner-liquid-original.jpg"
    },
    {
        "name" : "Third",
        "price": 300,
        "description" : "bluegreen in color",
        "image" : "https://www.bbassets.com/media/uploads/p/l/263737_12-harpic-power-plus-disinfectant-toilet-cleaner-liquid-original.jpg"
    },
    {
        "name" : "Fourth",
        "price": 300,
        "description" : "bluegreen in color",
        "image" : "https://www.bbassets.com/media/uploads/p/l/263737_12-harpic-power-plus-disinfectant-toilet-cleaner-liquid-original.jpg"
    },
    {
        "name" : "Fifth",
        "price": 300,
        "description" : "bluegreen in color",
        "image" : "https://www.bbassets.com/media/uploads/p/l/263737_12-harpic-power-plus-disinfectant-toilet-cleaner-liquid-original.jpg"
    },
    {
        "name" : "Sixth",
        "price": 300,
        "description" : "bluegreen in color",
        "image" : "https://www.bbassets.com/media/uploads/p/l/263737_12-harpic-power-plus-disinfectant-toilet-cleaner-liquid-original.jpg"
    },
    {
        "name" : "Seventh",
        "price": 300,
        "description" : "bluegreen in color",
        "image" : "https://www.bbassets.com/media/uploads/p/l/263737_12-harpic-power-plus-disinfectant-toilet-cleaner-liquid-original.jpg"
    }
    
]
  return (
    // <div style={{height:"70vh", width:"200px", border: "2px solid black"}}>
    //     <img src={products.image} style={{height:"60%", width:"100%"}}/>
    //     <h1>{products.name}</h1>
    //     <h3>{products.price}</h3>
    //     <h4>{products.description}</h4>

    // </div>

    <div style={{display:"flex", justifyContent:"space-evenly", flexWrap:"wrap"}}>
        {products.map((products)=>(
            <div style={{height:"80vh", width:"300px", border: "2px solid black"}}>
            <img src={products.image} style={{height:"60%", width:"100%"}}/>
            <h1>{products.name}</h1>
            <h3>{products.price}</h3>
            <h4>{products.description}</h4>
            <Link to ='/detail-page' state={products}>View Detail</Link>
            </div>
        ))}
    </div>
  )
}
