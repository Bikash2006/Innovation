import React, {useState} from 'react'
import Bikash from './Bikash.jpg';
import { Link } from 'react-router-dom'

export default function StudentManagementSystem() {
  const [students, setStudents] = useState([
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
    
  ]); 

   const addStudent = () => {
    const newStudent = {
      image: Bikash,
      name: "New Student",
      rollno: students.length + 1,
      program: "BSc.CSIT",
      semester: "Third",
      college: "Aadim College of Management and IT"
    };
    setStudents([...students, newStudent]);
  };

  const removeStudent = () => {
    setStudents(students.slice(0, -1));
  };


  return (
    <div>
      <div style={{backgroundColor: "blue" ,display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px"}}><div style={{flex: 1}}>
        <h1 style={{color: "yellow", textAlign: "center", margin: "0"}}>DASHBOARD</h1>
      </div>
    <div style={{display: "flex",gap: "10px"}}>
      <button onClick={addStudent} style={{ backgroundColor: "green", color: "white", padding: "10px", border: "none", borderRadius: "5px"}}>
        Add Student</button>
      <button onClick={removeStudent} style={{ backgroundColor: "red", color: "white", padding: "10px", border: "none", borderRadius: "5px"}}>
      Remove Student
    </button>
  </div>

</div>

     <div style ={{ display:"grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: "10px",   columnGap: "0px", boxShadow: "0px 0px 10px gray" }}>
      {students.map((students)=>(
        <div style={{height:"58vh", width:"200px", border: "1px solid white", textAlign: "center",fontFamily: "Arial",backgroundColor: "#f2f2f2",padding: "20px",borderRadius: "10px",width: "300px",margin: "50px auto", boxShadow: "0px 0px 10px gray"}}>
        <img src={students.image} style={{width: "120px",height: "120px",borderRadius: "50%",objectFit: "cover"}}/>
        <h2>Name: {students.name}</h2>
        <h2 style={{ fontSize: "18px" }}>RollNo: {students.rollno}</h2>
        <h2 style={{ fontSize: "18px" }}>Program: {students.program}</h2>
        <h2 style={{ fontSize: "18px" }}>Semester: {students.semester}</h2>
        <h2 style={{ fontSize: "18px" }}>College: {students.college}</h2>
        <Link to ='/student-info' state={students} style={{border: "2px solid white", backgroundColor: "red", color: "white", borderRadius: "8px", textDecoration: "none"}}>View Detail</Link>
         

      

      </div>
       ))}
      </div>
      </div>
  )
}
