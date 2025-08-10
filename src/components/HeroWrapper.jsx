import React from "react";
import StatsWrapper from "./StatsWrapper";

const HeroWrapper = () => {
  return (
    <div className="hero-wrapper pt-[120px] flex flex-col gap-6  ">
      <h2 className="font-pop uppercase text-white font-bold leading-none">
  <span className="block text-5xl md:text-8xl">Frontend</span>
  <span className="block text-5xl  md:text-8xl" style={{ color: "var(--light-dark)" }}>
    Developer
  </span>
</h2>

      <div>
        <p
        style={{ color: "var(--light-dark-two)" }}
        className="text-base font-pop "
      >
        Passionate about creating intuitive and engaging 
      </p>

      <p style={{ color: "var(--light-dark-two)" }}
        className="text-base font-pop ">user experiences.
        Specialize in transforming ideas</p>
      <p style={{ color: "var(--light-dark-two)" }}
        className="text-base font-pop ">into beautifully crafted products.</p>
      </div>

      <StatsWrapper/>
    </div>

    
  );
};

export default HeroWrapper;
