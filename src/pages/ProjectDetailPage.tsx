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
      {/* Project head */}
      <section className="w-full px-[28px] pt-[150px] pb-[48px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[28px]">
          <Link
            to="/work"
            className="font-mono-vf text-[12px] text-[#7C7C84] hover:text-[#6B7CFF] transition-colors w-fit"
          >
            ← All projects
          </Link>

          <div className="flex flex-wrap items-center gap-[28px] font-mono-vf text-[12px] text-[#7C7C84]">
            <span className="text-[#6B7CFF]">{project.number}</span>
            <span>{project.role}</span>
            <span>{project.client}</span>
            <span>{project.year}</span>
            {project.status && (
              <span className="px-[8px] py-[3px] border border-[#6B7CFF]/40 bg-[#6B7CFF]/10 text-[#6B7CFF]">
                {project.status}
              </span>
            )}
          </div>

          <h1 className="font-wide-vf text-[48px] sm:text-[72px] md:text-[96px] font-semibold tracking-[-0.04em] leading-[0.94] text-[#E9E7E2]">
            {project.title}
          </h1>

          <p className="max-w-[600px] text-[18px] leading-[1.5] text-[#7C7C84]">
            {project.summary}
          </p>

          {(project.liveDemoUrl || project.sourceCodeUrl) && (
            <div className="flex flex-wrap items-center gap-[14px] pt-1">
              {project.liveDemoUrl && (
                <VfButton label="Live Demo" arrow="↗" href={project.liveDemoUrl} variant="primary" />
              )}
              {project.sourceCodeUrl && (
                <VfButton label="Source Code" arrow="↗" href={project.sourceCodeUrl} variant="ghost" />
              )}
            </div>
          )}
        </div>
      </section>

      {/* Cover */}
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

      {/* Story */}
      <section className="w-full px-[28px] pt-[110px] pb-[40px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[48px] items-start">
          <div className="flex flex-col w-full border-t border-[#1D1D22]">
            {[
              { label: "Client / Scope", value: project.client },
              { label: "Role", value: project.role },
              { label: "Timeline", value: project.year },
              { label: "Tech Stack", value: project.tags },
              ...(project.status ? [{ label: "Status", value: project.status }] : []),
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

      {/* Structured Case Study (when available) */}
      {project.caseStudy && project.caseStudy.length > 0 && (
        <section className="w-full px-[28px] py-[40px]">
          <div className="max-w-[1600px] mx-auto border-t border-[#1D1D22]">
            {project.caseStudy.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 md:grid-cols-[80px_280px_1fr] gap-[24px] py-[28px] border-b border-[#1D1D22]"
              >
                <span className="font-mono-vf text-[12px] text-[#6B7CFF]">{item.number}</span>
                <h2 className="font-wide-vf text-[18px] font-medium text-[#E9E7E2]">
                  {item.title}
                </h2>
                <div className="flex flex-col gap-[16px]">
                  <p className="text-[15px] leading-[1.6] text-[#7C7C84]">{item.content}</p>
                  {item.flowSteps && item.flowSteps.length > 0 && (
                    <div className="flex flex-wrap items-center gap-[12px] pt-1">
                      {item.flowSteps.map((step, i) => (
                        <div key={step} className="flex items-center gap-[12px]">
                          <span className="px-[12px] py-[8px] bg-[#0D0D10] border border-[#1D1D22] font-mono-vf text-[12px] text-[#E9E7E2]">
                            {step}
                          </span>
                          {i < item.flowSteps!.length - 1 && (
                            <span className="font-mono-vf text-[14px] text-[#6B7CFF]">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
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

      {/* Next CTA */}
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
