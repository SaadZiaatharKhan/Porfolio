import { CometCard } from "@/components/ui/comet-card";

export function Passion() {
  return (
    <CometCard>
      <button
        type="button"
        className="my-10 flex md:w-[600px] w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#0BDA51] p-2 md:my-20 md:p-4"
        aria-label="View invite F7RA"
        style={{
          transformStyle: "preserve-3d",
          transform: "none",
          opacity: 1,
        }}
      >
        <div className="mx-2">
          <div className="relative mt-2 w-full font-semibold text-xl text-white">
            Passionate about AI-driven solutions, hackathon innovation, and building scalable products, with a track record of winning and reaching finals in top hackathons, growing startups, and delivering impactful freelance projects — ready to bring the same energy and results to your team.
          </div>
        </div>
      </button>
    </CometCard>
  );
}
