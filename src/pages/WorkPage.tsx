import { ProjectRow } from "../components/ui/ProjectRow";
import { projects } from "../data/cms";

export function WorkPage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      <section className="w-full px-[28px] pt-[180px] pb-[80px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[22px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(Work)</span>
          <h1 className="font-wide-vf text-[56px] sm:text-[84px] md:text-[112px] font-semibold tracking-[-0.04em] leading-[0.9] text-[#E9E7E2]">
            WORK
          </h1>
          <p className="max-w-[520px] text-[16px] leading-[1.5] text-[#7C7C84]">
            Two featured projects, 2026. Hover a row to develop it.
          </p>
        </div>
      </section>

      <section className="w-full px-[28px] pb-[160px]">
        <div className="max-w-[1440px] mx-auto border-t border-[#1D1D22]">
          {projects.map((p) => (
            <ProjectRow key={p.id} project={p} showClient={true} />
          ))}
        </div>
      </section>
    </div>
  );
}
