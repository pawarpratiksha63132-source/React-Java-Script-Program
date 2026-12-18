import React,{ useMemo } from 'react'

function UseMemo() {
    const[A, setA]=React.useState(0)
    const[B, setB]=React.useState(0)
    const[Ans, setAns]=React.useState(0)

    useMemo(()=>{
        setAns(A+B)
    },[A,B])
  return (
    <div>

      A<input onChange={(e)=>{setA(parseInt(e.target.value))}}/> 


      B<input onChange={(e)=>{setB(parseInt(e.target.value))}}/>  

      {Ans}
    </div>
  )
}

export default UseMemo
