import React from 'react'

export default function Rendering() {
    const loggedIn = false
    function greet(){
        if(loggedIn === true){
          return <h1>Welcome</h1>
        }
        else{
            return "Please Login"
        }
           
    }
  return (
    <div>
        {/* {greet()} */}
        <h1>{loggedIn ? "Welcome" : "Please login"}</h1>
    </div>
  )
}
