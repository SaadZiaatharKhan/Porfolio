import React from "react";
import { CometCard } from "@/components/ui/comet-card";
import { FlipWords } from "@/components/ui/flip-words";

const Designation = () => {
  const words = [
    "Full Stack Developer",
    "AI Enthusiast",
    "7× Hackathon Finalist",
    "3D Web Creator",
    "Cross-Platform Dev",
    "MVP Builder",
    "Tech Enthusiast",
    "DSA & CS Learner",
    "Problem Solver",
  ];
  return (
    <CometCard>
      <button
        type="button"
        className="my-10 flex md:w-[320px] w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#FF0000] p-2 md:my-20 md:p-4"
        aria-label="View invite F7RA"
        style={{
          transformStyle: "preserve-3d",
          transform: "none",
          opacity: 1,
        }}
      >
        <div className="flex-col justify-center items-center mx-2">
          <div className="relative mt-2 w-full md:font-semibold md:text-4xl text-xl text-white">
            I am a
          </div>
          <div className="relative mt-2 w-full md:font-semibold md:text-3xl text-xl text-white">
            <FlipWords words={words} />
          </div>
        </div>
      </button>
    </CometCard>
  );
};

export default Designation;
