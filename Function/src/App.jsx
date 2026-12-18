// import React from "react";
// import Syntax from "./Syntax";
// import Props from "./Props";
// import PropsPractice from "./propsPractice";
// import Basic from "./Basic";
// import Event from "./Event";
// import Revision from "./revision";
// import OnChange from "./OnChange";
// import Event1 from "./Event1";
// import Objprop from "./Objprop";
// import Usestate from "./Usestate";
// import Usestate1 from "./Usestate1"
// import Prac from "./UsestatePrac"

// import Login from "./Conditionalrendering2";
// import Register from "./Conditionalrandering1";

// function App(){
// Hooks method conditional rendering or with method as props .
// const[login,setislogin]=React.useState()




// let name="pratiksha" 
// let name ="priya"

// let obj={
//   name:"pratiksha",
//   age:22
// }
// return(
// <div>
{/* <Syntax/> */ }
{/* <Props an={name}/> */ }
{/* <PropsPractice name={name}/> */ }
{/* <Event/>
 <Basic/>
 <Revision/> */}
{/* <OnChange/> */ }
{/* < Event1/> */ }
{/* <Objprop abc={obj}/> */ }
{/*<Usestate/> */ }
{/* <Usestate1/> */ }
{/* <UsestatePrac/> */ }


// conditional rendering code output method 
{/* {login?<Register/>:<Login/>} */ }

// </div>
// )
// }
// export default App





//  2  child files - login and register form make a separate file and then in the parent file code run.
//  Registerform and loginform on button click both page are open 
//  checklogin method as props :-   
// import React from 'react'
// import Loginform from "./Loginform";
// import Registerform from "./Registerform";     

// function App() {

// hook method :-
//   const[login,setislogin]=React.useState(true)
//    this method is - on click button-this two lines 
//   const checklogin=()=>{
//     setislogin(!login)
//   }
//   return (
//     <div>

//   {/*  in under div tag pass value ,did pass ,pass kele in ternary method */}
//   {/* checklogin={checklogin} - this are on login page on click button */}
//       {login?<Loginform checklogin={checklogin} />:<Registerform checklogin={checklogin} />}
//     </div>
//   )
// }

// export default App  



// used the Useeffect method :-
// import React from 'react'
// import Useeffect from './Useeffect'

// function App() {
//   return (
//     <div>
//       <Useeffect/>
//       {/* call the method */}
//     </div>
//   )
// }

// export default App


// Form run output 
//  import React from 'react'
// import Form from './Form'
// import RegistrationForm from './RegistrationForm'
// import FormPractice from "./FormPractice";
// import LocalStorage from './LocalStorage';
// import RefreshtaskLS from './RefreshTaskLS';
// import AxiosApi1get from './AxiosApi1get';
// import GenerateBusunesCard from './GenerateBusunesCard';
// //  import AxiosApi2Delete from './AxiosApi2Delete';
// // import AxiosApi3Post from './AxiosApi3Post';
// import AxiosApi4Put from './AxiosApi4Put';
// import WeatherApp from './WeatherApp';
// function App() {
//  return (
// <div>
{/* <Form/> */ }
{/* <RegistrationForm/> */ }
{/* <FormPractice/>*/ }
{/* < LocalStorage/> */ }
{/* <RefreshtaskLS/> */ }
{/*       <AxiosApi1get/> */ }
{/* <GenerateBusunesCard/> */ }
{/* <AxiosApi2Delete/> */ }
{/* <AxiosApi3Post /> */ }
{/* < AxiosApi4Put/>  */ }
// <WeatherApp/> 

//  </div>
//  )
//  }

//  export default App




// conditional rendering :--- 

// import React from 'react'
// import Login1 from './Login1'
// import Regi1 from './Regi1'
// function App() {
//   const [ login , setislogin ]= React . useState(false)
//   return (
//     <div>
//       {login?<Login1/>:<Regi1/>}
//     </div>
//   )
// }

// export default App


// // Method as props :-        
// import React from 'react'
// import Login1 from './Login1'
// import Regi1 from './Regi1'
// function App() {
//   const [ login , setislogin ]= React . useState(false)
//  const  checklogin=()=>{
// setislogin(!login)
//   }
//   return (
//     <div>
//       {login?<Login1 checklogin={checklogin}/>:<Regi1 checklogin={checklogin}/>}
//     </div>
//   )
// }
// export default App


// react memo :-  
// import React from 'react'
// import ReactMemo from './ReactMemo'
// import Memo1 from './Memo1'

// function App() {
//   // this one lines means is props 
//   let name="Pratiksha Sisode proffesion is Web developer "
//   // then I did taken on child file (export default App react.memo(file name)) and then 
//   // parent file chages -proffesion is web deloper hi ak file props ne pass keli tr ti react.memo madhe 
//   // tr tich file run zaleli show hoil called hoil -inspect- console madhe 
//   // and show child file given props in their name...
//   return (
//     <div>
//       {/* props pass kiya  */}
//       <ReactMemo name={name}/>

//       <Memo1/>

//     </div>

//   )
// }

// export default App



import React from 'react'
import UseMemo from './UseMemo'
import UseRef from './UseRef'
import ExpenseTrackerUI from './ExpenseTrackerUI'
import Add from './Add'
import Customhook from './Customhook'

// Use context :--
import Child1 from './Child1'
import Child2 from './Child2'
import AppContext from './AppContext'

// usecontext example practice 
import UserContext from './UserContext'
import HomeContext from './HomeContext'

import UseCallback from './UseCallback'

function App() {
  // let name = "Yash"


  //  take value daclaire keli 
  // let name = "pratiksha";

  return (
    <div>
      {/* <UseMemo/> */}
      {/* <UseRef/> */}
       <ExpenseTrackerUI/>
      {/* <Add/> */}
      {/* <Customhook/> */}

      {/*value declaire from provider  */}

      {/* <AppContext.Provider value={name} this is (context API) flow>
        <Child1 />
        <Child2 />
      </AppContext.Provider> */}


      {/* usecontext example take value={pratiksha}/value={name} म्हणजे Context मध्ये "pratiksha" ठेवल.:-- */}
      {/* value={data} = data/name means name="pratiksha","patil" */}
      {/* second flow of context provider - <UserContext.Provider value={name}> */}
        {/* <UserContext.Provider value={name}> 
          <HomeContext />
        </UserContext.Provider> */}

{/* <UseCallback/> */}
      

    </div>
  )
}

export default App





//  React Routing :--

// import React from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import Home from './Home'
// import Navbar from './Navbar'
// import About from './About' 

// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path='/' element={<Home />} />
//           <Route path='/about' element={<About />} />  
//           <Route path='/contact' element={<h1>Contact</h1>} />

//         </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App
