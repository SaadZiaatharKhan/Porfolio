"use client";

import { Achievements } from "@/components/Achievements";
import Designation from "@/components/Designation";
import { Intro } from "@/components/Intro";
import { Passion } from "@/components/Passion";

const Introduction = () => {
  return (
    <div className="relative p-8 text-black flex flex-col md:flex-row justify-between min-h-screen overflow-x-hidden">
      <div className="flex flex-col space-y-8">
        <div className="absolute top-8 left-8 text-4xl md:text-6xl font-bold">Introduction</div>
        <div className="md:text-left">
          <Designation />
        </div>
        <div className="md:text-left">
          <Intro />
        </div>
      </div>

      <div className="flex flex-col space-y-8 justify-end items-end">
        <div>
          <Achievements />
        </div>
        <div>
          <Passion />
        </div>
      </div>
    </div>
  );
};

export default Introduction;