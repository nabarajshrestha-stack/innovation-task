import React from 'react'

export default function Rendering() {
    const loggedIn = false;
    // function greet(){
    //     if(loggedIn == true){
    //         return "Welcome"
    //     }else{
    //         return "Please Login"
    //     }
    // }
  return (
    <div>
        {/* {greet()} */}

        <h1>{loggedIn ? "Welcome" : "Please Login"}</h1>
    </div>
  )
}
