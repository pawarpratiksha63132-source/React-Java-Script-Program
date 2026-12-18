import React from 'react'

function FormPractice() {
  return (
    <div>
        <h1>Self Details</h1>
      Name:<input type='text'  />
      <br/>
       <br/> 
      Email:<input type='email'/>
      <br/>
     <br/>   
      Phone number:<input type='tel'/>
     <br/>   <br/>
      password:<input type='password'/>
 <br/>       <br/>
      Address:<textarea type='textarea'/>
  <br/>      <br/>

      <label>Gender:</label>
  <br/>      <br/>
      Male:<input type='radio' value='male'name='gender'/>
      Female:<input type='radio' value='female'name='gender'/>
<br/> <br/> 
       <label>Hobbies:</label>
       Reading<input type='checkbox'value='reading'/>
       Writing<input type='checkbox'value='writing'/>
       Dancing<input type='checkbox'value='Dancing'/>
 <br/>  <br/>      
       <label>City:</label>
       <select>
        <option>Mumbai</option>
        <option>Nashik</option>
        <option>Amhadabad</option>
       </select>
 <br/> 
  <br/> 
<button>Submit</button>
    </div>
  )
}

export default FormPractice




