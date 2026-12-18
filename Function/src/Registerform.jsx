import React from 'react'

function Registerform(props) {
  return (
    <div>
      
      <h1>REGISTER FORM</h1>
      
      NAME:<input type='text'/>
      <br/>
      <br/>

      AGE:<input type='number'/>
      <br/>
      <br/>

      MOBILENUMBER:<input type='text'/>
      <br/>
      <br/>

      <button onClick={()=>{props.checklogin()}}>LOGIN</button>
      <br/>
      <br/>
      
      <button>REGISTER</button>
      <br/>
    </div>


  )
}

export default Registerform
