
import React, {useState} from 'react'
import { useLocation, Link } from 'react-router-dom'

export default function StudentInfo() {
  let location = useLocation()
  let student = location.state
  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", backgroundColor: "white", padding: "30px", width: "350px", margin: "100px auto", borderRadius: "10px", boxShadow: "0px 0px 10px gray"}}>
      <h1>Student Details</h1>
      <img src={student.image} style={{ width: "150px", height: "150px", borderRadius: "50%", objectFit: "cover"}} />
      <h2>Name: {student.name}</h2>
      <h3>Roll No: {student.rollno}</h3>
      <h3>Program: {student.program}</h3>
      <h3>Semester: {student.semester}</h3>
      <h3>College: {student.college}</h3>
      <Link to="/" style={{border: "2px solid white", backgroundColor: "red", color: "white", borderRadius: "8px", textDecoration: "none"}}>Back to Dashboard</Link>

    </div>
  )
}
