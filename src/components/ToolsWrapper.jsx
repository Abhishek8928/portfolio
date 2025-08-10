


import React from 'react'
import { toolsConfig } from "../Utils/constant";
import ToolCard from './ToolCard';
const ToolsWrapper = () => {
  return (
    <div className="project-wrapper  max-h-screen pt-[120px]">
      <h2 className="text-5xl md:text-8xl pb-4 font-pop uppercase text-white font-bold leading-none">
       PREMIUM
        <br />
        <span style={{ color: "var(--light-dark)" }}>TOOLS</span>
      </h2>


      <div className="flex flex-wrap gap-4">

       {
        toolsConfig.map(tool => <ToolCard {...tool}  />)
       }



      </div>
      
    </div>
  )
}

export default ToolsWrapper