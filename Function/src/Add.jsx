import React, { useState } from "react";
import useAdd from "./useAdd";

function App() {
    let { num1, num2, setNum1, setNum2, result, addNumbers 
    } = useAdd()  

    return (
        <div>
            <h3>Addition</h3>
            <input
                type="number"
                placeholder="Enter First Number"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
            />
            <br /><br />

            <input
                type="number"
                placeholder="Enter Second Number"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
            />

            <br />
            <br />

            <button onClick={addNumbers}>
                Add
            </button>

            <h3>Result:{result}</h3>
        </div>
    );
}

export default App;


