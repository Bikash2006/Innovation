import React, {useState, useRef, useEffect} from 'react'
import SelectedCard from './DarazSelectedCard'

export default function DarazPopup() {
    let [selectedCard, setSelectedCard] = useState(null)
    let selectedCardRef = useRef(null)
    useEffect(() => {
  function handleClickOutside(event) {
    if (
      selectedCardRef.current &&
      !selectedCardRef.current.contains(event.target)
    ) {
      setSelectedCard(null)
    }
  }

  document.addEventListener("click", handleClickOutside)

  return () => {
    document.removeEventListener("click", handleClickOutside)
  }
}, [])
    let cards = [
    {
      "image" : "https://img.drz.lazcdn.com/static/np/p/9b78f12fd89a0b9231372a379c7f61af.jpg_400x400q75.jpg",
      "offer" : "1.1",
      "description" : "Brown Leather Ankle Boots For Men",
      "price" : "Rs. 1,199",
      "discount" : "75% Off",
      "sold" : "505 sold"
    },
     {
      "image" : "https://img.drz.lazcdn.com/g/kf/Sdde39f5651fd45b2939afce0d09a279bE.jpg_400x400q80.jpg_.avif",
      "offer" : "1.1",
      "description" : "Suction Cup Phone Case Mount Stand ",
      "price" : "Rs. 99",
      "discount" : "5% Off",
      "sold" : "20 sold"
    },
     {
      "image" : "https://img.drz.lazcdn.com/static/np/p/a0cc707d7e9245ffeaa317b1bbb08070.jpg_400x400q80.jpg_.avif",
      "offer" : "1.1",
      "description" : "Multi-Purpose C2 Kitchen Cleaner Spray For Kitchen",
      "price" : "Rs. 125",
      "discount" : "7% Off",
      "sold" : "15 sold"
    },
     {
      "image" : "https://img.drz.lazcdn.com/static/np/p/cd33dba366e8439bb689b0c7238fda2d.jpg_400x400q80.jpg_.avif",
      "offer" : "1.1",
      "description" : "NEW Unisex Winter Fleece Face Mask",
      "price" : "Rs. 99",
      "discount" : "2% Off",
      "sold" : "5 sold"
    },
     {
      "image" : "https://img.drz.lazcdn.com/g/kf/Sf4e7029981374b31866a8ba173332bbbU.jpg_720x720q80.jpg_.webp",
      "offer" : "1.1",
      "description" : "Arksh Food Luxury Non Dairy Creamer - 400gm",
      "price" : "Rs. 1125",
      "discount" : "5% Off",
      "sold" : "50 sold"
    },
     {
      "image" : "https://img.drz.lazcdn.com/g/kf/Sb85b9598d5d04b84b4460c417d0045d34.jpg_400x400q75.jpg",
      "offer" : "1.1",
      "description" : "Brown Classic Vertile Ankle Boot In Paramount Quality",
      "price" : "Rs. 1,109",
      "discount" : "8% Off",
      "sold" : "53 sold"
    },
    {
      "image" : "https://img.drz.lazcdn.com/static/np/p/a71d768cb7492b53c64053075af2e413.jpg_400x400q80.jpg_.avif",
      "offer" : "1.1",
      "description" : "Hot Water Rubber Bag 35Cm X 20Cm",
      "price" : "Rs. 350",
      "discount" : "5% Off",
      "sold" : "530 sold"
    },
    {
      "image" : "https://img.drz.lazcdn.com/static/np/p/f8c9663f935ecb75725ee1a8b3a5eded.jpg_400x400q80.jpg_.avif",
      "offer" : "1.1",
      "description" : "Vintage T9 Rechargeable Electric Hair Trimmer",
      "price" : "Rs. 250",
      "discount" : "2% Off",
      "sold" : "35 sold"
    },
    {
      "image" : "https://img.drz.lazcdn.com/static/np/p/42e8190c9dec787b2f047b15218f6189.jpg_400x400q75.jpg",
      "offer" : "1.1",
      "description" : "Holder 1080P HD Wi-Fi Camera",
      "price" : "Rs. 712",
      "discount" : "42% Off",
      "sold" : "520 sold"
    },
    {
      "image" : "https://img.drz.lazcdn.com/g/kf/Sc82fc341dc9648e9b24f37be661592ccp.jpg_400x400q80.jpg_.avif",
      "offer" : "1.1",
      "description" : "Summer Men's Breathable Round Neck T-shirt",
      "price" : "Rs. 888",
      "discount" : "50% Off",
      "sold" : "299 sold"
    },
    {
      "image" : "https://img.drz.lazcdn.com/collect/sg/p/f1b5b03665bb229c4f3e4807da809cfe.png_400x400q80.png_.avif",
      "offer" : "1.1",
      "description" : "Cotton Kurti set",
      "price" : "Rs. 1,525",
      "discount" : "56% Off",
      "sold" : "153 sold"
    },
    {
      "image" : "https://img.drz.lazcdn.com/g/kf/S1bf642b7804047c899d19aab95d5c055O.jpg_400x400q80.jpg_.avif",
      "offer" : "1.1",
      "description" : "Truepower Instant Electric Water Heating Tap",
      "price" : "Rs. 1,787",
      "discount" : "11% Off",
      "sold" : "20 sold"
    }

]
  return (
     <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
      <div style={{display: "grid",gridTemplateColumns: selectedCard ? "repeat(4, 1fr)" : "repeat(6, 1fr)",rowGap: "10px",columnGap: "10px"}}>
      {cards.map((cards)=>(
        <div style={{height:"55vh", width:"200px", border: "1px solid #c8c2c2"}}>
        <img src={cards.image} style={{height:"30vh", width:"100%"}}/>
        <div style={{display:"flex", alignContent:"center"}}>
        <p style={{height:"20px", width:"30px", fontSize:"14px", fontWeight:"bold", border:"1px solid white", backgroundColor:"#F85606", color:"white"}}>{cards.offer}</p>
        <p style={{fontSize:"14px"}}>{cards.description}</p>
        </div>
        
        <h2 style={{color:"#F85606", fontSize:"18px", margin: 0, lineHeight:"0px"}}>{cards.price}</h2>
        <h6 style={{color:"#969292", fontSize:"12px", lineHeight:"0px"}}>{cards.discount}</h6>
        <p style={{fontSize:"12px", margin: 0, lineHeight:"10px"}}>{cards.sold}</p>
        <button onClick={()=> setSelectedCard(cards)}>ViewDetail</button>
        </div>
      ))}
    </div>
    {selectedCard && (
    <div ref={selectedCardRef} style={{ position: "sticky", top: "20px" }}>
    <SelectedCard card={selectedCard} />
  </div>
)}
</div>
  )
}
