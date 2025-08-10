import React from "react";
import {projectConfig} from "../Utils/constant.js"
import ProjectCard from "./ProjectCard.jsx";
const ProjectWrapper = () => {
  return (
    <div className="project-wrapper min-h-screen pt-[120px]">
      <h2 className="text-5xl md:text-8xl pb-4 font-pop uppercase text-white font-bold leading-none">
        Recent
        <br />
        <span style={{ color: "var(--light-dark)" }}>Project</span>
      </h2>

        <div className="project-card-wrapper   w-full ">

          {
            projectConfig.map(project => <ProjectCard {...project}  />)
          }
      
      </div>
    </div>
  );
};

export default ProjectWrapper;
