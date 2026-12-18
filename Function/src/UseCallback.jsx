import React, { useState, useCallback } from 'react'
// usechild ethe call krun mg app.jsx main file  mathe usecallback call krne 
import UseChild from './UseChild';

// it is a function of use callback
function UseCallback() {
  const [count, setCount] = useState(0);


  const increaseCount =useCallback(()=> {
    setCount((prev) => prev + 1 );
  }, []);
  return (

    <div style={{ padding: "20px" }}>
      <h1>UseCallback Example :-</h1>

      <h3>Count: {count}</h3>

      <button onClick={increaseCount}>Increse Count</button> 

      <br/>
      <br/>

    <UseChild increaseCount = {increaseCount}/>

    </div>

  )
}

export default UseCallback
