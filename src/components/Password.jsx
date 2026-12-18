import React, { useState } from 'react'

function Password() {
    const [show, setshow] = useState(false);
  return (
    <div>
        <h1>this is a password example</h1>
        <input type={show? "text":"password"}placeholder="Enter a password"/>
        <button onClick={()=> setshow(!show)}>
            {show ? "Hide Password":"Show Password"}
        </button>
    </div>
  )
}

export default Password