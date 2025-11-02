
const RightSideCard = (props) => {
  console.log(props);
  
  return (
    <>
    <div className="h-full w-70 rounded-3xl shrink-0 overflow-hidden relative">
        <img className='h-full w-full object-cover' src={props.img} alt='Image'/>
        <div className='card absolute top-0 left-0  bg-linear-to-t from-black/90 via-black/40 via-50%  to-transparent text-white h-full w-full p-7 flex flex-col justify-between rounded-2xl'>
        <div className='bg-white text-black w-12 flex justify-center font-bold text-xl items-center h-12 rounded-full'>{props.id+1}</div>
        <div className='flex flex-col gap-15'>
        <div>{props.intro}</div>
        <div><button className="bg-blue-800 cursor-pointer px-7 h-9 rounded-full">{props.tag}</button>
    </div>
    </div>
      </div>
    </div>
    </>
  )
}

export default RightSideCard
