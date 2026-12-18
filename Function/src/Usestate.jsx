import React from 'react'

function Usestate() {
    const[count,setcount]=React.useState(0)
  return (
    <div>
      <button onClick={()=>{setcount(count+1)}}>increment</button>
      {count}
      <button onClick={()=>{setcount(count-1)}}>decrement</button>
    </div>
  )
}

export default Usestate
