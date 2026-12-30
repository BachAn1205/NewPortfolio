import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "../../lib/framerShim"
import { parseColor, useViewport, reducedMotion, makeRng, loadFonts, WIDE, VOID, BONE, ION } from "./VfCore.tsx"

// Voidfolio · SinkMark: the footer wordmark sinking into film grain. The lower part of each letter
// dissolves into the void along a slow wave; the pointer develops the letters back where it passes.

interface SinkMarkProps { text?: string; sink?: number; grain?: number; voidColor?: string; inkColor?: string; accentColor?: string; style?: React.CSSProperties }

/**
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 260
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function SinkMark(props: SinkMarkProps) {
    const { text = "RHEA SOLIS", sink = 55, grain = 2, voidColor = VOID, inkColor = BONE, accentColor = ION, style } = props
    const isStatic = useIsStaticRenderer()
    const root = React.useRef<HTMLDivElement>(null)
    const cv = React.useRef<HTMLCanvasElement>(null)
    const vis = React.useRef(true)
    useViewport(root, (s) => { vis.current = s.visible })
    React.useEffect(() => {
        const el = root.current, c = cv.current
        if (!el || !c) return
        loadFonts()
        const ctx = c.getContext("2d", { alpha: false }) as CanvasRenderingContext2D
        const VO = parseColor(voidColor, [5, 5, 6]), IN = parseColor(inkColor, [233, 231, 226]), AC = parseColor(accentColor, [107, 124, 255])
        const pack = (r: number, g: number, b: number) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0
        const VOIDP = pack(VO[0], VO[1], VO[2]), ACC = pack(AC[0], AC[1], AC[2])
        const LUT = new Uint32Array(256); for (let i = 0; i < 256; i++) { const t = i / 255; LUT[i] = pack(VO[0] + (IN[0] - VO[0]) * t, VO[1] + (IN[1] - VO[1]) * t, VO[2] + (IN[2] - VO[2]) * t) }
        const rnd = makeRng(0xabcdef)
        let W = 0, H = 0, N = 0, mask = new Uint8Array(0), thr = new Float32Array(0), lift = new Float32Array(0), img: ImageData | null = null, u32: Uint32Array | null = null
        let raf = 0, alive = true, px = -1, py = -1, LW = 0, LH = 0, top = 0, bot = 0
        function build() {
            const w = el!.offsetWidth, h = el!.offsetHeight; if (w < 4 || h < 4) return false
            const g = Math.max(1, Math.round(grain)); W = Math.ceil(w / g); H = Math.ceil(h / g); N = W * H
            c!.width = W; c!.height = H; img = ctx.createImageData(W, H); u32 = new Uint32Array(img.data.buffer)
            const o = document.createElement("canvas"); o.width = W; o.height = H
            const x = o.getContext("2d") as CanvasRenderingContext2D
            x.fillStyle = "#fff"; x.textBaseline = "alphabetic"
            const setFont = (px: number) => { x.font = `800 ${px}px ${WIDE}`; try { (x as any).fontStretch = "expanded" } catch (e) {} }
            setFont(100); const mw = x.measureText(text).width || 1
            const size = Math.min((W * 0.985 * 100) / mw, H * 1.25)
            setFont(size)
            const m = x.measureText(text)
            const asc = m.actualBoundingBoxAscent || size * 0.72
            const base = Math.round((H + asc) / 2 + H * 0.02)
            x.fillText(text, Math.round((W - m.width) / 2), base)
            const d = x.getImageData(0, 0, W, H).data
            mask = new Uint8Array(N); thr = new Float32Array(N); lift = new Float32Array(Math.ceil(W / 6) * Math.ceil(H / 6))
            LW = Math.ceil(W / 6); LH = Math.ceil(H / 6)
            for (let k = 0; k < N; k++) { mask[k] = d[k * 4 + 3] > 110 ? 1 : 0; thr[k] = rnd() }
            top = Math.max(0, base - asc); bot = base
            return true
        }
        function draw(t: number) {
            if (!u32 || !img) return
            const span = Math.max(1, bot - top), sinkFrac = Math.max(0, Math.min(1, (sink || 0) / 100))
            for (let y = 0; y < H; y++) {
                for (let xx = 0; xx < W; xx++) {
                    const k = y * W + xx, nz = rnd()
                    if (!mask[k]) { u32[k] = nz < 0.006 ? LUT[(16 + nz * 3000) | 0] : VOIDP; continue }
                    const yy = (y - top) / span // 0 top of caps .. 1 baseline
                    const wave = Math.sin(xx * 0.018 + t * 0.6) * 0.06 + Math.sin(xx * 0.05 - t * 0.9) * 0.025
                    const line = 1 - sinkFrac + wave
                    const lv = lift[Math.min(LH - 1, (y / 6) | 0) * LW + Math.min(LW - 1, (xx / 6) | 0)]
                    let vis = 1 - Math.max(0, (yy - line)) * 3.2 + lv
                    if (thr[k] > vis) { u32[k] = vis > 0.12 && nz < 0.05 ? ACC : nz < 0.02 ? LUT[30] : VOIDP; continue }
                    const g = Math.max(0, Math.min(1, 0.86 + (nz - 0.5) * 0.25))
                    u32[k] = LUT[(g * 255) | 0]
                }
            }
            ctx.putImageData(img, 0, 0)
        }
        function onMove(e: PointerEvent) { const r = el!.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; if (x < 0 || y < 0 || x > r.width || y > r.height) { px = -1; return } px = (x / r.width) * W; py = (y / r.height) * H }
        const still = isStatic || reducedMotion()
        const start = () => {
            build()
            if (still) { draw(0); return }
            const t0 = performance.now()
            const tick = (now: number) => {
                if (!alive) return
                raf = requestAnimationFrame(tick)
                if (!vis.current) return
                for (let k = 0; k < lift.length; k++) lift[k] *= 0.95
                if (px >= 0) { const gx = px / 6, gy = py / 6, R = Math.max(3, LH * 0.6); for (let j = Math.max(0, (gy - R) | 0); j < Math.min(LH, gy + R + 1); j++) for (let i = Math.max(0, (gx - R) | 0); i < Math.min(LW, gx + R + 1); i++) { const d2 = (i - gx) ** 2 + (j - gy) ** 2; if (d2 < R * R) lift[j * LW + i] = Math.min(1.6, lift[j * LW + i] + 0.22 * Math.exp(-d2 / (R * R * 0.3))) } }
                draw((now - t0) / 1000)
            }
            raf = requestAnimationFrame(tick)
        }
        const fonts = (document as any).fonts
        if (fonts && fonts.load) fonts.load(`800 100px ${WIDE}`).then(start, start); else start()
        window.addEventListener("pointermove", onMove, { passive: true })
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { if (build() && still) draw(0) }) : null
        if (ro) ro.observe(el)
        return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); if (ro) ro.disconnect() }
    }, [text, sink, grain, voidColor, inkColor, accentColor, isStatic])
    return (
        <div ref={root} role="img" aria-label={text} style={{ ...style, position: "relative", width: "100%", height: "100%", overflow: "hidden", background: voidColor }}>
            <canvas ref={cv} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", imageRendering: "pixelated" as any }} />
        </div>
    )
}

addPropertyControls(SinkMark, {
    text: { type: ControlType.String, title: "Text", defaultValue: "RHEA SOLIS" },
    sink: { type: ControlType.Number, title: "Sink depth", min: 0, max: 100, step: 1, unit: "%", defaultValue: 55 },
    grain: { type: ControlType.Number, title: "Grain size", min: 1, max: 6, step: 1, unit: "px", defaultValue: 2 },
    voidColor: { type: ControlType.Color, title: "Void", defaultValue: VOID },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: BONE },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: ION },
})
