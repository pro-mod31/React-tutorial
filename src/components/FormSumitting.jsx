import React, { useState } from 'react'

function FormSumitting() {
     const [name, setName] = useState("");
     function handleSubmit(e){
        e.preventDefault();
        alert("welcome" + name);
     }
  return (
    <div>
        <h1>Registration Form</h1>
        <form onSubmit={handleSubmit} >
            <input type="text"
            placeholder='enter the name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required />
            <button  type='submit'>
               submit
            </button>
        </form>
    </div>
  )
}

export default FormSumitting