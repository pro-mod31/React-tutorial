
import React, { useState } from 'react';

function AddFruitArray() {
    const [fruits, setFruits] = useState([]);
    const [newFruit, setNewFruit] = useState("");

    function addFruit() {
        if (newFruit.trim() === "") return;
        setFruits([...fruits, newFruit.trim()]);
        setNewFruit("");
    }

    return (
        <div>
            <h1>Add the Fruit</h1>

            <input
                type="text"
                value={newFruit}
                onChange={(e) => setNewFruit(e.target.value)}
                placeholder="Enter the fruit"
            />

            <button onClick={addFruit}>
                Add Fruit
            </button>

            <h2>Fruit List</h2>

            {fruits.map((fruit, index) => (
                <h3 key={index}>
                    {index + 1}. {fruit}
                </h3>
            ))}
        </div>
    );
}

export default AddFruitArray;
