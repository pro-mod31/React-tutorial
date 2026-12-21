import React, { useState } from 'react'

function FruitArray() {
    const[fruit , setfruit] = useState([
        "Apple","Banana","orange"
    ])
  return (
    <div>
        <h1>
            Fruit list
        </h1>
        {fruit.map((fruit , index)=>{
            <h3 key ={index}>
                {index + 1}.{fruit}
            </h3>
        })}
    </div>
  )
}

export default FruitArray