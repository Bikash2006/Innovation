import React from 'react'
import { useLocation } from 'react-router-dom'

export default function DarazDetailPage() {
    const location = useLocation()
    const cards = location.state
  return (
    <div>
        <div style={{height:"50vh", width:"200px", border: "1px solid #c8c2c2"}}>
        <img src={cards.image} style={{height:"30vh", width:"100%"}}/>
        <div style={{display:"flex", alignContent:"center"}}>
        <p style={{height:"20px", width:"30px", fontSize:"14px", fontWeight:"bold", border:"1px solid white", backgroundColor:"#F85606", color:"white"}}>{cards.offer}</p>
        <p style={{fontSize:"14px"}}>{cards.description}</p>
        </div>
        
        <h2 style={{color:"#F85606", fontSize:"18px", margin: 0, lineHeight:"0px"}}>{cards.price}</h2>
        <h6 style={{color:"#969292", fontSize:"10px", lineHeight:"0px"}}>{cards.discount}</h6>
        <p style={{fontSize:"12px", margin: 0, lineHeight:"0px"}}>{cards.sold}</p>
        </div>
    </div>
  )
}
