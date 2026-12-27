import React from 'react'
import Bikash from './Bikash.jpg';

export default function StudentDetails() {
  return (
    <div style={{textAlign: "center",fontFamily: "Arial",backgroundColor: "#f2f2f2",padding: "20px",borderRadius: "10px",width: "300px",margin: "50px auto"}}>

      <h1 style={{ color: "blue" }}>
        Student Profile
      </h1>

      <img src={Bikash} style={{width: "120px",height: "120px",borderRadius: "50%",objectFit: "cover"}}/>

      <h2 style={{ color: "green" }}>
        Bikash Chaudhary
      </h2>

      <p style={{ fontSize: "18px" }}>
        <b>Age:</b> 20
      </p>

      <p style={{ fontSize: "18px" }}>
        <b>Course:</b> BSc. CSIT
      </p>

      <p style={{ fontSize: "18px" }}>
        <b>Address:</b> Kathmandu, Nepal
      </p>

    </div>
  );
}

