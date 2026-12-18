import React from 'react'

function ObjectProps({student}) {
  return (
    <div>
        <h2>this is a object props</h2>
        <h3>student</h3>
        <p>Name : {student.name}</p>
        <p>Age : {student.age}</p>
        
    </div>
  )
}

export default ObjectProps