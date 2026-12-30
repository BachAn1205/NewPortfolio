import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "../../lib/framerShim"
import { parseColor, useViewport, reducedMotion, makeRng, VOID, BONE, ION } from "./VfCore.tsx"

// Voidfolio · GrainSketch: small live grain experiments for the Lab (Canvas 2D).
// Modes: orbit, flow, scan, dither, rain, pulse. Hover the tile (or its card) to speed it up.

const MODES = ["orbit", "flow", "scan", "dither", "rain", "pulse"]
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)

interface GrainSketchProps {
    mode?: string; modeText?: string; speed?: number; density?: number; grain?: number
    voidColor?: string; inkColor?: string; accentColor?: string; style?: React.CSSProperties
}

/**
 * @framerIntrinsicWidth 400
 * @framerIntrinsicHeight 300
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function GrainSketch(props: GrainSketchProps) {
    const { mode = "orbit", modeText = "", speed = 1, density = 1, grain = 2, voidColor = VOID, inkColor = BONE, accentColor = ION, style } = props
    const isStatic = useIsStaticRenderer()
    const root = React.useRef<HTMLDivElement>(null)
    const cv = React.useRef<HTMLCanvasElement>(null)
    const vis = React.useRef(true)
    useViewport(root, (s) => { vis.current = s.visible })
    const m = MODES.includes(String(modeText).trim().toLowerCase()) ? String(modeText).trim().toLowerCase() : mode

    React.useEffect(() => {
        const el = root.current, c = cv.current
        if (!el || !c) return
        const ctx = c.getContext("2d", { alpha: false }) as CanvasRenderingContext2D
        const VO = parseColor(voidColor, [5, 5, 6]), IN = parseColor(inkColor, [233, 231, 226]), AC = parseColor(accentColor, [107, 124, 255])
        const pack = (r: number, g: number, b: number) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0
        const LUT = new Uint32Array(256); for (let i = 0; i < 256; i++) { const t = i / 255; LUT[i] = pack(VO[0] + (IN[0] - VO[0]) * t, VO[1] + (IN[1] - VO[1]) * t, VO[2] + (IN[2] - VO[2]) * t) }
        const ACC = pack(AC[0], AC[1], AC[2])
        const rnd = makeRng(0x1234567 + MODES.indexOf(m) * 977)
        let W = 0, H = 0, N = 0, I = new Float32Array(0), A = new Uint8Array(0), img: ImageData | null = null, u32: Uint32Array | null = null
        let parts: Float32Array = new Float32Array(0), np = 0, t = 0, boost = 1, hover = false, raf = 0, alive = true, last = performance.now()
        let host: HTMLElement = el
        { const own = el.getBoundingClientRect(); let p = el.parentElement, k = 0; while (p && k < 5) { const r = p.getBoundingClientRect(); if (r.height > own.height + 8 || r.width > own.width + 8) { host = p; break } p = p.parentElement; k++ } }
        function build() {
            const w = el!.offsetWidth, h = el!.offsetHeight; if (w < 4 || h < 4) return false
            const g = Math.max(1, Math.round(grain)); W = Math.ceil(w / g); H = Math.ceil(h / g); N = W * H
            c!.width = W; c!.height = H; img = ctx.createImageData(W, H); u32 = new Uint32Array(img.data.buffer)
            I = new Float32Array(N); A = new Uint8Array(N)
            np = Math.round((m === "rain" ? 70 : m === "flow" ? 520 : 360) * density * (N / 30000))
            parts = new Float32Array(np * 4)
            for (let i = 0; i < np; i++) { parts[i * 4] = rnd() * W; parts[i * 4 + 1] = rnd() * H; parts[i * 4 + 2] = rnd(); parts[i * 4 + 3] = rnd() }
            return true
        }
        function plot(x: number, y: number, v: number, acc = false) {
            const xi = x | 0, yi = y | 0; if (xi < 0 || yi < 0 || xi >= W || yi >= H) return
            const k = yi * W + xi; if (v > I[k]) I[k] = v; if (acc) A[k] = 1
        }
        function step(dt: number) {
            t += dt
            const cx = W / 2, cy = H / 2, R = Math.min(W, H)
            if (m === "orbit" || m === "flow" || m === "rain") { for (let k = 0; k < N; k++) { I[k] *= m === "rain" ? 0.86 : 0.9; if (I[k] < 0.02) A[k] = 0 } }
            else { I.fill(0); A.fill(0) }
            if (m === "orbit") {
                for (let i = 0; i < np; i++) {
                    const r = (0.08 + parts[i * 4 + 2] * 0.42) * R, a = parts[i * 4 + 3] * 6.283 + t * (0.25 + (1 - parts[i * 4 + 2]) * 0.9)
                    plot(cx + Math.cos(a) * r * 1.35, cy + Math.sin(a) * r * 0.62, 0.35 + parts[i * 4 + 2] * 0.6, parts[i * 4 + 2] < 0.08)
                }
                for (let k = 0; k < 40; k++) { const a = rnd() * 6.283, r = rnd() * R * 0.05; plot(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1, true) }
            } else if (m === "flow") {
                for (let i = 0; i < np; i++) {
                    let x = parts[i * 4], y = parts[i * 4 + 1]
                    const ang = Math.sin(x * 0.045 + t * 0.6) * Math.cos(y * 0.05 - t * 0.4) * 3.2
                    x += Math.cos(ang) * 0.9; y += Math.sin(ang) * 0.9
                    if (x < 0 || y < 0 || x >= W || y >= H || rnd() < 0.004) { x = rnd() * W; y = rnd() * H }
                    parts[i * 4] = x; parts[i * 4 + 1] = y
                    plot(x, y, 0.5 + parts[i * 4 + 2] * 0.5, parts[i * 4 + 3] < 0.03)
                }
            } else if (m === "rain") {
                for (let i = 0; i < np; i++) {
                    let y = parts[i * 4 + 1] + (0.6 + parts[i * 4 + 2] * 1.8) * 1.2
                    if (y > H) { y = -rnd() * H * 0.3; parts[i * 4] = rnd() * W }
                    parts[i * 4 + 1] = y
                    plot(parts[i * 4], y, 1, parts[i * 4 + 3] < 0.12)
                }
            } else if (m === "scan") {
                const line = ((t * 0.18) % 1.15) * H
                for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                    const k = y * W + x
                    const hgt = 0.5 + 0.5 * Math.sin(x * 0.06 + Math.sin(y * 0.05) * 2) * Math.cos(y * 0.07 - x * 0.02)
                    const d = line - y
                    if (d >= 0 && d < H * 0.6) { const fade = 1 - d / (H * 0.6); I[k] = hgt * fade * (rnd() < 0.85 ? 1 : 0.2) }
                    if (Math.abs(d) < 1.2) { I[k] = 1; A[k] = 1 }
                }
            } else if (m === "dither") {
                for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                    const f = 0.5 + 0.5 * Math.sin(x * 0.07 + t * 1.1) * Math.cos(y * 0.06 - t * 0.7) * Math.sin((x + y) * 0.02 + t * 0.3)
                    const b = BAYER[(y & 3) * 4 + (x & 3)]
                    const k = y * W + x; I[k] = f > b ? 0.55 + f * 0.45 : 0; if (f > 0.93 && f > b) A[k] = 1
                }
            } else if (m === "pulse") {
                const rings = 6, per = 1.6
                for (let r = 0; r < rings; r++) {
                    const age = ((t / per + r / rings) % 1), rad = age * R * 0.75, lw = 1.2
                    const steps = Math.max(24, rad * 6)
                    for (let s = 0; s < steps; s++) { if (rnd() < age * 0.85) continue; const a = (s / steps) * 6.283; const rr = rad + (rnd() - 0.5) * lw * 2; plot(cx + Math.cos(a) * rr * 1.25, cy + Math.sin(a) * rr, 1 - age * 0.7, age < 0.12) }
                }
            }
        }
        function draw() {
            if (!u32 || !img) return
            for (let k = 0; k < N; k++) {
                const v = I[k], nz = rnd()
                if (v <= 0.02) { u32[k] = nz < 0.008 ? LUT[(14 + nz * 3000) | 0] : LUT[0]; continue }
                if (A[k]) { u32[k] = ACC; continue }
                const g = Math.max(0, Math.min(1, v * boost + (nz - 0.5) * 0.25))
                u32[k] = LUT[(g * 255) | 0]
            }
            ctx.putImageData(img, 0, 0)
        }
        const enter = () => { hover = true }, leave = () => { hover = false }
        host.addEventListener("pointerenter", enter); host.addEventListener("pointerleave", leave)
        build()
        const still = isStatic || reducedMotion()
        if (still) { for (let i = 0; i < 90; i++) step(1 / 30); draw() }
        else {
            const tick = (now: number) => {
                if (!alive) return
                raf = requestAnimationFrame(tick)
                const dt = Math.min(0.05, (now - last) / 1000); last = now
                if (!vis.current) return
                const goal = hover ? 2.6 : 1; boost += ((hover ? 1.25 : 1) - boost) * 0.08
                step(dt * (speed || 1) * goal); draw()
            }
            for (let i = 0; i < 40; i++) step(1 / 30)
            raf = requestAnimationFrame(tick)
        }
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { if (build() && still) { for (let i = 0; i < 90; i++) step(1 / 30); draw() } }) : null
        if (ro) ro.observe(el)
        return () => { alive = false; cancelAnimationFrame(raf); if (ro) ro.disconnect(); host.removeEventListener("pointerenter", enter); host.removeEventListener("pointerleave", leave) }
    }, [m, speed, density, grain, voidColor, inkColor, accentColor, isStatic])

    return (
        <div ref={root} aria-hidden style={{ ...style, position: "relative", width: "100%", height: "100%", overflow: "hidden", background: voidColor }}>
            <canvas ref={cv} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", imageRendering: "pixelated" as any }} />
        </div>
    )
}

addPropertyControls(GrainSketch, {
    mode: { type: ControlType.Enum, title: "Sketch", options: MODES, optionTitles: ["Orbit", "Flow field", "Scanline", "Dither wave", "Grain rain", "Pulse"], defaultValue: "orbit" },
    modeText: { type: ControlType.String, title: "Sketch (CMS)", description: "Optional: orbit, flow, scan, dither, rain or pulse. Overrides Sketch; bind a CMS text field here.", defaultValue: "" },
    speed: { type: ControlType.Number, title: "Speed", min: 0.1, max: 4, step: 0.1, defaultValue: 1 },
    density: { type: ControlType.Number, title: "Density", min: 0.2, max: 3, step: 0.1, defaultValue: 1 },
    grain: { type: ControlType.Number, title: "Grain size", min: 1, max: 6, step: 1, unit: "px", defaultValue: 2 },
    voidColor: { type: ControlType.Color, title: "Void", defaultValue: VOID },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: BONE },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: ION },
})
