
import React, { useEffect } from 'react'

function Useeffect() {
    const[name,setname]=React.useState("PRATIKSHA")
    const[color,setcolor]=React.useState("RED")
    useEffect(()=>{
        console.log("useEffect called...!")
    },[color])
// if }), },[] ), [name],[color] anyone use this, and has shown the result.
  return (
    <div>
      <button onClick={()=>{
        setname("PAWAR")  
      }}>Name</button>

      {name}  {color}    

      <button onClick={()=>{
        setcolor("GREEN")
      }}>Color</button>
    </div>
  )
}

export default Useeffect
