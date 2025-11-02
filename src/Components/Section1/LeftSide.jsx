import { MoveUpRight } from "lucide-react"

const LeftSide = () => {
  return (
    <div className="h-full flex flex-col justify-between rounded-2xl w-1/3">
      <div className="upper flex flex-col gap-8  ">
        <div className="text-[3rem] flex flex-col gap-2 font-extrabold leading-none">
            <div>Prospective</div>
            <div>customer</div>
            <div>segmentation</div>
        </div>
        <div className="h-max w-9/10 ">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, repellendus! Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, accusamus.</p>
        </div>
      </div>
      <button><MoveUpRight className="w-20 h-20 text-red-600"/></button>
    </div>
  )
}

export default LeftSide
