import React, {useState} from 'react'
import Daraz from './Daraz'
import SelectedProduct from './SelectedProduct'

export default function Popup() {
    let [selectedProduct, setSelectedProduct] = useState(null)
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
    }
    
]
  return (
    // <div>
        /* <h1>Popup</h1>
        <button onClick={()=> setIsOpen(!isOpen)}>ShowPopUp</button>
        {isOpen &&
        <Daraz/>
        } */
    // </div>
    <>
    <div style={{display:"flex", justifyContent:"space-evenly", flexWrap:"wrap"}}>
        {products.map((products)=>(
            <div style={{height:"80vh", width:"300px", border: "2px solid black"}}>
            <img src={products.image} style={{height:"60%", width:"100%"}}/>
            <h1>{products.name}</h1>
            <h3>{products.price}</h3>
            <h4>{products.description}</h4>
            <button onClick={()=> setSelectedProduct(products)}>ViewDetail</button>
            </div>
        ))}
    </div>

    {selectedProduct &&
    <SelectedProduct
    product={selectedProduct}
    closePopup = {()=>setSelectedProduct(null)}
    />
    }
</>
  )
}


