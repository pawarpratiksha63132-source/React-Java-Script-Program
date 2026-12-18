import React from 'react'

function Event() {
  const handleclick=()=>{ 
    alert("chal chal have")  
  }
  return (
    <div>

      {/* METHOD-1 */}
      <button onClick={()=>{
        alert("chal nikad") 
      }}>HELLO</button>

      {/* METHOD-2 */}
      <button onClick={handleclick}>BYE</button>
      
      <button onClick={()=>{handleclick()}}>BE</button>

    </div>
  )
}

export default Event
