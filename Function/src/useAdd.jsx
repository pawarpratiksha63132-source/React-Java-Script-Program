import React, { useState } from 'react'
// use :- Creating a custom hook.
// call the add logic 
function useAdd() {
    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")
    const [result, setResult] = useState("")

    const addNumbers = () => {
        setResult(Number(num1) + Number(num2));   
        }

    return {
        num1, num2, setNum1, setNum2, result, addNumbers
    }


}

export default useAdd
