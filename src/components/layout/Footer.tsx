import { Link } from "react-router-dom";
import SinkMark from "../vf/SinkMark";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#050506] border-t border-[#1D1D22]">
      {/* Mark */}
      <div className="w-full px-[28px] pt-[28px] h-[220px] md:h-[300px]">
        <SinkMark
          text="RHEA SOLIS"
          voidColor="#050506"
          inkColor="#E9E7E2"
          accentColor="#6B7CFF"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Bottom */}
      <div className="w-full px-[28px] pt-[24px] pb-[28px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[16px] font-mono-vf text-[11px] text-[#7C7C84]">
        <span>© 2026 Rhea Solis — Lisbon</span>

        <div className="flex flex-wrap items-center gap-[22px]">
          <a
            href="mailto:hello@rheasolis.com"
            className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
          >
            hello@rheasolis.com
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
          >
            Instagram
          </a>
          <Link
            to="/about#resume"
            className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
          >
            Resume (PDF)
          </Link>
          <Link
            to="/legal"
            className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
          >
            Legal
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
