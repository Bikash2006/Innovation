import React from 'react'

export default function SelectedCard({card}) {
  return (
    <div>
        <div style={{height:"100vh", width:"100%", border: "1px solid #c8c2c2"}}>
        <img src={card.image} style={{height:"60vh", width:"100%"}}/>
        <div style={{display:"flex", alignContent:"center"}}>
        <p style={{height:"30px", width:"30px", fontSize:"14px", fontWeight:"bold", border:"1px solid white", backgroundColor:"#F85606", color:"white"}}>{card.offer}</p>
        <p style={{fontSize:"18px"}}>{card.description}</p>
        </div>
        
        <h2 style={{color:"#F85606", fontSize:"24px", margin: 0, lineHeight:"0px"}}>{card.price}</h2>
        <h6 style={{color:"#969292", fontSize:"16px", lineHeight:"0px"}}>{card.discount}</h6>
        <p style={{fontSize:"14px", margin: 0, lineHeight:"10px"}}>{card.sold}</p>
        </div>
    </div>

  )
}
