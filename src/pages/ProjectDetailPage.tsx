import { Link, useParams } from "react-router-dom";
import GrainReveal from "../components/vf/GrainReveal";
import { VfButton } from "../components/ui/VfButton";
import { projects } from "../data/cms";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      <section className="w-full px-[28px] pt-[150px] pb-[48px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[28px]">
          <Link
            to="/work"
            className="font-mono-vf text-[12px] text-[#7C7C84] hover:text-[#6B7CFF] transition-colors w-fit"
          >
            ← All work
          </Link>

          <div className="flex flex-wrap items-center gap-[28px] font-mono-vf text-[12px] text-[#7C7C84]">
            <span className="text-[#6B7CFF]">{project.number}</span>
            <span>{project.role}</span>
            <span>{project.client}</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-wide-vf text-[48px] sm:text-[72px] md:text-[96px] font-semibold tracking-[-0.04em] leading-[0.94] text-[#E9E7E2]">
            {project.title}
          </h1>

          <p className="max-w-[560px] text-[18px] leading-[1.5] text-[#7C7C84]">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="w-full px-[28px]">
        <div className="max-w-[1440px] mx-auto h-[420px] md:h-[760px] bg-[#0D0D10] border border-[#1D1D22] overflow-hidden">
          <GrainReveal
            image={{ src: project.cover, alt: project.title }}
            mode="fill"
            trigger="view"
            rest={40}
            grain={2}
            speed={1}
            tone="color"
            voidColor="#050506"
            inkColor="#E9E7E2"
            accentColor="#6B7CFF"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </section>

      <section className="w-full px-[28px] pt-[110px] pb-[40px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[48px] items-start">
          <div className="flex flex-col w-full border-t border-[#1D1D22]">
            {[
              { label: "Client", value: project.client },
              { label: "Role", value: project.role },
              { label: "Year", value: project.year },
              { label: "Disciplines", value: project.tags },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-[14px] border-b border-[#1D1D22] font-mono-vf text-[12px]"
              >
                <span className="text-[#7C7C84]">{row.label}</span>
                <span className="text-[#E9E7E2]">{row.value}</span>
              </div>
            ))}
          </div>

          <p className="text-[20px] md:text-[26px] leading-[1.45] text-[#E9E7E2] font-light">
            {project.body}
          </p>
        </div>
      </section>

      <section className="w-full px-[28px] py-[40px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          <div className="w-full h-[360px] md:h-[520px] bg-[#0D0D10] border border-[#1D1D22] overflow-hidden">
            <GrainReveal
              image={{ src: project.galleryA, alt: `${project.title} gallery A` }}
              mode="fill"
              trigger="hover"
              rest={45}
              grain={2}
              speed={1}
              tone="color"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <div className="w-full h-[360px] md:h-[520px] bg-[#0D0D10] border border-[#1D1D22] overflow-hidden">
            <GrainReveal
              image={{ src: project.galleryB, alt: `${project.title} gallery B` }}
              mode="fill"
              trigger="hover"
              rest={45}
              grain={2}
              speed={1}
              tone="color"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>
      </section>

      <section className="w-full px-[28px] pt-[96px] pb-[140px]">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-[24px] border-t border-[#1D1D22] pt-[48px]">
          <h2 className="font-wide-vf text-[28px] md:text-[40px] font-medium tracking-[-0.03em] text-[#E9E7E2] max-w-[720px]">
            Have a black frame of your own?
          </h2>
          <VfButton label="Start a project" arrow="→" to="/contact" variant="primary" />
        </div>
      </section>
    </div>
  );
}
