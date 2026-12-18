import React, { useState } from 'react'

function useCustom() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const add = () => {
    setResult(Number(num1) + Number(num2));
  };

  const subtract = () => {
    setResult(Number(num1) - Number(num2));
  }

  const multiply = () => {
    setResult(Number(num1) * Number(num2));
  };

  const divide = () => {
    setResult(Number(num1) / Number(num2));
  };

// return -: must be an object, so this mention is {....} same as const/let customhook 
  return { num1, num2, setNum1, setNum2, result, add, subtract, multiply, divide }
}

export default useCustom
