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
import DetailPage from './DetailPage'
import Rendering from './Rendering'
import DarazDetailPage from './DarazDetailPage'
import StudentForm from './StudentDetails'
import State from './State' 
import Popup from './Popup'
import DarazPopup from './DarazPopup'
import UseEffect from './UseEffect'
import StudentManagementSystem from './StudentManagementSystem'
import StudentInfo from './StudentInfo'

export default function App() {
  return (
    // <div>
    //   {/* <Header/>
    //   <Paragraph/>
    //   <Button/>
    //   <Footer/> */}
    //   {/* <Student name={"Bikash"} roll={7}/> */}


    // {/* <h1>Innovation</h1> */}
    // </div>
    

    <BrowserRouter>
    <Routes>
      {/* <Route path='/' element={<Product/>}/> */}
      <Route path='/home' element={<Footer/>}/>
      <Route path='/detail-page' element={<DetailPage/>}/>
      <Route path='/render' element={<Rendering/>}/>
      <Route path='/daraz' element={<Daraz/>}/>
      <Route path='/daraz-detail' element={<DarazDetailPage/>}/>
      <Route path='/student-form' element={<StudentForm/>} />
      <Route path='/state' element={<State/>}/>
      <Route path='/popup' element= {<Popup/>}/>
      <Route path='/darazpopup' element= {<DarazPopup/>}/>
      <Route path='/effect' element={<UseEffect/>}/>
      <Route path='' element={<StudentManagementSystem/>}/>
      <Route path='/student-info' element={<StudentInfo/>}/>
    </Routes>
    </BrowserRouter>
    
  )
}
