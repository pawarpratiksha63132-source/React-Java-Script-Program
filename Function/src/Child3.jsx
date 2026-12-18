import React, {useContext} from 'react'
import AppContext from './AppContext'


function Child1() {
  let x = useContext(AppContext)
  return (
    <div>
      
      Child3 {x}
    </div>
  )
}

export default Child1
