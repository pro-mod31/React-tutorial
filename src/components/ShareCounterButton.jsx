import React from 'react'

function ShareCounterButton({count , setCount}) {
    
  return (
    <div>
        <button onClick={()=>setCount((previous)=>previous + 1)}>
            Increase
        </button>
        <button onClick={()=>setCount((previous)=>previous -1)}>
            Decrease
        </button>
    </div>
  )
}

export default ShareCounterButton