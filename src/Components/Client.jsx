import React from 'react'
import Avatar from 'react-avatar';   /* ✅ added import */

const Client = ({userName}) => {
  return (
    <div className='client'>   {/* ✅ fixed: was Client in CSS */}
      <span className='userName'>
        <Avatar name={userName} size={50} round="14px" />  {/* ✅ Avatar now works */}
        {userName}
      </span>
    </div>
  )
}

export default Client
