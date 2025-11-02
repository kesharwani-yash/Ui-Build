import React from 'react'
import RightSideCard from './RightSideCard'

const RightSide = (props) => {
  return (
    <div className='h-full w-full flex flex-nowrap gap-9 p-2 overflow-y-auto'>
        {props.users.map(function(elem){
            return <RightSideCard img={elem.img} intro={elem.intro} tag={elem.tag}/>
        })}
    </div>
  )
}

export default RightSide
