import React from 'react';
import axios from 'axios';

function AxiosApi2Delete() {

     const handleclick=()=>{
        axios.delete("https://dummyjson.com/products/9")
        
        .then((res)=>{
     console.log(res.data)
        })

        .catch((err)=>{
    console.log(err)
        })
     }
  return (
    <div>
      <button onClick={()=>{
        handleclick()
      }}>Delete</button>
    </div>
  )
}

export default AxiosApi2Delete





