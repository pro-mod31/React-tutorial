import React, { useState } from 'react'
import FormSumitting from './FormSumitting';

function LoginStatus() {
    const [isLoggedIn, setIsLoggedIn ] =useState(false)

    function handleLogin(){
        setIsLoggedIn(true);
    }
  



    
    if(isLoggedIn){
        return(
            <div>
                <FormSumitting/>
                <button onClick={()=>setIsLoggedIn(false)}>
                    Logout
                </button>
            </div>
        )
    }
  return (
    <div>
        <h1>please login</h1>
        <button onClick={handleLogin}>
            Login
        </button>

    </div>
  )
}

export default LoginStatus