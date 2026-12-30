// @ts-nocheck
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer, RenderTarget } from "../../lib/framerShim"

// Voidfolio · GrainReveal
// An image that develops out of film grain. "Follow cursor": a floating frame that tracks the pointer
// across its parent (Index rows). "Fill": develops inside its own box on hover / in view.
// Canvas 2D, no WebGL. Reduced motion and the Framer canvas show the developed image.

const { useEffect, useRef } = React

function parseColor(c: string, fb: [number, number, number]): [number, number, number] {
    if (!c) return fb
    const s = String(c).trim()
    let m = s.match(/^#([0-9a-f]{6})/i)
    if (m) { const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
    m = s.match(/rgba?\(([^)]+)\)/i)
    if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); if (p.length >= 3) return [p[0], p[1], p[2]] }
    return fb
}

interface GrainRevealProps {
    image?: { src?: string; alt?: string }
    mode?: "follow" | "fill"
    trigger?: "hover" | "view" | "always"
    rest?: number
    grain?: number
    speed?: number
    tone?: "mono" | "color"
    offsetX?: number
    offsetY?: number
    voidColor?: string
    inkColor?: string
    accentColor?: string
    radius?: number
    style?: React.CSSProperties
}

/**
 * @framerIntrinsicWidth 320
 * @framerIntrinsicHeight 210
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function GrainReveal(props: GrainRevealProps) {
    const {
        image = { src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg", alt: "" },
        mode = "follow", trigger = "hover", rest = 0, grain = 2, speed = 1, tone = "mono", offsetX = 28, offsetY = 0,
        voidColor = "#050506", inkColor = "#E9E7E2", accentColor = "#6B7CFF", radius = 0, style,
    } = props
    const staticR = useIsStaticRenderer()
    let rt = ""
    try { rt = RenderTarget.current() } catch (e) { rt = "" }
    const isStatic = staticR || rt === RenderTarget.canvas || rt === RenderTarget.export || rt === RenderTarget.thumbnail
    const root = useRef<HTMLDivElement>(null)
    const cv = useRef<HTMLCanvasElement>(null)
    const src = (image && image.src) || ""

    useEffect(() => {
        const el = root.current, c = cv.current
        if (!el || !c || typeof window === "undefined") return
        const ctx = c.getContext("2d", { alpha: true }) as CanvasRenderingContext2D
        const reduce = isStatic || (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches)
        const VO = parseColor(voidColor, [5, 5, 6]), INK = parseColor(inkColor, [233, 231, 226]), AC = parseColor(accentColor, [107, 124, 255])
        const pack = (r: number, g: number, b: number, a = 255) => ((a << 24) | (b << 16) | (g << 8) | r) >>> 0
        const ACC = pack(AC[0], AC[1], AC[2])
        let W = 0, H = 0, N = 0, cell = 2, cw = 0, ch = 0
        let id: ImageData | null = null, u32: Uint32Array | null = null
        let thr = new Float32Array(0), rad = new Float32Array(0)
        let R: Uint8ClampedArray | null = null, L: Float32Array | null = null, tainted = false
        let im: HTMLImageElement | null = null
        let d = reduce ? 1 : 0, target = trigger === "always" ? 1 : 0
        let hover = false, raf = 0, alive = true, poll = 0
        let tx = 0, ty = 0, gx = 0, gy = 0, haveCursor = false
        let seed = 0x2545f491
        const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296 }

        // hover target: the first ancestor larger than this component (the row / card that holds it)
        let host: HTMLElement = el
        if (mode === "follow" || trigger === "hover") {
            const own = el.getBoundingClientRect()
            let p = el.parentElement, hops = 0
            while (p && hops < 6) { const r = p.getBoundingClientRect(); if (r.width > own.width + 2 || r.height > own.height + 2) { host = p; break } p = p.parentElement; hops++ }
            if (mode === "fill" && host !== el) { const r = host.getBoundingClientRect(); if (r.width > own.width * 3 || r.height > own.height * 3) host = el }
        }
        function build() {
            const r = el!.getBoundingClientRect()
            const bw = el!.offsetWidth || r.width, bh = el!.offsetHeight || r.height
            if (bw < 2 || bh < 2) return false
            cw = bw; ch = bh; cell = Math.max(1, Math.round(grain))
            W = Math.ceil(cw / cell); H = Math.ceil(ch / cell); N = W * H
            c!.width = W; c!.height = H
            id = ctx.createImageData(W, H); u32 = new Uint32Array(id.data.buffer)
            thr = new Float32Array(N); rad = new Float32Array(N)
            for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; thr[k] = rnd(); const dx = i / W - 0.5, dy = j / H - 0.5; rad[k] = Math.sqrt(dx * dx + dy * dy) * 1.41 }
            sample(); return true
        }
        function sample() {
            if (!im || !W) return
            const o = document.createElement("canvas"); o.width = W; o.height = H
            const x = o.getContext("2d") as CanvasRenderingContext2D
            const s = Math.max(W / im.naturalWidth, H / im.naturalHeight), dw = im.naturalWidth * s, dh = im.naturalHeight * s
            x.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh)
            try { R = x.getImageData(0, 0, W, H).data; tainted = false } catch (e) { R = null; tainted = true; return }
            L = new Float32Array(N)
            for (let k = 0; k < N; k++) { let l = (0.2126 * R[k * 4] + 0.7152 * R[k * 4 + 1] + 0.0722 * R[k * 4 + 2]) / 255; l = Math.min(1, Math.pow(l, 0.85) * 1.15); L[k] = l * l * (3 - 2 * l) }
        }
        function render() {
            if (!u32 || !id) return
            if (tainted || !L) { ctx.clearRect(0, 0, W, H); if (im) { ctx.globalAlpha = d; ctx.drawImage(im, 0, 0, W, H); ctx.globalAlpha = 1 } return }
            const base = Math.max(d, rest / 100)
            const moving = Math.abs((trigger === "always" ? 1 : target) - d) > 0.01 && d > rest / 100
            for (let k = 0; k < N; k++) {
                const nz = rnd()
                const covDev = d * 1.35 - rad[k] * 0.45, covRest = (rest / 100) * 1.5
                const cov = Math.max(covDev, covRest)
                if (thr[k] > cov) { u32[k] = moving && covDev > 0.0 && nz < 0.07 ? ACC : 0; continue }
                const toneK = covDev >= covRest ? Math.min(1, 0.4 + d) : 0.62
                const l = L[k] * toneK, g = Math.max(0, Math.min(1, l + (nz - 0.5) * 0.26 * (0.3 + l)))
                if (tone === "color" && R) {
                    const t = Math.min(1, base * 1.2)
                    const r0 = VO[0] + (INK[0] - VO[0]) * g, g0 = VO[1] + (INK[1] - VO[1]) * g, b0 = VO[2] + (INK[2] - VO[2]) * g
                    u32[k] = pack((r0 + (R[k * 4] - r0) * t) | 0, (g0 + (R[k * 4 + 1] - g0) * t) | 0, (b0 + (R[k * 4 + 2] - b0) * t) | 0)
                } else u32[k] = pack((VO[0] + (INK[0] - VO[0]) * g) | 0, (VO[1] + (INK[1] - VO[1]) * g) | 0, (VO[2] + (INK[2] - VO[2]) * g) | 0)
            }
            ctx.putImageData(id, 0, 0)
        }
        function place() {
            if (mode !== "follow") return
            el!.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0)`
        }
        function frame() {
            if (!alive) return
            const goal = trigger === "always" ? 1 : target
            const k = 0.06 * (speed || 1)
            d += (goal - d) * (goal > d ? k * 1.4 : k)
            if (Math.abs(goal - d) < 0.002) d = goal
            if (mode === "follow" && haveCursor) { tx += (gx - tx) * 0.16; ty += (gy - ty) * 0.16; place() }
            el!.style.opacity = d <= 0.001 && rest <= 0 ? "0" : "1"
            if (d > 0.001 || rest > 0) render()
            raf = (d === goal && (mode !== "follow" || !hover) && trigger !== "always") ? 0 : requestAnimationFrame(frame)
            if (trigger === "always" && !raf) raf = requestAnimationFrame(frame)
        }
        const kick = () => { if (!raf && alive) raf = requestAnimationFrame(frame) }
        function onMove(e: PointerEvent) {
            if (mode !== "follow") return
            const hr = host.getBoundingClientRect(), own = el!.getBoundingClientRect()
            const restL = own.left - tx, restT = own.top - ty
            gx = e.clientX - restL + offsetX; gy = e.clientY - restT - ch / 2 + offsetY
            gx = Math.min(Math.max(gx, hr.left - restL - cw * 0.3), hr.right - restL - cw * 0.7)
            if (!haveCursor) { tx = gx; ty = gy; haveCursor = true; place() }
            kick()
        }
        const enter = (e: PointerEvent) => { hover = true; if (trigger === "hover") target = 1; onMove(e); kick() }
        const leave = () => { hover = false; if (trigger === "hover") target = 0; kick() }
        if (src) {
            im = new Image(); im.crossOrigin = "anonymous"; im.decoding = "async"
            im.onload = () => {
                sample()
                if (reduce) { if (mode === "follow") { el.style.opacity = "0"; return } d = 1; render(); el.style.opacity = "1"; return }
                render(); kick()
            }
            im.src = src
        }
        build()
        if (reduce && mode === "follow") { el.style.opacity = "0" }
        else if (reduce) { d = 1; el.style.opacity = "1"; render() }
        else {
            if (trigger === "hover" || mode === "follow") { host.addEventListener("pointerenter", enter as any); host.addEventListener("pointerleave", leave); host.addEventListener("pointermove", onMove as any, { passive: true }) }
            if (trigger === "view") {
                const check = () => { const r = el!.getBoundingClientRect(), vh = window.innerHeight || 800; const vis = r.top < vh * 0.82 && r.bottom > vh * 0.12; if ((vis ? 1 : 0) !== target) { target = vis ? 1 : 0; kick() } }
                window.addEventListener("scroll", check, { passive: true }); poll = window.setInterval(check, 220); check()
            }
            kick()
        }
        const obs = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { build(); render() }) : null
        if (obs) obs.observe(el)
        return () => {
            alive = false; cancelAnimationFrame(raf); clearInterval(poll); if (obs) obs.disconnect()
            host.removeEventListener("pointerenter", enter as any); host.removeEventListener("pointerleave", leave); host.removeEventListener("pointermove", onMove as any)
        }
    }, [src, mode, trigger, rest, grain, speed, tone, offsetX, offsetY, voidColor, inkColor, accentColor, isStatic])

    return (
        <div ref={root} role="img" aria-label={(image && image.alt) || ""} style={{ ...style, position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: radius, pointerEvents: "none", opacity: (isStatic && mode === "fill") || rest > 0 ? 1 : 0, willChange: mode === "follow" ? "transform" : undefined }}>
            <canvas ref={cv} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", imageRendering: "pixelated" as any }} />
        </div>
    )
}

addPropertyControls(GrainReveal, {
    image: { type: ControlType.ResponsiveImage, title: "Image" },
    mode: { type: ControlType.Enum, title: "Mode", options: ["follow", "fill"], optionTitles: ["Follow cursor", "Fill box"], defaultValue: "follow", displaySegmentedControl: true },
    trigger: { type: ControlType.Enum, title: "Develop on", options: ["hover", "view", "always"], optionTitles: ["Hover", "In view", "Always"], defaultValue: "hover", hidden: (p) => p.mode === "follow" },
    rest: { type: ControlType.Number, title: "Resting", min: 0, max: 60, step: 1, unit: "%", defaultValue: 0, hidden: (p) => p.mode === "follow" },
    grain: { type: ControlType.Number, title: "Grain size", min: 1, max: 6, step: 1, unit: "px", defaultValue: 2 },
    speed: { type: ControlType.Number, title: "Speed", min: 0.3, max: 3, step: 0.1, defaultValue: 1 },
    tone: { type: ControlType.Enum, title: "Tone", options: ["mono", "color"], optionTitles: ["Mono", "Colour"], defaultValue: "mono", displaySegmentedControl: true },
    offsetX: { type: ControlType.Number, title: "Offset X", min: -400, max: 400, step: 1, unit: "px", defaultValue: 28, hidden: (p) => p.mode !== "follow" },
    offsetY: { type: ControlType.Number, title: "Offset Y", min: -400, max: 400, step: 1, unit: "px", defaultValue: 0, hidden: (p) => p.mode !== "follow" },
    radius: { type: ControlType.Number, title: "Radius", min: 0, max: 40, step: 1, unit: "px", defaultValue: 0 },
    voidColor: { type: ControlType.Color, title: "Void", defaultValue: "#050506" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#E9E7E2" },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: "#6B7CFF" },
})
