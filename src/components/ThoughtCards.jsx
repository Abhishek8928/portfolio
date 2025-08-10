import React from "react";

const ThoughtCards = ({ title, description, publishedDate, readingTime }) => {
  return (
    <div className="w-full p-6 mb-2 project-card custom-transition bg-hover-dark rounded-2xl  relative ">
      <div className="project-content-wrapper flex flex-col gap-4 justify-between font-pop">
        <div className="project-content">
          <div className="w-[70%] md:w-[60%] font-pop flex flex-col gap-4">
            <h4 className="text-white text-2xl text-medium-custom font-semibold">
              {title}
            </h4>
            <p className="text-muted-dark font-normal text-base">
              {description}
            </p>
          </div>

          <div className="arrow size-6 custom-transition -rotate-45 absolute  right-[30px] top-[30px]">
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
        <div className="flex w-full justify-between">
          <span className="text-base text-muted-dark">{publishedDate}</span>
          <span className="text-base text-muted-dark">
            {readingTime}min Read
          </span>
        </div>
      </div>
    </div>
  );
};

export default ThoughtCards;
