import React from 'react'

function Memo1() {
    console.log("memo1 called....!")
  return (
    <div>
      Memo1
    </div>
  )
}

export default React.memo(Memo1)

