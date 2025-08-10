import React from "react";

const StatsCard = ({value,label , sublabel}) => {
  return (
    <div className="font-pop">
      <h3 className="font-bold leading-none  text-white text-7xl">{value}</h3>
      <small
        style={{ color: "var(--light-dark-two)" }}
        className="uppercase text-base"
      >
        {label} <br /> {sublabel}
      </small>
    </div>
  );
};

export default StatsCard;
