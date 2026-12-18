import React from 'react'
import axios from 'axios'

function AxiosApi4Put() {
  const[data,setdata]=React.useState({})

  const handlechange=(e)=>{
    setdata({...data,[e.target.name]:e.target.value})
  }

  const handleclick=()=>{


    console.log(data);
axios
   .put("https://dummyjson.com/products" + data.id,data)
   .then((res) => {
     console.log(res.data);
   })

   .catch((err)=> {
    console.log(err);
   });
  }


  return (
    <div>
      <br/>
    Description: <input type='text' name='Describtion' value={data.describtion} onChange={(e)=>{
    handlechange(e)
     }}/>
<br/>
<br/>

    Id:<input type='text' name='id' value={data.id} onChange={(e)=>{
 handlechange(e)
    }}/>
<br/>
 <br/>

    Price: <input type='number' name='price' value={data.price} onChange={(e)=>{
     handlechange(e)       
    }}/>
  <br/>
  <br/>  
    
    Title: <input type='text' name='title' value={data.title} onChange={(e)=>{
 handlechange(e)
    }}/>
    <br/>
    <br/>

    <button onClick={()=>{handleclick()}}>Update</button>
    </div>
    
  )
}

export default AxiosApi4Put
