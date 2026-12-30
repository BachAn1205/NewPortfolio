import { Link } from "react-router-dom";

interface VfButtonProps {
  label: string;
  arrow?: string;
  to?: string;
  href?: string;
  variant?: "primary" | "ghost";
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

export function VfButton({
  label,
  arrow = "→",
  to,
  href,
  variant = "primary",
  onClick,
  className = "",
  fullWidth = false,
}: VfButtonProps) {
  const baseStyle =
    variant === "primary"
      ? "bg-[#E9E7E2] text-[#050506] hover:bg-[#6B7CFF] hover:text-[#050506]"
      : "bg-transparent text-[#E9E7E2] border border-[#1D1D22] hover:border-[#6B7CFF]";

  const content = (
    <span
      className={`vf-magnet inline-flex items-center justify-between gap-[14px] px-[18px] py-[15px] font-mono-vf text-[12px] tracking-[0.04em] uppercase transition-colors duration-200 cursor-pointer select-none ${baseStyle} ${
        fullWidth ? "w-full" : "w-auto"
      } ${className}`}
    >
      <span>{label}</span>
      <span className="transition-transform duration-300 group-hover:translate-x-0.5">{arrow}</span>
    </span>
  );

  if (to) {
    if (to.startsWith("/#")) {
      const hashId = to.slice(2);
      return (
        <a
          href={`#${hashId}`}
          onClick={(e) => {
            const el = document.getElementById(hashId);
            if (el) {
              e.preventDefault();
              el.scrollIntoView({ behavior: "smooth" });
            }
            onClick?.();
          }}
          className="group inline-block"
        >
          {content}
        </a>
      );
    }
    return (
      <Link to={to} onClick={onClick} className="group inline-block">
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        onClick={onClick}
        className="group inline-block"
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="group inline-block text-left">
      {content}
    </button>
  );
}
