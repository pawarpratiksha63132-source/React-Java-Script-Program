import axios from 'axios';
import React from 'react';


function WeatherApp() {
    const[data,setdata]=React.useState("");
   const [array,setArray]=React.useState({});

   

     const handlechange=(e)=>{
    setdata(e.target.value)
     }

     const handleclick=()=>{
      console.log(data)
      let apiKey = '5f114b623b2c42d49c3102625230807'
         axios
      .get(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${data}&aqi=no;`
      )
      .then((res)=>{
        console.log(res.data)

      setArray(res.data)
      })
    
      .catch((err)=>{
           console.log("error",err)
      })
      
    }


  return (

    //  navbar 

    <div style={{color:"blue"}}>
        {/* nav size bigger height = {p-3}-4,5,6...as you wish */}
        {/* bg-primary = blue color */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary p-4 bg-primary"  > 
            
  <div >
   
    <a style={{fontSize:"15px", display:"flex", justifyContent:"center", paddingLeft:"10px",}}>🌤 Pratiksha Weather App
</a>  
    
  </div>
</nav>

   <br/>  
   <center>
   <div>
<div>
     {/* Search bar */}
  <div>
<input type="text" className="form-control" placeholder='ENTER CITY' name='city' value={data.city}  
 onChange={(e)=>{handlechange(e)}} style={{width:'20%',fontSize:"14px"}}/> 
  </div>
</div>
<br/>
 <br/> 
   
   {/* button */}
<button className="btn btn-primary" type="submit"
 onClick={()=>{handleclick()
    console.log(data)
}} >SUBMIT</button>
</div>
</center>
<br/>
{/* weather card */}
{array.location?(
<center> 
<div className="card" style={{width: "18rem", backgroundColor:"#d4f1f9",
boxShadow:"0 4px 15px gray",
borderRadius:"15px"
}}>
  <img src="" 
  className="" alt=""></img>
  {/* card-img-top */}
  <div className="card-body"> 
    <h5 className="card-title">{array.location.name}</h5>
    <p className="card-text"> {array.current.temp_c}C</p>
  </div>
  <ul className="list-group list-group-flush">
    <li className="list-group-item">Country : {array.location.country}</li>
    <li className="list-group-item">Humidity : {array.current.humidity}%</li>
    <li className="list-group-item">Wind : {array.current.uv}kph</li>
  </ul>
  <div className="card-body">
    <a href="#" className="card-link">Card link</a>
    <a href="#" className="card-link">Another link</a>
  </div>
  
</div>
</center>

):
(
  <h2>no data found</h2>
)
}
 </div>

  )
}

export default WeatherApp
