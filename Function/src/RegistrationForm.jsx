import React from 'react';
// import "./Registerform.css";
// import './RegtrationForm.css'
// import "./Register1.css";

function RegistrationForm() {
  const[name,setname]=React.useState("")
  const[lastname,setlastname]=React.useState("") 
  const[date,setdate]=React.useState("")
  const[radio,setradio]=React.useState("")
  const[email,setemail]=React.useState("")
  const[phonenumber,setphonenumber]=React.useState("")
  const[Subject,setsubject]=React.useState([])  
  

  const handlechange=(e)=>{
    let data=Subject
   if (data.includes(e.target.value)){
    data.splice(data.indexOf(e.target.value),1)
   }
   else{
         data.push(e.target.value)
   }
 setsubject(data)
  }


return (
  
    <div className="container">

      <h2>Registration Form</h2>
<br/>

<div className="form-row"></div>

  <div>
     Name:<input type='text' name='name' placeholder='johny' onChange={(e)=>{
      setname(e.target.value)  
      }}/>   
  </div>  
<br/>
<div>
      Last Name:<input type='text'name='lastname' placeholder='Nelson' onChange={(e) => {
      setlastname(e.target.value)
    }}/>  
</div>

<br/>
<div>
<div>
      Birthday:<input type='date'name="birthday" onChange={(e)=>{
        setdate(e.target.value)
      }}/>
</div>

<br/>

<div>
      <label>Gender:</label>
      Male:<input type='radio'name='gender'value='male'onChange={(e)=>{
        setradio(e.target.value)
      }}/>
      Female:<input type='radio'name='gender'value='Female'onChange={(e)=>{
        setradio(e.target.value)
      }}/>
</div>
</div>

<br/>
<div>
     Email: <input type='email' name="email" onChange={(e)=>{
      setemail(e.target.value)
     }}/>
</div>
<br/>
<div>
     Phone number:<input type='tel' name='phoneno' onChange={(e)=>{
      setphonenumber(e.target.value)
     }}/>
</div>
<br/>

     <label>Subject</label>
     <select name='subject'onChange={handlechange}>
        <option value='choose option'>Choose option</option>
        <option value='maths'>Math</option>
        <option value='science'>Science</option>
        <option value='computer'>Computer</option>
     </select>
 <br/>  
<br/>
   <button onClick={() => {
      console.log (name, lastname, date, radio, email, phonenumber, Subject)
    }}>Register</button>


    </div>
  )
}

export default RegistrationForm
