import { CometCard } from "@/components/ui/comet-card";

export function Intro() {
  return (
    <CometCard>
      <button
        type="button"
        className="my-10 flex md:w-[640px] w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#0000FF] p-2 md:my-20 md:p-4"
        aria-label="View invite F7RA"
        style={{
          transformStyle: "preserve-3d",
          transform: "none",
          opacity: 1,
        }}
      >
        <div className="mx-2">
          <div className="relative mt-2 w-full font-semibold md:text-3xl text-xl text-white">
            I’m a Full-Stack Developer with 2+ years building AI-powered, scalable web products. I prototype fast, validate with users, and take projects from MVP to production while leading small teams — I also share knowledge, contribute to open-source, and design immersive 3D/motion-powered user experiences.
          </div>
        </div>
      </button>
    </CometCard>
  );
}
