import React from 'react'
import RightSideCard from './RightSideCard'

const RightSide = (props) => {
  return (
    <div className='h-full w-full flex flex-nowrap gap-6 p-2 overflow-y-auto'>
        {props.users.map(function(elem, idx){
            return <RightSideCard img={elem.img} key={idx} id={idx} intro={elem.intro} tag={elem.tag}/>
        })}
    </div>
  )
}

export default RightSide
