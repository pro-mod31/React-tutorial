import React from 'react'

function FunctionProps({handleClick}) {
  return (
    <div>
        <h2>this is a function props</h2>
        <button onClick={handleClick}>
            Click ME
        </button>
    </div>
  )
}

export default FunctionProps