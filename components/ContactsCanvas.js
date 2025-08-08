"use client";

import { Html, Stars } from "@react-three/drei";
import {Float} from '@react-three/drei'
import React from "react";
import { Astronaut } from "./Astronaut";
import HolographicDevice from "./HolographicDevice";
import Github from "@/public/images/Github.svg";
import Linkedin from "@/public/images/LinkedIn.svg";
import Gmail from "@/public/images/Gmail.svg";
import Image from "next/image";
import PostProcessingEffects from "./Effects";

const ContactsCanvas = () => {
  return (
    <>
    <color attach="background" args={["#1a1a1a"]} />
      <Stars radius={120} depth={50} count={5000} factor={4} saturation={0} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />


      <Float speed={5} rotationIntensity={0.1} floatIntensity={0.1}>
      <group scale={0.8} position={[0, -1, 3]}>
        <Astronaut />
      </group>
      </Float>

      <group position={[-0.32, 0.3, 4]} scale={0.13}>
        <HolographicDevice />
      </group>

      <PostProcessingEffects />

      <group position={[-0.48, 0, 4]} scale={0.3}>
        <Html>
          <div className="bg-white/30 backdrop-sepia-0 h-1/3 w-xs flex justify-center items-center flex-col m-2 p-1">
            <div className="text-2xl font-bold m-2 p-1">Reach Me At</div>

            <div className="flex contain-content m-3 p-2">
              <a href="https://github.com/SaadZiaatharKhan" target="_blank">
                <Image src={Github} className="h-12 w-12 m-1 p-1" />
              </a>
              <a href="https://www.linkedin.com/in/saadziakhan" target="_blank">
                <Image src={Linkedin} className="h-12 w-12 m-1 p-1" />
              </a>
              <a href="mailto:saadziaatharkhan@gmail.com" target="_blank">
                <Image src={Gmail} className="h-12 w-12 m-1 p-1" />
              </a>
            </div>

            {/* Download CV Button */}
            <a
              href="/Saad_Developer_Resume.pdf" // Make sure this file exists in the public/ directory
              download
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
            >
              Download CV
            </a>
          </div>
        </Html>
      </group>
    </>
  );
};

export default ContactsCanvas;
