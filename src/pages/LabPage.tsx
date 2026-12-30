import GrainSketch from "../components/vf/GrainSketch";
import { experiments } from "../data/cms";

export function LabPage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      <section className="w-full px-[28px] pt-[180px] pb-[80px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[22px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(Lab)</span>
          <h1 className="font-wide-vf text-[56px] sm:text-[84px] md:text-[112px] font-semibold tracking-[-0.04em] leading-[0.9] text-[#E9E7E2]">
            LAB
          </h1>
          <p className="max-w-[520px] text-[16px] leading-[1.5] text-[#7C7C84]">
            Small experiments in grain, light and motion.
          </p>
        </div>
      </section>

      <section className="w-full px-[28px] pt-[40px] pb-[130px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-[20px] gap-y-[56px]">
          {experiments.map((exp) => (
            <div key={exp.id} className="flex flex-col gap-[16px]">
              <div className="w-full h-[360px] md:h-[460px] border border-[#1D1D22] overflow-hidden">
                <GrainSketch
                  mode={exp.sketch}
                  voidColor="#050506"
                  inkColor="#E9E7E2"
                  accentColor="#6B7CFF"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              <div className="flex items-start justify-between font-mono-vf">
                <div className="flex flex-col gap-[8px]">
                  <div className="flex items-center gap-[12px] text-[13px]">
                    <span className="text-[#7C7C84]">{exp.number}</span>
                    <span className="text-[#E9E7E2]">{exp.title}</span>
                  </div>
                  <p className="text-[12px] text-[#7C7C84]">{exp.note}</p>
                </div>
                <span className="text-[12px] text-[#7C7C84]">{exp.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
