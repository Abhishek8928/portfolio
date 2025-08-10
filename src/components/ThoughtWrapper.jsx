

import React from 'react'
import { thoughtsConfig } from '../Utils/constant'
import ThoughtCards from './ThoughtCards'

const ThoughtWrapper = () => {
  return (
    <div className="project-wrapper min-h-screen pt-[120px]">
      <h2 className="text-5xl md:text-8xl pb-4 font-pop uppercase text-white font-bold leading-none">
       Design 
        <br />
        <span style={{ color: "var(--light-dark)" }}>in Code</span>
      </h2>

        <div className="project-card-wrapper   w-full ">

          {
            thoughtsConfig.map(thought => <ThoughtCards {...thought}  />)
          }
      
      </div>

      
    </div>
  )
}

export default ThoughtWrapper