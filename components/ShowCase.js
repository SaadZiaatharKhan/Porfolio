"use client";

import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import AgriguardianApp from "@/public/images/AgriguardianApp.jpg";
import AgriguardianWeb from "@/public/images/AgriguardianWeb.png";
import CareConnect from "@/public/images/CareConnect.png";
import EchoGuide from "@/public/images/EchoGuide.jpg";
import Zoo from "@/public/images/Zoo.png";
import HealthVision from "@/public/images/HealthVision.png";

export function ShowCase() {
  const testimonials = [
    {
      quote:
        "Agriguardian: A React Native app leveraging ESP32-CAM and environmental sensors for AI-powered crop disease detection, treatment advice, market price insights, and nearby agro-supplier discovery.",
      name: "AgriGuardian App",
      designation: "React Native, ESP32-CAM, Supabase, Langchain, Computer Vision, FastAPI",
      src: AgriguardianApp,
      github: "https://github.com/SaadZiaatharKhan/Agriguardian",
    },
    {
      quote:
        "A powerful web application which is able to showcase crop diseases and give treatment recommendations.",
      name: "Agriguardian Web",
      designation: "Next.js, Langchain, Computer Vision, FastAPI, Python, OpenCV, Gemini, Stream, Tailwind CSS",
      src: AgriguardianWeb,
      github: "https://github.com/SaadZiaatharKhan/Agriguardian-AI_Crop_Disease_Detection_and_Treatment_Advisor",
    },
    {
      quote:
        "This project provides an emergency alert system designed to assist senior citizens living alone in connecting with nearby nurses in case of accidents or health emergencies.",
      name: "CareConnect",
      designation: "Next.js, React, Tailwind CSS, Nodejs, Websocket, Leafletjs, MongoDB, OpenStreetMap, OpenRouteService",
      src: CareConnect,
      github: "https://github.com/SaadZiaatharKhan/CareConnect-search-nurses-near-you",
    },
    {
      quote:
        "EchoGuide is a low-cost, wearable assistive device that helps visually impaired users navigate safely using real-time audio cues. It uses an ESP32-CAM and a Flask server running lightweight object detection to recognize obstacles and respond to voice queries, promoting independence through smart vision and speech-based guidance.",
      name: "EchoGuide",
      designation: "Python, OpenCV, Flask, ESP32-CAM, Face Recognition, Embedded C, YOLO V8",
      src: EchoGuide,
      github: "https://github.com/SaadZiaatharKhan/EchoGuide",
    },
    {
      quote:
        "This is a 3D Zoo made with the help of react-three/fiber and react-three/drei",
      name: "3D Zoo",
      designation: "React, Three.js, React-three/fiber, React-three/drei",
      src: Zoo,
      github: "https://github.com/SaadZiaatharKhan/Zoo",
    },
    {
      quote:
        "HealthVision AI is built to support healthcare professionals in diagnosing conditions using both medical images (e.g., X-rays, CT scans) and patient text records.",
      name: "HealthVision AI",
      designation: "React, JavaScript, TailwindCSS, Gemini API",
      src: HealthVision,
      github: "https://github.com/SaadZiaatharKhan/HealthVision-AI",
    },
  ];

  return (
    <div className="w-full flex justify-center">
      <AnimatedTestimonials
        testimonials={testimonials}
        autoplay
      />
    </div>
  );
}
