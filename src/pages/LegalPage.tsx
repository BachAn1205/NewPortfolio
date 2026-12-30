const SECTIONS = [
  {
    no: "01",
    step: "Who runs this site",
    detail:
      "Rhea Solis, independent creative developer, Lisbon, Portugal. Contact hello@rheasolis.com.",
  },
  {
    no: "02",
    step: "What is collected",
    detail:
      "Only what you send through the contact form: your name, email, budget range and brief. It is used to reply and nothing else.",
  },
  {
    no: "03",
    step: "Analytics and cookies",
    detail:
      "Privacy-friendly, cookie-free page analytics. No advertising trackers.",
  },
  {
    no: "04",
    step: "Images and work",
    detail:
      "Project images are used with permission or under their licences. Please ask before reusing anything.",
  },
];

export function LegalPage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      <section className="w-full px-[28px] pt-[170px] pb-[56px]">
        <div className="max-w-[1100px] mx-auto flex flex-col gap-[20px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(Legal)</span>
          <h1 className="font-wide-vf text-[42px] sm:text-[64px] font-semibold tracking-[-0.04em] leading-[0.95] text-[#E9E7E2]">
            Imprint and privacy
          </h1>
          <p className="max-w-[620px] text-[15px] text-[#7C7C84]">
            Last updated October 2026.
          </p>
        </div>
      </section>

      <section className="w-full px-[28px] pt-[24px] pb-[130px]">
        <div className="max-w-[1100px] mx-auto border-t border-[#1D1D22]">
          {SECTIONS.map((s) => (
            <div
              key={s.no}
              className="grid grid-cols-1 md:grid-cols-[80px_280px_1fr] gap-[24px] py-[28px] border-b border-[#1D1D22]"
            >
              <span className="font-mono-vf text-[12px] text-[#6B7CFF]">{s.no}</span>
              <h2 className="font-wide-vf text-[18px] font-medium text-[#E9E7E2]">
                {s.step}
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#7C7C84]">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
