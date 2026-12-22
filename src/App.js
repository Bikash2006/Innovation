import React from 'react'
// import './App.css'
import Header from './Header'
import Footer from './Footer'
import Paragraph from './Paragraph'
import Button from './Button'
import Student from './Student'
import Product from './Product'
import Daraz from './Daraz'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    // <div>
    //   {/* <Header/>
    //   <Paragraph/>
    //   <Button/>
    //   <Footer/> */}
    //   {/* <Student name={"Bikash"} roll={7}/> */}


    // {/* <h1>Innovation</h1> */}
    // // </div>

    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Daraz/>}/>
      <Route path='/home' element={<Footer/>}/>
    </Routes>
    </BrowserRouter>
    
  )
}
