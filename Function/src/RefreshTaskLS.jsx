import React from 'react'
import { useEffect } from 'react';

function RefreshTaskLS() {
    const[Username,setUsername]=React.useState('');
    const[password,setpassword]=React.useState('');

    // 2. Get data from localStorage on page load.
    useEffect(()=> {
      const storedUsername = localStorage.getItem("Username");
      const Storagepassword = localStorage.getItem("password");

      if (storedUsername) setUsername(storedUsername);
      if (Storagepassword) setpassword(Storagepassword);
      //only one time regret hoto 
    }, []);


    // 1. on button clickdata will be stored in local Storage.
    const handleclick=(()=> {
      localStorage.setItem("Username",Username);
      localStorage.setItem("password",password);

      setUsername("");
      setpassword("");
    });

    
  return (
    <div>
      UserName:<input type='text'
      name='Username'
      value={Username}
      onChange={(e)=>{setUsername(e.target.value)}}></input>


      <br/>
      <br/>

      Password:<input type='password'
      name='password'
      value={password}
      onChange={(e)=>{setpassword(e.target.value)}}></input>
<br/>
<br/>

<button onClick={handleclick}>Submit</button>

    </div>
  );
}

export default RefreshTaskLS  
