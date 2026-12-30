import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import LiveClock from "../vf/LiveClock";

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Lab", to: "/lab" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050506]/82 backdrop-blur-md border-b border-[#1D1D22]/60">
      <div className="w-full px-[28px] pt-[22px] pb-[20px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[20px] items-start">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-[9px] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors w-fit"
          >
            <span className="w-[6px] h-[6px] bg-[#6B7CFF] inline-block shrink-0" />
            <span className="font-mono-vf text-[12px] tracking-[0.04em] uppercase">
              Rhea Solis ©26
            </span>
          </Link>

          {/* Role */}
          <div className="hidden md:flex flex-col gap-0 font-mono-vf text-[11px] leading-[1.45] text-[#7C7C84]">
            <span className="text-[#E9E7E2]">Creative developer</span>
            <span>Motion · Interface</span>
          </div>

          {/* Place & Live Clock */}
          <div className="hidden md:flex flex-col gap-[2px] font-mono-vf text-[11px] leading-[1.45]">
            <span className="text-[#7C7C84]">Lisbon 38.72°N</span>
            <LiveClock
              timeZone="Europe/Lisbon"
              seconds={true}
              suffix=""
              color="#E9E7E2"
              accent="#6B7CFF"
              size={11}
            />
          </div>

          {/* Desktop Links / Mobile Menu Toggle */}
          <div className="flex items-center justify-end">
            <nav className="hidden md:flex items-center gap-[22px]">
              {NAV_LINKS.map((item) => {
                const active = location.pathname === item.to || (item.to === "/work" && location.pathname.startsWith("/work/"));
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`font-mono-vf text-[12px] tracking-[0.04em] transition-colors ${
                      active ? "text-[#6B7CFF]" : "text-[#E9E7E2] hover:text-[#6B7CFF]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden font-mono-vf text-[12px] tracking-[0.04em] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors cursor-pointer"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? "Close ×" : "Menu ::"}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-[14px] pt-[56px] pb-[28px]">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="font-wide-vf text-[36px] font-medium tracking-[-0.03em] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <p className="font-mono-vf text-[11px] text-[#7C7C84] pt-[12px]">
                  Lisbon · Booking Nov 2026
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
