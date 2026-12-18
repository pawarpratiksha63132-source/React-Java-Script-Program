import React from 'react';
import axios from 'axios';      

function AxiosApi3Post() {
    // 1st step hook 
    const[data,setdata]=React.useState({})
    // 2 is handlechange declaire
    const handlechange=(e)=>{
        setdata({...data,[e.target.name]:e.target.value})
    }
  const handleclick =()=>{
    //  console.log("data",data)  

    // 3 AxiosApi= ,data 
axios.post("https://dummyjson.com/products/add", data)  

    .then((res)=>{
        console.log("data:",res.data)
    })

    .catch((err)=>{
        console.log("error",err)

    })

 }
    return (
    <div>
        <br/>
      Description : <input type="text" name='description' value={data.description} onChange={(e)=>{
    handlechange(e)
      }}/>

<br/><br/>

      Id : <input type="text" name='id' value={data.id} onChange={(e)=>{
   handlechange(e)
      }}/>

      <br/>
      <br/>

      Price : <input type="number"  name='price' value={data.price} onChange={(e)=>{
 handlechange(e) 
      }}/> 
      <br/>
      <br/>

      Title : <input type="text" name='title' value={data.title} onChange={(e)=>{
       handlechange(e)
      }}/>

      <br/>
      <br/>

      <button onClick={()=>{handleclick()}}>Post</button>
    </div>
  )
}

export default AxiosApi3Post
