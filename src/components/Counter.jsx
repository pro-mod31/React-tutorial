import React, { useState } from 'react'
function Counter() {
    const [count, setCount] = useState(0);
    function increase (){
        setCount(count + 1)
    }
      function reset (){
        setCount(0)
    }
      function decrease (){
        setCount(count - 1)
    }
  return (
    <div>
        <h1>this is the counter</h1>

        <h2>Count : {count}</h2>

        <button onClick={increase}>
            Increase
        </button>
        <button onClick={reset}>
            Reset
        </button>
      4   <button onClick={decrease}>
            Decrease
        </button>
        
    </div>
  )
  
}

export default Counter