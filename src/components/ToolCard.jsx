import React from 'react'

const ToolCard = ({name , use , imageUrl}) => {
  return (
     <div className="w-[100%] md:w-[48%] flex-shrink-0 mb-1 tool-card h-24 custom-transition bg-hover-dark rounded-2xl p-4 flex gap-4 items-center">

            <img className='h-10' src={imageUrl} alt="" />

            <div className="tool-intro">
                <h4 className="text-white text-2xl text-medium-custom font-semibold">
             {name}
            </h4>
            <p className="text-muted-dark text-base">{use}</p>
            </div>
            
        </div>
  )
}

export default ToolCard;