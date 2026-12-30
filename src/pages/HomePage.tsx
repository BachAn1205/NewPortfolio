import { Link } from "react-router-dom";
import VoidExposure from "../components/vf/VoidExposure";
import FilmStrip from "../components/vf/FilmStrip";
import GridFloor from "../components/vf/GridFloor";
import YearOdometer from "../components/vf/YearOdometer";
import GrainSketch from "../components/vf/GrainSketch";
import LiveClock from "../components/vf/LiveClock";
import Availability from "../components/vf/Availability";
import { VfButton } from "../components/ui/VfButton";
import { ProjectRow } from "../components/ui/ProjectRow";
import { projects, experiments, recognition, academicSnapshot } from "../data/cms";

const VOID_SLIDES = [
  {
    image: "https://framerusercontent.com/images/y8S8aCGTSrcbBdEnw9zMRnIUl8.webp",
    label: "Night Drive",
  },
  {
    image: "https://framerusercontent.com/images/INIwIiN78qxUdBiMJR2ZurhkqSM.webp",
    label: "Undertow",
  },
  {
    image: "https://framerusercontent.com/images/IlIxe8vKDIQiFXeVz536CoxnNA.webp",
    label: "Liquid Chrome",
  },
  {
    image: "https://framerusercontent.com/images/u9TUm0fgBwJqEXdnhv4bIp1TwjY.webp",
    label: "Night Portrait",
  },
];

const FILM_SLIDES = [
  { image: "https://framerusercontent.com/images/y8S8aCGTSrcbBdEnw9zMRnIUl8.webp", label: "Night Drive" },
  { image: "https://framerusercontent.com/images/INIwIiN78qxUdBiMJR2ZurhkqSM.webp", label: "Undertow" },
  { image: "https://framerusercontent.com/images/mXIAhAiFTGBgD7XP7L9aFm2k.webp", label: "Afterimage" },
  { image: "https://framerusercontent.com/images/3VZgjuQVS8hoNLvZ8XYTEqoGkIg.webp", label: "Long Hall" },
  { image: "https://framerusercontent.com/images/psINh1Uw29lmMqhylnZe3CvgGo4.webp", label: "Concrete Sky" },
  { image: "https://framerusercontent.com/images/XWhKQtLOblppfZ3XwlcI35Y3rAQ.webp", label: "First Light" },
  { image: "https://framerusercontent.com/images/qZrqfLPouf4dSfyX7jDvkBO8Q.webp", label: "Lunar Index" },
  { image: "https://framerusercontent.com/images/kxObPPSZ3Vi5kXP2Jb1wPMciQc.webp", label: "Dune" },
];

export function HomePage() {
  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2]">
      {/* 01 HERO */}
      <section className="w-full h-screen min-h-[680px] flex flex-col gap-[24px] md:gap-[30px] px-[28px] pt-[78px] pb-[18px] bg-[#050506]">
        {/* VoidExposure canvas */}
        <div className="w-full flex-1 min-h-0 relative overflow-hidden">
          <VoidExposure
            slides={VOID_SLIDES}
            grain={2}
            brush={17}
            fade={0.8}
            strength={100}
            ambient={1}
            voidColor="#050506"
            inkColor="#E9E7E2"
            accentColor="#6B7CFF"
            idleDrift={true}
            idleAfter={2.5}
            clickToCycle={true}
            showHud={true}
            showLabel={true}
            labelTitle="Under the void"
            labelHint="Click to switch"
            labelBottom={41}
            labelLift={12.5}
            labelRight={28}
            labelSize={11}
            monoFont="Fragment Mono"
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        {/* Intro */}
        <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-[20px] md:gap-[32px]">
          <div className="flex flex-col gap-[6px]">
            <p className="font-mono-vf text-[12px] text-[#6B7CFF]">
              First-Year Computer Science Applicant · Web Development · Film &amp; Social Analysis
            </p>
            <p className="max-w-[440px] text-[15px] leading-[1.45] text-[#E9E7E2]">
              I build quiet interfaces that move like light.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-[12px]">
            <VfButton label="View Projects" arrow="↓" to="/#work" variant="primary" />
            <VfButton label="Read Film Essays" arrow="→" to="/cinema" variant="ghost" />
            <VfButton label="Download CV (PDF)" arrow="→" to="/about#resume" variant="ghost" />
            <div className="flex items-center gap-[14px] pl-2 font-mono-vf text-[11px] text-[#7C7C84]">
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-[#6B7CFF] transition-colors">GitHub</a>
              <a href="mailto:hello@rheasolis.com" className="hover:text-[#6B7CFF] transition-colors">Email</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-[#6B7CFF] transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        {/* Wordmark */}
        <h1 className="w-full font-wide-vf font-semibold uppercase tracking-[-0.04em] leading-[0.88] text-[11.5vw] text-[#E9E7E2] select-none">
          RHEA SOLIS
        </h1>
      </section>

      {/* 02 INDEX SHEET */}
      <section className="w-full px-[28px] pt-[140px] pb-[110px] bg-[#050506]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[56px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(02) Index</span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-[24px] gap-y-[56px]">
            {/* Column Index */}
            <div className="vf-decode flex flex-col gap-[6px]">
              <div data-framer-name="Rule" className="w-full h-[1px] bg-[#1D1D22]" />
              <div className="flex items-center gap-[10px] pt-[14px] pb-[10px]">
                <span className="w-[7px] h-[7px] bg-[#6B7CFF] inline-block" />
                <span className="font-mono-vf text-[11px] uppercase tracking-[0.06em] text-[#7C7C84]">
                  Index
                </span>
              </div>
              <p className="font-mono-vf text-[13px] text-[#E9E7E2]">Rhea Solis</p>
              <p className="font-mono-vf text-[13px] text-[#E9E7E2]">Creative developer</p>
              <p className="font-mono-vf text-[13px] text-[#7C7C84]">Lisbon, Portugal</p>
            </div>

            {/* Column Now */}
            <div className="vf-decode flex flex-col gap-[6px]">
              <div data-framer-name="Rule" className="w-full h-[1px] bg-[#1D1D22]" />
              <div className="flex items-center gap-[10px] pt-[14px] pb-[10px]">
                <span className="w-[7px] h-[7px] bg-[#6B7CFF] inline-block" />
                <span className="font-mono-vf text-[11px] uppercase tracking-[0.06em] text-[#7C7C84]">
                  Now
                </span>
              </div>
              <p className="font-mono-vf text-[13px] text-[#E9E7E2]">Independent</p>
              <span className="inline-block w-fit mt-1 px-[8px] py-[5px] bg-[#6B7CFF]/15 border border-[#6B7CFF]/40 font-mono-vf text-[11px] text-[#6B7CFF]">
                Booking Nov 2026
              </span>
            </div>

            {/* Column Stack */}
            <div className="vf-decode flex flex-col gap-[6px]">
              <div data-framer-name="Rule" className="w-full h-[1px] bg-[#1D1D22]" />
              <div className="flex items-center gap-[10px] pt-[14px] pb-[10px]">
                <span className="w-[7px] h-[7px] bg-[#6B7CFF] inline-block" />
                <span className="font-mono-vf text-[11px] uppercase tracking-[0.06em] text-[#7C7C84]">
                  Stack
                </span>
              </div>
              <p className="font-mono-vf text-[13px] text-[#E9E7E2]">Framer</p>
              <p className="font-mono-vf text-[13px] text-[#E9E7E2]">Canvas · GLSL</p>
              <p className="font-mono-vf text-[13px] text-[#7C7C84]">Motion systems</p>
            </div>

            {/* Column Record */}
            <div className="vf-decode flex flex-col gap-[6px]">
              <div data-framer-name="Rule" className="w-full h-[1px] bg-[#1D1D22]" />
              <div className="flex items-center gap-[10px] pt-[14px] pb-[10px]">
                <span className="w-[7px] h-[7px] bg-[#6B7CFF] inline-block" />
                <span className="font-mono-vf text-[11px] uppercase tracking-[0.06em] text-[#7C7C84]">
                  Record
                </span>
              </div>
              <p className="font-mono-vf text-[13px] text-[#E9E7E2]">{academicSnapshot}</p>
              <p className="font-mono-vf text-[13px] text-[#E9E7E2]">48 launches · 12 years</p>
              <p className="font-mono-vf text-[13px] text-[#7C7C84]">9 countries</p>
            </div>

            {/* Column Connect */}
            <div className="vf-decode flex flex-col gap-[6px]">
              <div data-framer-name="Rule" className="w-full h-[1px] bg-[#1D1D22]" />
              <div className="flex items-center gap-[10px] pt-[14px] pb-[10px]">
                <span className="w-[7px] h-[7px] bg-[#6B7CFF] inline-block" />
                <span className="font-mono-vf text-[11px] uppercase tracking-[0.06em] text-[#7C7C84]">
                  Connect
                </span>
              </div>
              <a
                href="mailto:hello@rheasolis.com"
                className="font-mono-vf text-[13px] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors w-fit"
              >
                Email
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="font-mono-vf text-[13px] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors w-fit"
              >
                Instagram
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="font-mono-vf text-[13px] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors w-fit"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 03 STATEMENT */}
      <section className="w-full px-[28px] py-[150px] bg-[#050506]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[28px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(03) Practice</span>
          <h2 className="vf-develop font-wide-vf text-[36px] sm:text-[56px] lg:text-[76px] font-medium leading-[1.02] tracking-[-0.03em] text-[#E9E7E2] max-w-[1600px]">
            Every project starts as a black frame. I work until it develops.
          </h2>
        </div>
      </section>

      {/* 04 WORK INDEX */}
      <section id="work" className="w-full px-[28px] pt-[120px] pb-[110px] bg-[#050506]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[56px]">
          <div className="flex items-end justify-between w-full">
            <div className="flex flex-col gap-[14px]">
              <span className="font-mono-vf text-[12px] text-[#7C7C84]">(04)</span>
              <h2 className="font-wide-vf text-[32px] md:text-[48px] font-medium tracking-[-0.03em] text-[#E9E7E2]">
                Selected work
              </h2>
            </div>
            <span className="font-mono-vf text-[12px] text-[#7C7C84]">2022 — 2026</span>
          </div>

          <div className="flex flex-col w-full border-t border-[#1D1D22]">
            {projects.map((p) => (
              <ProjectRow key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 05 CONTACT SHEET (FILM STRIP) */}
      <section className="w-full pt-[120px] pb-[130px] flex flex-col gap-[48px] bg-[#050506]">
        <div className="px-[28px] w-full">
          <div className="max-w-[1600px] mx-auto flex items-end justify-between">
            <div className="flex flex-col gap-[14px]">
              <span className="font-mono-vf text-[12px] text-[#7C7C84]">(05)</span>
              <h2 className="font-wide-vf text-[32px] md:text-[48px] font-medium tracking-[-0.03em] text-[#E9E7E2]">
                Contact sheet
              </h2>
            </div>
            <span className="font-mono-vf text-[12px] text-[#7C7C84]">Hover a frame</span>
          </div>
        </div>

        <FilmStrip
          image1={{ src: FILM_SLIDES[0].image, alt: FILM_SLIDES[0].label }}
          label1={FILM_SLIDES[0].label}
          image2={{ src: FILM_SLIDES[1].image, alt: FILM_SLIDES[1].label }}
          label2={FILM_SLIDES[1].label}
          image3={{ src: FILM_SLIDES[2].image, alt: FILM_SLIDES[2].label }}
          label3={FILM_SLIDES[2].label}
          image4={{ src: FILM_SLIDES[3].image, alt: FILM_SLIDES[3].label }}
          label4={FILM_SLIDES[3].label}
          image5={{ src: FILM_SLIDES[4].image, alt: FILM_SLIDES[4].label }}
          label5={FILM_SLIDES[4].label}
          image6={{ src: FILM_SLIDES[5].image, alt: FILM_SLIDES[5].label }}
          label6={FILM_SLIDES[5].label}
          image7={{ src: FILM_SLIDES[6].image, alt: FILM_SLIDES[6].label }}
          label7={FILM_SLIDES[6].label}
          image8={{ src: FILM_SLIDES[7].image, alt: FILM_SLIDES[7].label }}
          label8={FILM_SLIDES[7].label}
          startFrame={24}
          edgeText="RS 400 VOID"
          frameWidth={360}
          speed={18}
          scrollTravel={420}
          resting={46}
          filmColor="#0A0A0C"
          holeColor="#1F1F25"
          codeColor="#8E8670"
          inkColor="#E9E7E2"
          accentColor="#6B7CFF"
          style={{ width: "100%", height: "344px" }}
        />
      </section>

      {/* 06 PRACTICE (GRID FLOOR) */}
      <section className="w-full pt-[130px] flex flex-col gap-[8px] bg-[#050506]">
        <div className="px-[28px] w-full">
          <div className="max-w-[1600px] mx-auto flex flex-col gap-[14px]">
            <span className="font-mono-vf text-[12px] text-[#7C7C84]">(06)</span>
            <h2 className="font-wide-vf text-[32px] md:text-[48px] font-medium tracking-[-0.03em] text-[#E9E7E2]">
              Four ways in
            </h2>
          </div>
        </div>

        <GridFloor
          title1="Motion"
          note1="Systems that move with intent"
          title2="Interface"
          note2="Quiet, fast, tactile screens"
          title3="Real-time"
          note3="Canvas and shaders, 60 fps"
          title4="Direction"
          note4="From black frame to launch"
          flow={14}
          cell={64}
          voidColor="#050506"
          plateColor="#0D0D10"
          lineColor="#26262D"
          inkColor="#E9E7E2"
          dimColor="#7C7C84"
          accentColor="#6B7CFF"
          style={{ width: "100%", height: "620px" }}
        />
      </section>

      {/* 07 SINCE (YEAR ODOMETER) */}
      <section className="w-full px-[28px] py-[130px] bg-[#050506]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[28px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(07) Since</span>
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

      {/* 08 LAB */}
      <section className="w-full px-[28px] py-[130px] bg-[#050506]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[56px]">
          <div className="flex items-end justify-between w-full">
            <div className="flex flex-col gap-[14px]">
              <span className="font-mono-vf text-[12px] text-[#7C7C84]">(08)</span>
              <h2 className="font-wide-vf text-[32px] md:text-[48px] font-medium tracking-[-0.03em] text-[#E9E7E2]">
                Lab
              </h2>
            </div>
            <Link
              to="/lab"
              className="font-mono-vf text-[12px] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
            >
              All experiments →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[20px] gap-y-[40px]">
            {experiments.map((exp) => (
              <Link
                key={exp.id}
                to="/lab"
                className="group flex flex-col gap-[14px]"
              >
                <div className="w-full h-[300px] border border-[#1D1D22] group-hover:border-[#6B7CFF]/60 transition-colors overflow-hidden">
                  <GrainSketch
                    mode={exp.sketch}
                    voidColor="#050506"
                    inkColor="#E9E7E2"
                    accentColor="#6B7CFF"
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
                <div className="flex items-center justify-between font-mono-vf text-[12px]">
                  <div className="flex items-center gap-[14px]">
                    <span className="text-[#7C7C84]">{exp.number}</span>
                    <span className="text-[#E9E7E2] group-hover:text-[#6B7CFF] transition-colors">
                      {exp.title}
                    </span>
                  </div>
                  <span className="text-[#7C7C84]">{exp.year}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 09 RECORD */}
      <section className="w-full px-[28px] py-[130px] bg-[#050506]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[56px]">
          <div className="flex items-end justify-between w-full">
            <div className="flex flex-col gap-[14px]">
              <span className="font-mono-vf text-[12px] text-[#7C7C84]">(09)</span>
              <h2 className="font-wide-vf text-[32px] md:text-[48px] font-medium tracking-[-0.03em] text-[#E9E7E2]">
                Honors &amp; Record
              </h2>
              <span className="font-mono-vf text-[12px] text-[#6B7CFF]">{academicSnapshot}</span>
            </div>
            <Link
              to="/honors"
              className="font-mono-vf text-[12px] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
            >
              All honors →
            </Link>
          </div>

          <div className="vf-log flex flex-col w-full border-t border-[#1D1D22]">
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
        </div>
      </section>

      {/* 10 NOW · LISBON */}
      <section className="w-full px-[28px] py-[130px] bg-[#050506]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[56px] items-start">
          {/* Clock side */}
          <div className="flex flex-col gap-[24px]">
            <span className="font-mono-vf text-[12px] text-[#7C7C84]">(10) Now · Lisbon</span>
            <LiveClock
              timeZone="Europe/Lisbon"
              seconds={true}
              suffix="WET"
              color="#E9E7E2"
              accent="#6B7CFF"
              size={56}
            />
          </div>

          {/* Status side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[24px]">
            <div className="flex flex-col gap-[10px] pt-[14px] border-t border-[#1D1D22]">
              <span className="font-mono-vf text-[11px] uppercase text-[#7C7C84]">Building</span>
              <p className="text-[14px] text-[#E9E7E2]">A launch film for a lighting studio</p>
            </div>
            <div className="flex flex-col gap-[10px] pt-[14px] border-t border-[#1D1D22]">
              <span className="font-mono-vf text-[11px] uppercase text-[#7C7C84]">Reading</span>
              <p className="text-[14px] text-[#E9E7E2]">Notes on long exposure</p>
            </div>
            <div className="flex flex-col gap-[10px] pt-[14px] border-t border-[#1D1D22]">
              <span className="font-mono-vf text-[11px] uppercase text-[#7C7C84]">Listening</span>
              <p className="text-[14px] text-[#E9E7E2]">Field recordings, Atlantic coast</p>
            </div>
            <div className="pt-[14px]">
              <Availability
                booked={1}
                bookedLabel="Booked"
                openLabel="Open"
                inkColor="#E9E7E2"
                dimColor="#7C7C84"
                lineColor="#1D1D22"
                accentColor="#6B7CFF"
                style={{ width: "100%", height: "96px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11 CONTACT */}
      <section className="w-full px-[28px] pt-[130px] pb-[110px] bg-[#050506]">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-[32px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(11) Contact</span>
          <a
            href="mailto:hello@rheasolis.com"
            className="vf-develop-hover font-wide-vf text-[8vw] sm:text-[64px] lg:text-[88px] font-medium tracking-[-0.04em] leading-none text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors w-fit"
          >
            hello@rheasolis.com
          </a>
          <div className="flex flex-wrap items-center gap-[24px]">
            <VfButton label="Start a project" arrow="→" to="/contact" variant="primary" />
            <span className="font-mono-vf text-[12px] text-[#7C7C84]">
              Replies within two days
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
