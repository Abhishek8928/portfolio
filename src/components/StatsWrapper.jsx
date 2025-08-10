import React from 'react'
import { statsConfig } from '../Utils/constant'
import StatsCard from './StatsCard'

const StatsWrapper = () => {
  return (
   <div className="flex gap-[4vw]">
    

    {
        statsConfig.map(stat => (
            <StatsCard {...stat} />
        ))
    }
   </div>
  )
}

export default StatsWrapper