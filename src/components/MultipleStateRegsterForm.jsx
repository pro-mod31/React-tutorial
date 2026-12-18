import React, { useState } from 'react'

function MultipleStateRegsterForm() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [age, setAge] = useState()


    function handleSubmit(e) {
        e.preventDefault();
        alert(
            "Name" + name +
            "\nEmail" + email +
            "\nAge :" + age
        )
    }
    return (
        <div>
            <h1>Student Registration</h1>

            <form onSubmit={handleSubmit}>

                <input type="text"
                    value={name}
                    placeholder='enter the name '
                    onChange={(e) => setName(e.target.value)} />

                <input type="email"
                    value={email}
                    placeholder='enter the email '
                    onChange={(e) => setEmail(e.target.value)} />

                <input type="Number"
                    value={age}
                    placeholder='enter the age '
                    onChange={(e) => setAge(e.target.value)} />

                <button type='submit'>
                    submit
                </button>


            </form>
        </div>
    )
}

export default MultipleStateRegsterForm