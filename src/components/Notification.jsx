import React, { useState } from 'react'

function Notification() {
    const [show, setShow] = useState(false);
  return (
    <div>
        <h1>Notification</h1>
        <button onClick={()=> setShow(!show)}>
            Toggle Notification
        </button>
      

    </div>
  )
}

export default Notification