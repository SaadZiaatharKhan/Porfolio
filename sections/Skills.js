"use client";

import React, { useState } from 'react';
import { skillsTitle, skills } from "@/constants/constants";
import { cn } from "@/lib/utils";
import ImageCarousel from "@/components/ImageCarousel";
import ParticleBackground from "@/components/ParticleBackground";

export default function Skills() {
  const [selectedSkillIndex, setSelectedSkillIndex] = useState(0);

  return (
    <section
  id="skills"
  className="relative w-full h-screen bg-white text-black flex items-center justify-center overflow-hidden"
>
      
      {/* Particle background is now a child and positioned absolutely to fill this section */}
      <ParticleBackground className="absolute inset-0 z-0" />

      {/* Main content container with a higher z-index */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-8">
        
        {/* "Skills" title on the top left */}
        <div className="absolute top-8 left-8 text-4xl md:text-6xl font-bold">
          Skills
        </div>

        {/* Image carousel in the center of the screen */}
        <div className="relative perspective-1000">
          <ImageCarousel images={skills[selectedSkillIndex]} />
        </div>

        {/* Menu for images on the bottom right */}
        <div className="absolute bottom-8 right-8 flex flex-col items-end space-y-4">
          <ul className="list-none p-0 m-0">
            {skillsTitle.map((title, index) => (
              <li
                key={title}
                className={cn(
                  "cursor-pointer text-xl md:text-3xl font-semibold transition-all duration-300 ease-in-out",
                  "hover:scale-110 hover:text-blue-400",
                  index === selectedSkillIndex
                    ? "scale-125 text-purple-600"
                    : "text-gray-600"
                )}
                onClick={() => setSelectedSkillIndex(index)}
              >
                {title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}