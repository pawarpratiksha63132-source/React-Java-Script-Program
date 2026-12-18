import React, { useRef } from 'react'

function UseRef() {
    let input=useRef()


    const handleclick=(()=>{
        input.current.focus()
    //     input.current.value="pratiksha"
    //     input.current.disabled=true
    })

  return (
    <div>
      Name:<input type='text' name='name'/> 
<br/>
     Mobile Number:  <input type='tel' name='mobile number' ref={input}/>  
<br/>
     Email: <input type='text' name='email'/>
<br/>
       <button onClick={handleclick}> SUBMIT </button>
    </div>
  )
}

export default UseRef
