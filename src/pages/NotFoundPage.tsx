import GrainSketch from "../components/vf/GrainSketch";
import { VfButton } from "../components/ui/VfButton";

export function NotFoundPage() {
  return (
    <div className="w-full h-screen min-h-[640px] bg-[#050506] text-[#E9E7E2] px-[28px] py-[120px] flex flex-col gap-[28px]">
      <div className="w-full flex-1 min-h-0 border border-[#1D1D22] overflow-hidden">
        <GrainSketch
          mode="pulse"
          voidColor="#050506"
          inkColor="#E9E7E2"
          accentColor="#6B7CFF"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <span className="font-mono-vf text-[12px] text-[#7C7C84]">
        404 · Nothing developed here
      </span>
      <h1 className="font-wide-vf text-[42px] sm:text-[64px] font-semibold tracking-[-0.04em] leading-none text-[#E9E7E2]">
        Frame not found
      </h1>
      <div>
        <VfButton label="Back home" arrow="→" to="/" variant="primary" />
      </div>
    </div>
  );
}
