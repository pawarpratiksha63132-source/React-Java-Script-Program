import React, { useState } from "react";
import useCustom from "./useCustom";  

function App() {
  
   let { num1, num2, setNum1, setNum2, result, add, subtract, multiply, divide} = useCustom();   

  
  return (
    <div>
      <h2>Calculator</h2>

      <input
        type="number"
        placeholder="First Number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Second Number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <br /><br />

      <button onClick={add}>Add</button><br/>
      <button onClick={subtract}>Subtract</button><br/>
      <button onClick={multiply}>Multiply</button><br/>
      <button onClick={divide}>Divide</button><br/>

      <h3>Result: {result}</h3>
    </div>
  );
}

export default App;