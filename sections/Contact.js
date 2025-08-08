"use client";

import ContactsCanvas from "@/components/ContactsCanvas";
import ContactsHtml from "@/components/ContactsHtml";
import { Canvas } from "@react-three/fiber";
import React from "react";

const Contact = () => {
  return (
    <div className="h-screen w-full relative">
      <Canvas
        camera={{
          position: [0, 0, 5],
          // fov: 75
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1, // above particles
        }}
      >
        <ContactsCanvas />
      </Canvas>
      <ContactsHtml />
    </div>
  );
};

export default Contact;
