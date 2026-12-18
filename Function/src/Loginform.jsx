import React from 'react'

function Loginform(props) {
  return (
    <div>
      <h1>LOGIN</h1>

      USERNAME:<input type='text'/>
      <br/>
      <br/>

      PASSWORD:<input type='password'/>
  <br/>
  <br/>

  <button> LOGIN</button>
  <br/>
  <br/>

  {/* pass krne  */}
  <button onClick={()=>{props.checklogin()}}>REGISTER</button>
    </div>

  )
}

export default Loginform
