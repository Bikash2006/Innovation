import React from 'react'
import Bikash from './Bikash.jpg';
import { Link } from 'react-router-dom'

export default function StudentManagementSystem() {
  let students = [
    {
      "image" : Bikash,
      "name" : "Bikash Chaudhary",
      "rollno" : 7,
      "program" : "BSc.CSIT",
      "semester" : "Third",
      "college" : "Aadim College of Management and IT"
    },
    {
      "image" : Bikash,
      "name" : "Bikash Chaudhary",
      "rollno" : 7,
      "program" : "BSc.CSIT",
      "semester" : "Third",
      "college" : "Aadim College of Management and IT"
    },
    {
      "image" : Bikash,
      "name" : "Bikash Chaudhary",
      "rollno" : 7,
      "program" : "BSc.CSIT",
      "semester" : "Third",
      "college" : "Aadim College of Management and IT"
    },
    {
      "image" : Bikash,
      "name" : "Bikash Chaudhary",
      "rollno" : 7,
      "program" : "BSc.CSIT",
      "semester" : "Third",
      "college" : "Aadim College of Management and IT"
    },
    {
      "image" : Bikash,
      "name" : "Bikash Chaudhary",
      "rollno" : 7,
      "program" : "BSc.CSIT",
      "semester" : "Third",
      "college" : "Aadim College of Management and IT"
    },
    {
      "image" : Bikash,
      "name" : "Bikash Chaudhary",
      "rollno" : 7,
      "program" : "BSc.CSIT",
      "semester" : "Third",
      "college" : "Aadim College of Management and IT"
    }
    
  ]
  return (
    <div>
      <h1 style={{ backgroundColor: "Blue", color: "yellow", textAlign: "center"}}>DASHBOARD</h1>
     <div style ={{ display:"grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: "10px",   columnGap: "0px", boxShadow: "0px 0px 10px gray" }}>
      {students.map((students)=>(
        <div style={{height:"58vh", width:"200px", border: "1px solid white", textAlign: "center",fontFamily: "Arial",backgroundColor: "#f2f2f2",padding: "20px",borderRadius: "10px",width: "300px",margin: "50px auto", boxShadow: "0px 0px 10px gray"}}>
        <img src={students.image} style={{width: "120px",height: "120px",borderRadius: "50%",objectFit: "cover"}}/>
        <h2>Name: {students.name}</h2>
        <h2 style={{ fontSize: "18px" }}>RollNo: {students.rollno}</h2>
        <h2 style={{ fontSize: "18px" }}>Program: {students.program}</h2>
        <h2 style={{ fontSize: "18px" }}>Semester: {students.semester}</h2>
        <h2 style={{ fontSize: "18px" }}>College: {students.college}</h2>
        <Link to ='/student-info' state={students} style={{border: "2px solid white", backgroundColor: "red", color: "white", borderRadius: "8px"}}>View Detail</Link>
         

      

      </div>
       ))}
      </div>
      </div>
  )
}
