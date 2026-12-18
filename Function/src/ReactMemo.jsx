import React from 'react'
// do props called 
function ReactMemo(props) { 
  // this line called is console on screen 
 console.log("memo called....!")
  return (
    <div>
      {/*  give the props line  - and this file connect to parent file props let name-.....
      Memo{prps.name} dippent on there line props */}
      Memo{props.name}

    </div>
  )
}

export default React.memo(ReactMemo)
// this method is final run - ki jya file madhe change kele
//  tich file madhil text, content output honar 