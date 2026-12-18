import React from 'react'
 
const UseChild = React.memo(({increaseCount}) => {
    console.log("Child Rendered");


  return (
    <div>
      <h2> Child Component</h2>

      <button onClick={increaseCount}> Increase Form Child </button>
      
    </div>
  )

});

export default UseChild;
