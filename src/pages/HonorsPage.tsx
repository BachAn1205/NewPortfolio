import { academicSnapshot, recognition } from "../data/cms";

export function HonorsPage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      {/* Page head */}
      <section className="w-full px-[28px] pt-[180px] pb-[60px]">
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

      {/* Scannable 1-screen table */}
      <section className="w-full px-[28px] pb-[150px]">
        <div className="max-w-[1440px] mx-auto vf-log flex flex-col w-full border-t border-[#1D1D22]">
          {recognition.map((rec) => (
            <div
              key={rec.id}
              className="vf-decode vf-inv flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-[12px] py-[22px] border-b border-[#1D1D22]"
            >
              <span className="w-[120px] font-mono-vf text-[12px] text-[#7C7C84]">
                {rec.year}
              </span>
              <span className="flex-1 font-wide-vf text-[20px] md:text-[24px] font-medium tracking-[-0.02em] text-[#E9E7E2]">
                {rec.title}
              </span>
              <span className="flex-1 font-mono-vf text-[12px] text-[#7C7C84]">
                {rec.label}
              </span>
              <span className="w-[60px] text-right font-mono-vf text-[12px] text-[#7C7C84]">
                0{rec.order}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
