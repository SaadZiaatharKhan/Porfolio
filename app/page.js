import Projects from "@/sections/Projects";
import Introduction from "@/sections/Introduction";
import Skills from "@/sections/Skills";
import { Canvas } from "@react-three/fiber";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <Introduction />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
