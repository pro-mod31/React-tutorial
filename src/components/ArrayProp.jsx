import React from 'react'

function ArrayProp({ skills }) {
    return (
        <>
            <h2>this is a example of the arrayprops</h2>
            <h3>Skills</h3>
            <ul>
                {skills.map((skill) =>
                    (<li key={skill}>{skill}</li>))}
            </ul>
        </>
    )

}

export default ArrayProp