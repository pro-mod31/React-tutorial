import React, { useState } from 'react'

function FruitArray() {
    const[Fruits , setFruits] = useState([
        "Apple","Banana","orange","mango"
    ])
  return (
    <div>
        <h1>
            Fruit list
        </h1>
        {Fruits.map((fruit , index)=>{
        return(
            <h3 key = {index}>
                {index + 1}.{fruit}
            </h3>
            
        )
        })}
    </div>
  )
}

export default FruitArray