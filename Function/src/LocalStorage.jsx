import React from 'react'

function LocalStorage() {
    const[name,setname]=React.useState('');
    const[password,setpassword]=React.useState('');
  return (
    <div>

      Name:<input type='name' name='name'onChange={(e)=>{setname(e.target.value)}}/>
<br/>
      Password:<input type='password' name='password'onChange={(e)=>{setpassword(e.target.value)}}/>
<br/>
      
      <button onClick={()=>{
     localStorage.setItem("name",name)
     localStorage.setItem("password",password)
      }}>SET ITEM</button>
<br/>

         <button onClick={()=>{
         let ans=localStorage.getItem("name")
         console.log(ans)
         let ans1=localStorage.getItem("password")   
         console.log(ans1)
         }}>GET ITEM</button>
 <br/>

            <button onClick={()=>{
             localStorage.removeItem("name")
            //  remove item madhe kontahi ak item remove honar to ghetla name nahite password.
            //  localStorage.removeItem("password")
            }}>REMONE ITEM</button>
            <br/>

               <button onClick={()=>{
               localStorage.clear() 
               }}>CLEAR</button>
               <br/>

    </div>
  )
}

export default LocalStorage
