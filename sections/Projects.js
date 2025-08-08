"use client";

import { ShowCase } from "@/components/ShowCase";
import React from "react";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-[#1a1a1a] px-4 py-12"
    >
      {/* Title in top-right on desktop, top-center on mobile */}
      <div className="absolute top-6 left-6 text-3xl sm:text-4xl md:text-6xl font-bold text-black">
        Projects
      </div>

      {/* Content area */}
      <div className="w-full max-w-7xl mx-auto text-center">
        <ShowCase />
      </div>
    </section>
  );
}
