import React from 'react'

function BoolemProps({isActive , isPass , isAvilable}) {
  return (
    <div>
        <h2>this is a example of the boolem props</h2>
        <p>{isActive ? "Yes" : "No"}</p>
        <p>{isPass ? "Yes" : "No"}</p>
        <p>{isAvilable ? "Yes" : "No"}</p>
    </div>
  )
}

export default BoolemProps