import React from 'react'

function Prac() {
    const[count,setcount]=React.useState(0)
  return (
    <div>
      <button onClick={()=>{setcount(count+1)}}>Incremrnt </button>
      {count}
      <button onClick={()=>{setcount(count-1)}} >Decrement </button>
    </div>
  )
}

export default Prac
