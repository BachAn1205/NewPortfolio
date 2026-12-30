import { academicSnapshot } from "../data/cms";

export function HonorsPage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      {/* Page head */}
      <section className="w-full px-[28px] pt-[180px] pb-[150px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[22px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">
            (Honors &amp; Extracurriculars)
          </span>
          <h1 className="font-wide-vf text-[48px] sm:text-[84px] md:text-[104px] font-semibold tracking-[-0.04em] leading-[0.9] text-[#E9E7E2]">
            HONORS
          </h1>
          <div className="inline-flex items-center gap-[10px] w-fit px-[12px] py-[8px] bg-[#0D0D10] border border-[#1D1D22] font-mono-vf text-[12px] text-[#E9E7E2]">
            <span className="w-[6px] h-[6px] bg-[#6B7CFF] inline-block" />
            <span>Academic Snapshot: {academicSnapshot}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
