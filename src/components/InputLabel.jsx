import React, { useState } from 'react'
function InputLabel() {
    const[name ,setName]=useState("")
  return (
    <div>
        <h1>Enter The Name</h1>
        <input type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        
        />
        <h2>NAme :{name}</h2>
    </div>
  )
}

export default InputLabel