

import React from 'react'

const ProjectCard = ({id , title , subtitle , imageUrl}) => {
  return (
    
        <div className="w-full p-4 mb-4 project-card custom-transition bg-hover-dark rounded-2xl flex gap-[2vw] items-center  relative ">
          <div className="project-img w-[150px] overflow-hidden rounded-xl h-[150px] bg-red-900">

            <img className="w-full h-full object-cover" src={imageUrl} alt="" />
          </div>

          <div className="project-content font-pop">
            <h4 className="text-white text-2xl text-medium-custom font-semibold">
              {title}
            </h4>
            <p className="text-muted-dark text-base">{subtitle}</p>

            <div className="arrow size-6 custom-transition -rotate-45 absolute right-[30px] top-[30px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                focusable="false"
                viewBox="0 0 24 24"
                color="var(--token-733bbd01-4431-42a0-b8b0-48fb9de5f3db, rgb(244, 108, 56))"
                style={{
                  userSelect: "none",
                  width: "100%",
                  height: "100%",
                  display: "inline-block",
                  fill: "var(--token-733bbd01-4431-42a0-b8b0-48fb9de5f3db, rgb(244, 108, 56))",
                  flexShrink: 0,
                }}
              >
                <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z"></path>
              </svg>
            </div>
          </div>
        </div>
      
  )
}

export default ProjectCard