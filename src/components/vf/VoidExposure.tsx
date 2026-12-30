// @ts-nocheck
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "../../lib/framerShim"

// Voidfolio · VoidExposure
// The hero is undeveloped film. The pointer exposes the work hidden under the void in real grain;
// it sinks back as accent specks. Click / tap swaps the work. With no pointer, a slow probe drifts.
// Canvas 2D only (no WebGL). Reduced motion and the Framer canvas get one finished still.

type Slide = { image?: any; label?: string }

const { useEffect, useRef, useState } = React

function parseColor(c: string, fb: [number, number, number]): [number, number, number] {
    if (!c) return fb
    const s = String(c).trim()
    let m = s.match(/^#([0-9a-f]{6})/i)
    if (m) { const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
    m = s.match(/^#([0-9a-f]{3})$/i)
    if (m) return [0, 1, 2].map((i) => parseInt(m![1][i] + m![1][i], 16)) as any
    m = s.match(/rgba?\(([^)]+)\)/i)
    if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); if (p.length >= 3) return [p[0], p[1], p[2]] }
    return fb
}
function srcOf(img: any): string { if (!img) return ""; if (typeof img === "string") return img; return img.src || "" }
let fontLoaded = false
function loadMono() {
    if (fontLoaded || typeof document === "undefined") return
    fontLoaded = true
    const l = document.createElement("link"); l.rel = "stylesheet"
    l.href = "https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap"
    document.head.appendChild(l)
}

const FALLBACK: Slide[] = [
    { image: { src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg" }, label: "Add your work" },
]

interface VoidExposureProps {
    image1?: any; image2?: any; image3?: any; image4?: any; image5?: any; image6?: any
    label1?: string; label2?: string; label3?: string; label4?: string; label5?: string; label6?: string
    slides?: Slide[]; grain?: number; brush?: number; fade?: number; strength?: number; ambient?: number
    voidColor?: string; inkColor?: string; accentColor?: string; idleDrift?: boolean; idleAfter?: number
    clickToCycle?: boolean; showHud?: boolean; showLabel?: boolean; labelTitle?: string; labelHint?: string
    labelBottom?: number; labelLift?: number; labelRight?: number; labelSize?: number; monoFont?: string; style?: React.CSSProperties
}

/**
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 800
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function VoidExposure(props: VoidExposureProps) {
    const { image1, image2, image3, image4, image5, image6, label1 = "Night Portrait", label2 = "Night Drive", label3 = "Undertow", label4 = "Liquid Chrome", label5 = "Work 05", label6 = "Work 06",
        slides: slidesProp, grain = 2, brush = 17, fade = 0.8, strength = 100, ambient = 1, voidColor = "#050506", inkColor = "#E9E7E2",
        accentColor = "#6B7CFF", idleDrift = true, idleAfter = 2.5, clickToCycle = true, showHud = true, showLabel = true,
        labelTitle = "Under the void", labelHint = "Click to switch", labelBottom = 41, labelLift = 12.5, labelRight = 28, labelSize = 11, monoFont = "Fragment Mono", style } = props
    const fromSlots: Slide[] = [[image1, label1], [image2, label2], [image3, label3], [image4, label4], [image5, label5], [image6, label6]].filter(([im]) => srcOf(im)).map(([im, l]) => ({ image: im, label: l as string }))
    const slides = slidesProp && slidesProp.length ? slidesProp : fromSlots.length ? fromSlots : FALLBACK
    const isStatic = useIsStaticRenderer()
    const wrap = useRef<HTMLDivElement>(null)
    const cv = useRef<HTMLCanvasElement>(null)
    const hud = useRef<HTMLDivElement>(null)
    const ro = useRef<HTMLDivElement>(null)
    const [idx, setIdx] = useState(0)
    const [boxW, setBoxW] = useState(1200)
    const idxRef = useRef(0)
    const list: Slide[] = ((slides && slides.filter((x) => x && srcOf(x.image)).length ? slides : FALLBACK) as Slide[]).filter((s) => srcOf(s && s.image))
    const n = Math.max(1, list.length)
    const srcKey = list.map((s) => srcOf(s.image)).join("|")

    useEffect(() => { loadMono() }, [])

    useEffect(() => {
        const el = wrap.current, c = cv.current
        if (!el || !c) return
        const ctx = c.getContext("2d", { alpha: false }) as CanvasRenderingContext2D
        const reduce = isStatic || (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches)
        const VO = parseColor(voidColor, [5, 5, 6]), INK = parseColor(inkColor, [233, 231, 226]), AC = parseColor(accentColor, [107, 124, 255])
        const pack = (r: number, g: number, b: number) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0
        const VOID = pack(VO[0], VO[1], VO[2]), ACC = pack(AC[0], AC[1], AC[2])
        const LUT = new Uint32Array(256)
        for (let i = 0; i < 256; i++) { const t = i / 255; LUT[i] = pack(Math.round(VO[0] + (INK[0] - VO[0]) * t), Math.round(VO[1] + (INK[1] - VO[1]) * t), Math.round(VO[2] + (INK[2] - VO[2]) * t)) }
        let W = 0, H = 0, N = 0, cell = 2, EW = 0, EH = 0
        let img: ImageData | null = null, u32: Uint32Array | null = null
        let thr = new Float32Array(0), E = new Float32Array(0)
        let lums: (Float32Array | null)[] = []
        const sources = list.map((s) => srcOf(s.image))
        const images: (HTMLImageElement | null)[] = sources.map(() => null)
        let alive = true, raf = 0, cssW = 0, cssH = 0
        let px = -1, py = -1, lastMove = -1e9, lx = -1, ly = -1
        let seed = 0x9e3779b9
        const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296 }
        const decay = Math.pow(0.5, 1 / (60 * Math.max(0.15, fade || 0.8)))

        function lumFor(i: number) {
            const im = images[i]
            if (!im || !W) return null
            const o = document.createElement("canvas"); o.width = W; o.height = H
            const x = o.getContext("2d") as CanvasRenderingContext2D
            const s = Math.max(W / im.naturalWidth, H / im.naturalHeight), dw = im.naturalWidth * s, dh = im.naturalHeight * s
            x.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh)
            let d: Uint8ClampedArray
            try { d = x.getImageData(0, 0, W, H).data } catch (e) { return null }
            const L = new Float32Array(N)
            for (let k = 0; k < N; k++) {
                let l = (0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2]) / 255
                l = Math.min(1, Math.pow(l, 0.85) * 1.2)
                L[k] = l * l * (3 - 2 * l)
            }
            return L
        }
        function size() {
            const r = el!.getBoundingClientRect()
            const ow = el!.offsetWidth || r.width, oh = el!.offsetHeight || r.height
            if (ow < 2 || oh < 2) return false
            cssW = ow; cssH = oh; setBoxW(Math.round(ow))
            const base = Math.max(1, Math.round(grain || 2))
            cell = Math.max(base, Math.ceil(cssW / 900))
            W = Math.ceil(cssW / cell); H = Math.ceil(cssH / cell); N = W * H
            c!.width = W; c!.height = H
            img = ctx.createImageData(W, H); u32 = new Uint32Array(img.data.buffer)
            thr = new Float32Array(N); for (let k = 0; k < N; k++) thr[k] = rnd()
            EW = Math.ceil(W / 8); EH = Math.ceil(H / 8); E = new Float32Array(EW * EH)
            lums = images.map((_, i) => lumFor(i))
            return true
        }
        function stamp(x: number, y: number, amt: number) {
            const gx = x / cell / 8, gy = y / cell / 8
            const r = Math.max(1.5, ((brush || 17) / 100) * Math.min(EW, EH)), r2 = r * r
            const j0 = Math.max(0, Math.floor(gy - r)), j1 = Math.min(EH, Math.ceil(gy + r + 1))
            const i0 = Math.max(0, Math.floor(gx - r)), i1 = Math.min(EW, Math.ceil(gx + r + 1))
            for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
                const d2 = (i - gx) * (i - gx) + (j - gy) * (j - gy)
                if (d2 < r2) { const k = j * EW + i; E[k] = Math.min(1.2, E[k] + amt * Math.exp(-d2 / (r2 * 0.28))) }
            }
        }
        function render() {
            if (!u32 || !img) return
            const L = lums[idxRef.current % Math.max(1, lums.length)] || null
            const amb = Math.max(0, (ambient ?? 1) / 100)
            // block pass: 8x8 cells whose four exposure corners are ~0 are filled with void in one call
            for (let by = 0; by < EH; by++) {
                const y0 = by * 8, y1 = Math.min(H, y0 + 8), by1 = Math.min(EH - 1, by + 1)
                for (let bx = 0; bx < EW; bx++) {
                    const x0 = bx * 8, x1 = Math.min(W, x0 + 8), bx1 = Math.min(EW - 1, bx + 1)
                    const e00 = E[by * EW + bx], e10 = E[by * EW + bx1], e01 = E[by1 * EW + bx], e11 = E[by1 * EW + bx1]
                    if (!L || (e00 < 0.03 && e10 < 0.03 && e01 < 0.03 && e11 < 0.03)) { for (let j = y0; j < y1; j++) u32.fill(VOID, j * W + x0, j * W + x1); continue }
                    for (let j = y0; j < y1; j++) {
                        const fy = (j - y0) / 8, a0 = e00 + (e01 - e00) * fy, a1 = e10 + (e11 - e10) * fy
                        for (let i = x0; i < x1; i++) {
                            const e = a0 + (a1 - a0) * ((i - x0) / 8)
                            const k = j * W + i, nz = rnd()
                            if (e < 0.03) { u32[k] = nz < amb ? LUT[(18 + nz * 2400) | 0] : VOID; continue }
                            const cov = Math.min(1, e * 1.25)
                            if (thr[k] > cov * cov * 1.15) { u32[k] = nz < 0.035 && cov > 0.25 && cov < 0.6 ? ACC : nz < amb * 1.4 ? LUT[(20 + nz * 2000) | 0] : VOID; continue }
                            const l = L[k] * Math.min(1, 0.35 + cov)
                            const g = Math.max(0, Math.min(1, l + (nz - 0.5) * 0.3 * (0.35 + l)))
                            u32[k] = LUT[(g * 255) | 0]
                        }
                    }
                }
            }
            // ambient grain on the void: a sprinkle of dim specks, re-rolled every frame
            const specks = (N * amb) | 0
            for (let c = 0; c < specks; c++) { const k = (rnd() * N) | 0; if (u32[k] === VOID) u32[k] = LUT[(18 + rnd() * 24) | 0] }
            ctx.putImageData(img, 0, 0)
        }
        function hudAt(x: number, y: number) {
            if (!hud.current) return
            hud.current.style.transform = `translate3d(${x}px,${y}px,0)`
            if (ro.current) {
                const flip = x > cssW - 220
                ro.current.style.left = flip ? "auto" : "18px"; ro.current.style.right = flip ? "18px" : "auto"
                ro.current.style.top = y > cssH - 60 ? "-34px" : "10px"
                const e = E[Math.min(EH - 1, Math.max(0, (y / cell / 8) | 0)) * EW + Math.min(EW - 1, Math.max(0, (x / cell / 8) | 0))] || 0
                ro.current.textContent = `X ${String(Math.round(x)).padStart(4, "0")}  Y ${String(Math.round(y)).padStart(4, "0")}  EXP ${String(Math.min(99, Math.round(e * 100))).padStart(2, "0")}%`
            }
        }
        function still() {
            E.fill(0)
            for (let a = 0; a < 48; a++) stamp(cssW * (0.62 + 0.16 * Math.cos(a / 7.6)), cssH * (0.4 + 0.13 * Math.sin(a / 7.6)), 0.14)
            render(); hudAt(cssW * 0.62, cssH * 0.4)
        }
        function frame(now: number) {
            if (!alive) return
            raf = requestAnimationFrame(frame)
            const r = el!.getBoundingClientRect()
            if (r.bottom < 0 || r.top > (window.innerHeight || 2000)) return
            if (Math.abs(el!.offsetWidth - cssW) > 1 || Math.abs(el!.offsetHeight - cssH) > 1) { if (!size()) return }
            let x = px, y = py
            const idle = x < 0 || now - lastMove > (idleAfter ?? 2.5) * 1000
            if (idle) {
                if (!idleDrift) { x = -1 } else {
                    const t = now / 1000
                    x = cssW * (0.55 + 0.28 * Math.sin(t * 0.37) + 0.07 * Math.sin(t * 1.3))
                    y = cssH * (0.42 + 0.2 * Math.sin(t * 0.53 + 1.1))
                }
            }
            if (x >= 0) {
                if (lx < 0) { lx = x; ly = y }
                const dist = Math.hypot(x - lx, y - ly), steps = Math.max(1, Math.ceil(dist / (14 * cell / 2)))
                const amt = ((strength ?? 100) / 100) * (0.16 / Math.sqrt(steps) + 0.03)
                for (let s = 1; s <= steps; s++) stamp(lx + ((x - lx) * s) / steps, ly + ((y - ly) * s) / steps, amt)
                lx = x; ly = y
            } else { lx = -1 }
            for (let k = 0; k < E.length; k++) E[k] *= decay
            render()
            if (x >= 0) hudAt(x, y)
            if (hud.current) hud.current.style.opacity = x >= 0 ? "1" : "0"
        }
        function onMove(e: PointerEvent) {
            const r = el!.getBoundingClientRect()
            const x = e.clientX - r.left, y = e.clientY - r.top
            if (x < 0 || y < 0 || x > r.width || y > r.height) { px = -1; return }
            px = x; py = y; lastMove = performance.now()
        }
        function onDown(e: PointerEvent) {
            if (!clickToCycle || n < 2) return
            const t = e.target as HTMLElement
            if (t && t.closest && t.closest("a,button,input,textarea,select,[role=button]")) return
            const r = el!.getBoundingClientRect()
            if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return
            idxRef.current = (idxRef.current + 1) % n; setIdx(idxRef.current); E.fill(0)
        }
        // load images (CORS so the canvas can read pixels)
        let pending = sources.length
        const ready = () => {
            if (!W && !size()) { requestAnimationFrame(() => size() && (reduce ? still() : 0)) }
            if (reduce) still()
        }
        sources.forEach((src, i) => {
            const im = new Image(); im.crossOrigin = "anonymous"; im.decoding = "async"
            im.onload = () => { images[i] = im; if (W) lums[i] = lumFor(i); if (--pending <= 0 || i === idxRef.current) ready() }
            im.onerror = () => { if (--pending <= 0) ready() }
            im.src = src
        })
        size()
        if (reduce) { still() } else { raf = requestAnimationFrame(frame); window.addEventListener("pointermove", onMove, { passive: true }); window.addEventListener("pointerdown", onDown) }
        const obs = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { if (size() && reduce) still() }) : null
        if (obs) obs.observe(el)
        ;(window as any).__voidExposure = { still, size, stamp: (x: number, y: number, a: number) => { stamp(x, y, a); render() }, fps: 0 }
        return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onDown); if (obs) obs.disconnect() }
    }, [srcKey, grain, brush, fade, strength, ambient, voidColor, inkColor, accentColor, idleDrift, idleAfter, clickToCycle, isStatic])

    const cur = list[idx % n]
    const mono = `"${monoFont || "Fragment Mono"}", ui-monospace, monospace`
    const lab: React.CSSProperties = { fontFamily: mono, fontSize: labelSize || 11, lineHeight: 1.45, letterSpacing: "0.03em", textTransform: "uppercase", whiteSpace: "nowrap" }
    return (
        <div ref={wrap} style={{ ...style, position: "relative", width: "100%", height: "100%", overflow: "hidden", background: voidColor, pointerEvents: "none" }}>
            <canvas ref={cv} aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", imageRendering: "pixelated" as any }} />
            {showHud && (
                <div ref={hud} aria-hidden style={{ position: "absolute", left: 0, top: 0, opacity: isStatic ? 1 : 0, transition: "opacity .4s", color: "#fff", transform: "translate3d(-200px,-200px,0)" }}>
                    <div style={{ position: "absolute", left: -14, top: 0, width: 28, height: 1, background: "#fff", mixBlendMode: "difference" }} />
                    <div style={{ position: "absolute", left: 0, top: -14, width: 1, height: 28, background: "#fff", mixBlendMode: "difference" }} />
                    <div ref={ro} style={{ ...lab, position: "absolute", left: 18, top: 10, fontSize: (labelSize || 11) - 1, mixBlendMode: "normal", background: voidColor, color: inkColor, padding: "3px 6px" }}>X 0000  Y 0000  EXP 00%</div>
                </div>
            )}
            {showLabel && cur && (
                <div style={{ ...lab, position: "absolute", right: labelRight ?? 28, bottom: (labelBottom ?? 41) + (boxW * (labelLift ?? 0)) / 100, textAlign: "right", color: inkColor }}>
                    <div style={{ opacity: 0.55 }}>{labelTitle}</div>
                    <div>{String((idx % n) + 1).padStart(2, "0")} — {cur.label || "Untitled"}</div>
                    {n > 1 && clickToCycle && <div style={{ opacity: 0.55 }}>{labelHint} · {String((idx % n) + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}</div>}
                </div>
            )}
        </div>
    )
}

addPropertyControls(VoidExposure, {
    image1: { type: ControlType.ResponsiveImage, title: "Work 1" },
    label1: { type: ControlType.String, title: "Work 1 label", defaultValue: "Night Portrait" },
    image2: { type: ControlType.ResponsiveImage, title: "Work 2" },
    label2: { type: ControlType.String, title: "Work 2 label", defaultValue: "Night Drive" },
    image3: { type: ControlType.ResponsiveImage, title: "Work 3" },
    label3: { type: ControlType.String, title: "Work 3 label", defaultValue: "Undertow" },
    image4: { type: ControlType.ResponsiveImage, title: "Work 4" },
    label4: { type: ControlType.String, title: "Work 4 label", defaultValue: "Liquid Chrome" },
    image5: { type: ControlType.ResponsiveImage, title: "Work 5" },
    label5: { type: ControlType.String, title: "Work 5 label", defaultValue: "Work 05" },
    image6: { type: ControlType.ResponsiveImage, title: "Work 6" },
    label6: { type: ControlType.String, title: "Work 6 label", defaultValue: "Work 06" },
    grain: { type: ControlType.Number, title: "Grain size", min: 1, max: 6, step: 1, unit: "px", defaultValue: 2 },
    brush: { type: ControlType.Number, title: "Brush size", min: 6, max: 40, step: 1, unit: "%", defaultValue: 17 },
    fade: { type: ControlType.Number, title: "Fade time", min: 0.2, max: 4, step: 0.1, unit: "s", defaultValue: 0.8 },
    strength: { type: ControlType.Number, title: "Exposure", min: 20, max: 200, step: 5, unit: "%", defaultValue: 100 },
    ambient: { type: ControlType.Number, title: "Void grain", min: 0, max: 5, step: 0.1, unit: "%", defaultValue: 1 },
    voidColor: { type: ControlType.Color, title: "Void", defaultValue: "#050506" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#E9E7E2" },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: "#6B7CFF" },
    idleDrift: { type: ControlType.Boolean, title: "Idle drift", defaultValue: true },
    idleAfter: { type: ControlType.Number, title: "Drift after", min: 0.5, max: 10, step: 0.5, unit: "s", defaultValue: 2.5, hidden: (p) => !p.idleDrift },
    clickToCycle: { type: ControlType.Boolean, title: "Click to switch", defaultValue: true },
    showHud: { type: ControlType.Boolean, title: "Crosshair", defaultValue: true },
    showLabel: { type: ControlType.Boolean, title: "Work label", defaultValue: true },
    labelTitle: { type: ControlType.String, title: "Label title", defaultValue: "Under the void", hidden: (p) => !p.showLabel },
    labelHint: { type: ControlType.String, title: "Label hint", defaultValue: "Click to switch", hidden: (p) => !p.showLabel },
    labelBottom: { type: ControlType.Number, title: "Label bottom", min: 0, max: 600, step: 1, unit: "px", defaultValue: 41, hidden: (p) => !p.showLabel },
    labelLift: { type: ControlType.Number, title: "Label lift", description: "Extra lift as % of width, so the label clears an auto-fit wordmark.", min: 0, max: 40, step: 0.1, unit: "%", defaultValue: 12.5, hidden: (p) => !p.showLabel },
    labelRight: { type: ControlType.Number, title: "Label right", min: 0, max: 200, step: 1, unit: "px", defaultValue: 28, hidden: (p) => !p.showLabel },
    labelSize: { type: ControlType.Number, title: "Label size", min: 8, max: 18, step: 0.5, unit: "px", defaultValue: 11 },
    monoFont: { type: ControlType.String, title: "Mono font", defaultValue: "Fragment Mono" },
})
