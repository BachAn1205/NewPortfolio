import { useState } from "react";
import { Link } from "react-router-dom";
import type { ProjectItem } from "../../data/cms";
import GrainReveal from "../vf/GrainReveal";

interface ProjectRowProps {
  project: ProjectItem;
  showClient?: boolean;
}

export function ProjectRow({ project, showClient = false }: ProjectRowProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/work/${project.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="vf-row group relative flex flex-col md:flex-row md:items-center justify-between w-full min-h-[88px] md:h-[104px] py-4 md:py-0 gap-2 md:gap-0 text-left"
    >
      <div className="flex items-center flex-1 min-w-0">
        <div
          data-framer-name="Index"
          className="w-[52px] md:w-[80px] shrink-0 font-mono-vf text-[12px] text-[#7C7C84]"
        >
          <p>{project.number}</p>
        </div>

        <div
          data-framer-name="Title"
          className="flex-1 min-w-0 font-wide-vf text-[26px] sm:text-[34px] md:text-[42px] font-medium tracking-[-0.03em] text-[#E9E7E2] truncate"
        >
          {project.title}
        </div>
      </div>

      <div className="flex items-center justify-between md:justify-end gap-4 pl-[52px] md:pl-0">
        <div className="md:w-[220px] font-mono-vf text-[12px] text-[#7C7C84]">
          {project.role}
        </div>

        {showClient && (
          <div className="hidden lg:block w-[220px] font-mono-vf text-[12px] text-[#7C7C84]">
            {project.client}
          </div>
        )}

        <div className="md:w-[80px] font-mono-vf text-[12px] text-[#7C7C84]">
          {project.year}
        </div>

        <div
          data-framer-name="Arrow"
          className="w-[32px] md:w-[40px] flex justify-end font-mono-vf text-[16px] text-[#E9E7E2]"
        >
          →
        </div>
      </div>

      <div
        data-framer-name="Rule"
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#1D1D22]"
      />

      <div
        className={`hidden lg:block pointer-events-none absolute right-[120px] top-1/2 -translate-y-1/2 w-[320px] h-[210px] z-20 transition-all duration-300 ${
          hovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="w-full h-full border border-[#1D1D22] bg-[#050506] overflow-hidden">
          <GrainReveal
            image={{ src: project.cover, alt: project.title }}
            mode="fill"
            trigger="always"
            rest={hovered ? 100 : 15}
            grain={2}
            speed={1.2}
            tone="color"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>
    </Link>
  );
}
