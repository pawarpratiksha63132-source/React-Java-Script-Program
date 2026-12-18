import React from "react";

 function OnChange(){
    const handlechange=(e)=>{
        console.log("details:",e.target.value)
    }
    return (
        <div>
      Name:      <input id="standard-basic" label="Name" variant="standard" onChange={(e)=>{console.log(e.target.value)}} />
         <br/> 
            <input id="standard-basic" label="Name" varient="stardand" onChange={handlechange}/>Password:
<br/>
          <input id="standard-basic" label="Name" variant="standard" onChange={(e)=>{handlechange(e)}}/> Email:
            
        </div>

    )
 }
 
 export default OnChange