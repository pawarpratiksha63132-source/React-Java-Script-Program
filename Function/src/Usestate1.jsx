import React,{useState} from 'react'

function Usestate1() {
    const[count,setcount]=useState(0)
  return (
    <div>
      <button onClick={()=>{setcount(count+1)}}>increment</button>
      {count}
      <button onClick={()=>{setcount(count-1)}}>decrement</button>
    </div>
  )
}

export default Usestate1
