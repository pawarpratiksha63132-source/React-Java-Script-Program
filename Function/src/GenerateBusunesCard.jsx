import React from 'react';
import "./BusinessCard.css";


function GenerateBusunesCard() {
    
// hooks
    const[data,setdata]=React.useState({});
    const[array,setArray]=React.useState([]);


    const handlechange=(e)=>{
      setdata({...data,[e.target.name]:e.target.value})
    }

    const handleclick=()=>{
      setArray([...array,data])  
      console.log(data)
    }


    return (
    <div>
        <div className='container'> 

      <h1>Generate Business Card</h1> 
      Name:<input type='text'name='name'value={data.name} onChange={(e)=>{
        handlechange(e)
      }}/>
      <br/>
      <br/>
      
      Email:<input type='email'name='email' value={data.email}onChange={(e)=>{
            handlechange(e)
      }}/>
      <br/>
      <br/>

      Enter Your Phone-Number:<input type='tel'name='phone'value={data.phone}onChange={(e)=>{
            handlechange(e)
      }}/>
      <br/>
      <br/>

      Enter Your Address<input type='textarea' name ='Address'value={data.Address} onChange={(e)=>{
        handlechange(e)
      }}/>
      <br/>
      <br/>

      <button onClick={()=>{
        handleclick()
        console.log(data)
      }}>SUBMIT</button>
      </div>

{/* card - used to bootstrap*/}

<br/>

{array.map((val)=>(

<div className="card"> 
  <div className="color-grid">
    
    <h5 className="card-title">{val.name}</h5> 
    <p className="card-subtitle mb-2 text-body-secondary">{val.phone}</p>
    <p className="card-text">{val.Address}</p>

    <a href="#" className="card-link">{val.email}</a>
    
  </div>
</div>
))}


   </div>

    

  )
}

export default GenerateBusunesCard
