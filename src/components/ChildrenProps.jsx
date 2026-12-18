import React from 'react'

function ChildrenProps({children}) {
  return (
    <div>
        <h2>this is children props</h2>
        <div>
            {children}
        </div>
    </div>
  )
}

export default ChildrenProps