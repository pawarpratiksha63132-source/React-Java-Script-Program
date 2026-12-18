// { useContext } = is a Destructure without hook use for dastructure
import React, { useContext } from 'react'
import UserContext from './UserContext'

function HomeContext() {

// its a third flow of context API start from const 
    const user = useContext(UserContext);

  return (
    
    <div>
      <h1>Hello {user} </h1>
    </div>
  )
}

export default HomeContext
