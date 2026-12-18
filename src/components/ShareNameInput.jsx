import React from 'react'

function ShareNameInput({name ,setName}) {
  return (
    <div>
        <h2>Enter Your Name</h2>
        <input type="text"
        value={name}
        onChange={(event)=>setName (event.target.value)}
        placeholder='Enter the name'
        required />
        

        
    </div>
  )
}

export default ShareNameInput