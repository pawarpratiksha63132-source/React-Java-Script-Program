import React from "react";

function Event1(){
    const handlechange=(e)=>{
        console.log("details:",e.target.value)
    }
     return (
        <div>
            <TextField id="Standard-basic" label="Name" variant="standard" onCharge={(e)=>{console.log(e.target.value)}}/>Name:

            <TextField id="Standard-basic" label="Name" variant="standard" onCharge={handlechange}/>Password:

            <TextField id="Standard-basic" label="Name" variant="standard" onCharge={(e)=>{handlechange(e)}} />Email:
        </div>
     )
}
export default Event1