import React from 'react'
import LeftSide from './LeftSide'
import RightSide from './RightSide'

const Page1Content = (props) => {
  return (
    <div className='h-full w-full flex gap-16 rounded-xl px-20 py-5'>
      <LeftSide/>
      <RightSide users={props.users}/>
    </div>
  )
}

export default Page1Content
