import React from 'react'

function Form() { 
    const[name,setname]=React.useState("")
    // these both methods had used to checkbox,hobbies hook method  
    // const[hobby,sethobby]=React.useState("")
    const[check,setcheck]=React.useState([])
// radio button hook method
    const[radio,setradio]=React.useState("")
    const[email,setemail]=React.useState("")
    
    const[password,setpassword]=React.useState("")
    const[address,setaddress]=React.useState("")


    // declaired handlechange in got the checkbox madhe ghetlay mhanun daclaired krav lagt,
    //  hook madhe check statement ghetle tr  
    
  const handlechange=(e)=>{
    let data=check
    if (data.includes(e.target.value)){
        data.splice(data.indexOf(e.target.value),1)
    }
    else{
        data.push(e.target.value)  
    }
    setcheck(data)
  }


  return (
    <div>
      <label> Register Form </label>
       Name:<input type='text' onChange={(e)=>{
        setname(e.target.value)
       }}/>
<br/>
<br/>

       Email:<input type='email'onChange ={(e)=>{
        setemail(e.target.value)
       }}/>
<br/>
<br/>
       Password<input type='password'onChange={(e)=>{
        setpassword(e.target.value)
       }}/>
<br/>
<br/>

       Address:<textarea type='textarea' onChange={(e)=>{
        setaddress(e.target.value)
       }}/>
<br/>
<br/>

       <label>Gender:</label>
       <br/>
        <input type='radio'value='male' name='gender' onChange={(e)=>{
        setradio(e.target.value)
       }}/>Male

       <br/>

       <input type='radio' value='female' name='gender' onChange={(e)=>{
        setradio(e.target.value)
       }}/>Female 
<br/>

<br/>

     <label>Hobbies:</label>
       <input type='checkbox' value='cricket' name='Hobbies' onChange={handlechange}/> Cricket
       <input type='checkbox' value='football' name='Hobbies' onChange={handlechange}/> Football

  <br/>
  <br/>    

     <button onClick={()=>{
        console.log(name,radio,check,password,address,email)
     }}>Submit</button>


    </div>
  )
}

export default Form
