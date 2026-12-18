import React, { useEffect } from 'react'
import axios from "axios"

function AxiosApi1get() {
  // hook
  const[data,setdata]=React.useState([])
  useEffect(()=>{

    // axios get api key deun mg ti browser la call honar

    axios.get('https://dummyjson.com/products')
    .then((res)=>{    
  console.log(res.data)

   setdata(res.data)

    })
    .catch((err)=>{
      console.log("error",err)
    })
  },[]) 

  return (
 <div>
      
</div>
  )
}

export default AxiosApi1get
