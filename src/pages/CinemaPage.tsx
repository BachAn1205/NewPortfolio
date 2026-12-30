import GrainSketch from "../components/vf/GrainSketch";
import { experiments } from "../data/cms";

const FILM_ESSAYS = [
  {
    number: "01",
    title: "Character & Social Structure in Modern Cinema",
    focus: "Character Study · Social Realism",
    language: "EN / VI",
    summary:
      "How framing, silence, and spatial distance on screen mirror everyday social pressures and quiet resilience.",
    sketch: "orbit" as const,
  },
  {
    number: "02",
    title: "Light, Pacing, and Moral Ambiguity",
    focus: "Visual Language · Film Analysis",
    language: "EN / VI",
    summary:
      "Examining how directors use shadow and temporal pacing to turn ordinary environments into psychological landscapes.",
    sketch: "flow" as const,
  },
];

export function CinemaPage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      {/* Page head */}
      <section className="w-full px-[28px] pt-[180px] pb-[80px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[22px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(Art &amp; Cinema)</span>
          <h1 className="font-wide-vf text-[48px] sm:text-[84px] md:text-[104px] font-semibold tracking-[-0.04em] leading-[0.9] text-[#E9E7E2]">
            ART &amp; CINEMA
          </h1>
          <p className="max-w-[600px] text-[16px] leading-[1.5] text-[#7C7C84]">
            Character and film analysis contrasted with everyday social life, alongside motion and grain studies.
          </p>
        </div>
      </section>

      {/* Film & Social Analysis Essays */}
      <section className="w-full px-[28px] pt-[20px] pb-[90px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[24px]">
          {FILM_ESSAYS.map((essay) => (
            <article
              key={essay.number}
              className="flex flex-col gap-[20px] p-[24px] bg-[#0D0D10] border border-[#1D1D22] hover:border-[#6B7CFF]/60 transition-colors"
            >
              <div className="w-full h-[240px] border border-[#1D1D22] overflow-hidden">
                <GrainSketch
                  mode={essay.sketch}
                  voidColor="#050506"
                  inkColor="#E9E7E2"
                  accentColor="#6B7CFF"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              <div className="flex items-center justify-between font-mono-vf text-[11px] text-[#7C7C84]">
                <span className="text-[#6B7CFF]">{essay.number} · {essay.focus}</span>
                <span>{essay.language}</span>
              </div>
              <h2 className="font-wide-vf text-[24px] md:text-[28px] font-medium tracking-[-0.02em] text-[#E9E7E2]">
                {essay.title}
              </h2>
              <p className="text-[15px] leading-[1.55] text-[#7C7C84]">{essay.summary}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Preserved Visual & Motion Studies */}
      <section className="w-full px-[28px] pt-[40px] pb-[130px] border-t border-[#1D1D22]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[40px]">
          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-[10px]">
              <span className="font-mono-vf text-[12px] text-[#7C7C84]">(Visual Studies)</span>
              <h2 className="font-wide-vf text-[28px] md:text-[36px] font-medium tracking-[-0.03em] text-[#E9E7E2]">
                Motion &amp; grain sketches
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
            {experiments.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-[14px]">
                <div className="w-full h-[280px] border border-[#1D1D22] overflow-hidden">
                  <GrainSketch
                    mode={exp.sketch}
                    voidColor="#050506"
                    inkColor="#E9E7E2"
                    accentColor="#6B7CFF"
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
                <div className="flex items-center justify-between font-mono-vf text-[12px]">
                  <span className="text-[#E9E7E2]">{exp.number} · {exp.title}</span>
                  <span className="text-[#7C7C84]">{exp.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
