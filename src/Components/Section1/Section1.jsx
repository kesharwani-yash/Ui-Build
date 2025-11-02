import React from 'react'
import Navbar from './Navbar'
import Page1Content from './Page1Content'

const Section1 = (props) => {
  
  return (
    <div className='h-screen w-full flex flex-col gap-9 px-10 py-7'>
      <Navbar/>
      <Page1Content users={props.users}/>
    </div>
  )
}

export default Section1
