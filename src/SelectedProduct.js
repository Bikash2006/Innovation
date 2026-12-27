import React from 'react'

export default function SelectedProduct({product, closePopup}) {
  return (
    <div>
        <h1>{product.name}</h1>
        <img src={product.image} style={{height: "100px", width: "100px"}}/>
        <button onClick={closePopup}>Close</button>
    </div>
  )
}
