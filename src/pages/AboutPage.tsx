import GrainReveal from "../components/vf/GrainReveal";
import YearOdometer from "../components/vf/YearOdometer";
import { VfButton } from "../components/ui/VfButton";

const FACTS = [
  { label: "Based", value: "Lisbon, Portugal" },
  { label: "Working", value: "Worldwide, remote" },
  { label: "Tools", value: "Framer · Canvas · GLSL" },
  { label: "Languages", value: "English · Portuguese" },
];

export function AboutPage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      {/* Page head */}
      <section className="w-full px-[28px] pt-[180px] pb-[80px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[22px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(About)</span>
          <h1 className="font-wide-vf text-[56px] sm:text-[84px] md:text-[112px] font-semibold tracking-[-0.04em] leading-[0.9] text-[#E9E7E2]">
            ABOUT
          </h1>
          <p className="max-w-[520px] text-[16px] leading-[1.5] text-[#7C7C84]">
            Rhea Solis builds motion-led interfaces from Lisbon.
          </p>
        </div>
      </section>

      {/* Portrait + Bio */}
      <section className="w-full px-[28px] pt-[40px] pb-[130px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[56px] items-start">
          {/* Portrait */}
          <div className="w-full h-[520px] md:h-[760px] bg-[#0D0D10] border border-[#1D1D22] overflow-hidden">
            <GrainReveal
              image={{ src: "https://framerusercontent.com/images/fA29ax8V8DRfIPBDNQS9hfjAhs.webp", alt: "Portrait of Rhea Solis in profile" }}
              mode="fill"
              trigger="hover"
              rest={30}
              grain={2}
              speed={1}
              tone="mono"
              offsetX={28}
              offsetY={0}
              radius={0}
              voidColor="#050506"
              inkColor="#E9E7E2"
              accentColor="#6B7CFF"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* Bio */}
          <div className="flex flex-col gap-[36px]">
            <span className="font-mono-vf text-[11px] uppercase tracking-[0.04em] text-[#6B7CFF]">
              Hover the portrait to develop it
            </span>

            <p className="text-[20px] md:text-[26px] leading-[1.45] text-[#E9E7E2] font-light">
              I’m Rhea, a creative developer in Lisbon. I build motion-led interfaces,
              launch films and real-time pieces for studios and brands, usually starting
              from a black frame.
            </p>

            {/* Facts */}
            <div className="flex flex-col w-full border-t border-[#1D1D22]">
              {FACTS.map((f) => (
                <div
                  key={f.label}
                  className="flex items-center justify-between py-[14px] border-b border-[#1D1D22] font-mono-vf text-[12px]"
                >
                  <span className="text-[#7C7C84]">{f.label}</span>
                  <span className="text-[#E9E7E2]">{f.value}</span>
                </div>
              ))}
            </div>

            <div>
              <VfButton label="Start a project" arrow="→" to="/contact" variant="primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Since */}
      <section className="w-full px-[28px] pt-[60px] pb-[130px]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[28px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(Since)</span>
          <YearOdometer
            startYear={2019}
            endYear={2026}
            year1={2019}
            event1="First commission"
            year2={2021}
            event2="Went independent"
            year3={2023}
            event3="Moved to Lisbon"
            year4={2025}
            event4="Concrete Sky ships"
            year5={2026}
            event5="Booking Nov 2026"
            year6={0}
            event6=""
            fill={100}
            inkColor="#E9E7E2"
            dimColor="#7C7C84"
            lineColor="#1D1D22"
            accentColor="#6B7CFF"
            style={{ width: "100%", height: "330px" }}
          />
        </div>
      </section>
    </div>
  );
}
