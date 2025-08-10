import React from "react";
import { experienceConfig } from "../Utils/constant";
import ExperienceCard from "./ExperienceCard";

const ExperienceWrapper = () => {
  return (
    <div className="project-wrapper  max-h-screen pt-[120px]">
      <h2 className="text-5xl md:text-8xl pb-4 font-pop uppercase text-white font-bold leading-none">
        1 YEARS OF
        <br />
        <span style={{ color: "var(--light-dark)" }}>EXPERIENCE</span>
      </h2>

      <div className="project-card-wrapper   w-full ">

          {
            experienceConfig.map(exper => <ExperienceCard {...exper}  />)
          }
      
      </div>
    </div>
  );
};

export default ExperienceWrapper;
