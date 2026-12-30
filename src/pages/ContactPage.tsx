import React, { useState } from "react";
import LiveClock from "../components/vf/LiveClock";
import Availability from "../components/vf/Availability";

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    budget: "$15k – $30k",
    brief: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
    }, 650);
  };

  return (
    <div className="w-full bg-[#050506] text-[#E9E7E2] min-h-screen">
      <section className="w-full px-[28px] pt-[180px] pb-[80px]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-[22px]">
          <span className="font-mono-vf text-[12px] text-[#7C7C84]">(Contact)</span>
          <h1 className="font-wide-vf text-[56px] sm:text-[84px] md:text-[112px] font-semibold tracking-[-0.04em] leading-[0.9] text-[#E9E7E2]">
            CONTACT
          </h1>
          <p className="max-w-[520px] text-[16px] leading-[1.5] text-[#7C7C84]">
            Booking projects from November 2026.
          </p>
        </div>
      </section>

      <section className="w-full px-[28px] pt-[40px] pb-[130px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-start">
          <form onSubmit={handleSubmit} className="flex flex-col gap-[22px] w-full">
            <div className="flex flex-col gap-[10px]">
              <label className="font-mono-vf text-[12px] text-[#7C7C84]">Name</label>
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-[54px] px-[16px] bg-[#0D0D10] border border-[#1D1D22] focus:border-[#6B7CFF] outline-none text-[14px] text-[#E9E7E2] placeholder:text-[#7C7C84]/60 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-[10px]">
              <label className="font-mono-vf text-[12px] text-[#7C7C84]">Email</label>
              <input
                type="email"
                required
                placeholder="you@studio.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-[54px] px-[16px] bg-[#0D0D10] border border-[#1D1D22] focus:border-[#6B7CFF] outline-none text-[14px] text-[#E9E7E2] placeholder:text-[#7C7C84]/60 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-[10px]">
              <label className="font-mono-vf text-[12px] text-[#7C7C84]">Budget</label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full h-[54px] px-[16px] bg-[#0D0D10] border border-[#1D1D22] focus:border-[#6B7CFF] outline-none text-[14px] text-[#E9E7E2] transition-colors"
              >
                <option value="Under $15k">Under $15k</option>
                <option value="$15k – $30k">$15k – $30k</option>
                <option value="$30k – $60k">$30k – $60k</option>
                <option value="$60k+">$60k+</option>
              </select>
            </div>

            <div className="flex flex-col gap-[10px]">
              <label className="font-mono-vf text-[12px] text-[#7C7C84]">The brief</label>
              <textarea
                required
                placeholder="Tell me about the project, timeline and links..."
                value={form.brief}
                onChange={(e) => setForm({ ...form, brief: e.target.value })}
                className="w-full h-[170px] p-[16px] bg-[#0D0D10] border border-[#1D1D22] focus:border-[#6B7CFF] outline-none text-[14px] text-[#E9E7E2] placeholder:text-[#7C7C84]/60 resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="vf-magnet w-full h-[54px] px-[20px] bg-[#E9E7E2] hover:bg-[#6B7CFF] text-[#050506] font-mono-vf text-[12px] uppercase tracking-[0.04em] flex items-center justify-between transition-colors cursor-pointer disabled:opacity-60"
            >
              <span>
                {status === "idle" && "Send brief"}
                {status === "sending" && "Sending..."}
                {status === "sent" && "Brief received — thank you"}
              </span>
              <span>{status === "sent" ? "✓" : "→"}</span>
            </button>
          </form>

          <div className="flex flex-col gap-[40px]">
            <div className="flex flex-col gap-[14px]">
              <span className="font-mono-vf text-[12px] text-[#7C7C84]">Or write directly</span>
              <a
                href="mailto:hello@rheasolis.com"
                className="vf-develop-hover font-wide-vf text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors w-fit"
              >
                hello@rheasolis.com
              </a>
            </div>

            <div className="flex flex-col gap-[14px] pt-[20px] border-t border-[#1D1D22]">
              <span className="font-mono-vf text-[12px] text-[#7C7C84]">Local time in Lisbon</span>
              <LiveClock
                timeZone="Europe/Lisbon"
                seconds={true}
                suffix="WET"
                color="#E9E7E2"
                accent="#6B7CFF"
                size={36}
              />
            </div>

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

            <div className="flex items-center gap-[22px] font-mono-vf text-[12px]">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
              >
                Instagram ↗
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://read.cv/"
                target="_blank"
                rel="noreferrer"
                className="text-[#E9E7E2] hover:text-[#6B7CFF] transition-colors"
              >
                Read.cv ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
