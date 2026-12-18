import React from 'react'

function Revision() {
    const handleclick=()=>{
        alert ("aavajo")
    }

  return (
    <div>
      <button onClick={()=>{  
        alert("hello")
      }}>HE</button>
    <button onClick={handleclick}>SHE</button>
    
    <button onClick={()=>{handleclick()}}>IT</button>
    </div>
  )
}

export default Revision
