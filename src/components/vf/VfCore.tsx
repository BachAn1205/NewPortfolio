import * as React from "react"

// Voidfolio · shared helpers for the code components (colours, fonts, viewport polling, rng).

export const VOID = "#050506", CARBON = "#0D0D10", LINE = "#1D1D22", DIM = "#7C7C84", BONE = "#E9E7E2", ION = "#6B7CFF"
export const MONO = '"Fragment Mono", ui-monospace, monospace'
export const WIDE = '"Anybody", "Archivo", sans-serif'
export const SANS = '"Inter Display", "Inter", sans-serif'

export function parseColor(c: string, fb: [number, number, number]): [number, number, number] {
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
export function rgba(c: string, a: number) { const [r, g, b] = parseColor(c, [233, 231, 226]); return `rgba(${r},${g},${b},${a})` }

let fontsLoaded = false
export function loadFonts() {
    if (fontsLoaded || typeof document === "undefined") return
    fontsLoaded = true
    const l = document.createElement("link"); l.rel = "stylesheet"
    l.href = "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,100..900&family=Fragment+Mono&display=swap"
    document.head.appendChild(l)
}
export function useFonts() { React.useEffect(() => { loadFonts() }, []) }

export function reducedMotion() { return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches }

export function makeRng(seed = 0x9e3779b9) {
    let s = seed >>> 0 || 1
    return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296 }
}

/** Visibility + progress of an element through the viewport, polled (some renderers never fire scroll). */
export function useViewport(ref: React.RefObject<HTMLElement | null>, cb: (s: { visible: boolean; progress: number; top: number; height: number; vh: number }) => void) {
    const cbRef = React.useRef(cb); cbRef.current = cb
    React.useEffect(() => {
        if (typeof window === "undefined") return
        let raf = 0
        const tick = () => {
            raf = 0
            const el = ref.current; if (!el) return
            const r = el.getBoundingClientRect(), vh = window.innerHeight || 800
            const visible = r.bottom > -40 && r.top < vh + 40
            const progress = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)))
            cbRef.current({ visible, progress, top: r.top, height: r.height, vh })
        }
        const q = () => { if (!raf) raf = requestAnimationFrame(tick) }
        window.addEventListener("scroll", q, { passive: true }); window.addEventListener("resize", q)
        const iv = window.setInterval(tick, 200); tick()
        return () => { window.removeEventListener("scroll", q); window.removeEventListener("resize", q); clearInterval(iv); if (raf) cancelAnimationFrame(raf) }
    }, [])
}

export function useBoxWidth(ref: React.RefObject<HTMLElement | null>, fallback = 1200) {
    const [w, setW] = React.useState(fallback)
    React.useEffect(() => {
        const el = ref.current; if (!el) return
        const up = () => { const x = el.offsetWidth; if (x > 1) setW(x) }
        up()
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(up) : null
        if (ro) ro.observe(el)
        return () => { if (ro) ro.disconnect() }
    }, [])
    return w
}

export function srcOf(img: any): string { if (!img) return ""; if (typeof img === "string") return img; return img.src || "" }
