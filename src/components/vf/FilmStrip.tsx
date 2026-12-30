import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "../../lib/framerShim"
import GrainReveal from "./GrainReveal.tsx"
import { useFonts, useViewport, useBoxWidth, reducedMotion, srcOf, MONO, VOID, BONE, ION, LINE } from "./VfCore.tsx"

// Voidfolio · FilmStrip: a 35 mm contact strip of frames that drifts with time and scroll.
// Every frame rests as a faint latent image and develops out of grain on hover.

interface FilmStripProps {
    image1?: any; image2?: any; image3?: any; image4?: any; image5?: any; image6?: any; image7?: any; image8?: any
    label1?: string; label2?: string; label3?: string; label4?: string; label5?: string; label6?: string; label7?: string; label8?: string
    startFrame?: number; edgeText?: string; frameWidth?: number; speed?: number; scrollTravel?: number; resting?: number
    filmColor?: string; holeColor?: string; codeColor?: string; accentColor?: string; inkColor?: string
    style?: React.CSSProperties
}

/**
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 330
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function FilmStrip(props: FilmStripProps) {
    const {
        startFrame = 24, edgeText = "RS 400 VOID", frameWidth = 360, speed = 18, scrollTravel = 420, resting = 46,
        filmColor = "#0A0A0C", holeColor = "#1F1F25", codeColor = "#8E8670", accentColor = ION, inkColor = BONE, style,
    } = props
    useFonts()
    const isStatic = useIsStaticRenderer()
    const wrap = React.useRef<HTMLDivElement>(null)
    const row = React.useRef<HTMLDivElement>(null)
    const W = useBoxWidth(wrap)
    const fw = W < 600 ? Math.min(frameWidth, 240) : W < 1000 ? Math.min(frameWidth, 300) : frameWidth
    const fh = Math.round(fw * (2 / 3))
    const frames: { image: any; label: string }[] = []
    for (let i = 1; i <= 8; i++) { const im = (props as any)["image" + i]; if (srcOf(im)) frames.push({ image: im, label: (props as any)["label" + i] || "" }) }
    if (!frames.length) frames.push({ image: { src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg" }, label: "Add frames" })
    const loop = frames.length >= 3 && !isStatic
    const list = loop ? frames.concat(frames) : frames
    const st = React.useRef({ prog: 0, hover: false, visible: true, x: 0, t: 0 })

    useViewport(wrap, (s) => { st.current.prog = s.progress; st.current.visible = s.visible })
    React.useEffect(() => {
        if (isStatic || !loop) return
        const reduce = reducedMotion()
        let raf = 0, last = performance.now(), alive = true
        const tick = (now: number) => {
            if (!alive) return
            raf = requestAnimationFrame(tick)
            const dt = Math.min(0.05, (now - last) / 1000); last = now
            const S = st.current
            if (!S.visible || !row.current) return
            if (!reduce) S.t += dt * speed * (S.hover ? 0.15 : 1)
            const half = row.current.scrollWidth / 2
            const target = S.t + S.prog * scrollTravel
            S.x += (target - S.x) * 0.12
            const x = half > 0 ? ((S.x % half) + half) % half : 0
            row.current.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`
        }
        raf = requestAnimationFrame(tick)
        return () => { alive = false; cancelAnimationFrame(raf) }
    }, [isStatic, loop, speed, scrollTravel])

    const band = (top: boolean): React.CSSProperties => ({
        position: "absolute", left: 0, right: 0, [top ? "top" : "bottom"]: 8, height: 12,
        backgroundImage: `linear-gradient(90deg, ${holeColor} 0 12px, transparent 12px 24px)`,
        backgroundSize: "24px 12px", borderRadius: 2, opacity: 0.95,
    })
    const mono: React.CSSProperties = { fontFamily: MONO, fontSize: 10.5, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", lineHeight: 1 }
    return (
        <div ref={wrap} style={{ ...style, position: "relative", width: "100%", overflow: "hidden", background: filmColor, padding: "40px 0 40px 0", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}
            onPointerEnter={() => (st.current.hover = true)} onPointerLeave={() => (st.current.hover = false)}>
            <div style={band(true)} /><div style={band(false)} />
            <div ref={row} style={{ display: "flex", gap: 14, width: "max-content", paddingLeft: 14, willChange: "transform" }}>
                {list.map((f, i) => {
                    const n = startFrame + (i % frames.length)
                    return (
                        <div key={i} className="vf-frame" style={{ position: "relative", width: fw, flex: "0 0 auto", display: "flex", flexDirection: "column", gap: 8, cursor: "crosshair" }}>
                            <div style={{ ...mono, color: codeColor, display: "flex", justifyContent: "space-between" }}>
                                <span>{n}A ▸ {f.label}</span><span style={{ opacity: 0.7 }}>{edgeText} {n}</span>
                            </div>
                            <div style={{ position: "relative", width: fw, height: fh, background: VOID, outline: `1px solid ${LINE}` }}>
                                <GrainReveal image={f.image} mode="fill" trigger="hover" rest={resting} grain={2} speed={1.2} accentColor={accentColor} inkColor={inkColor} />
                            </div>
                        </div>
                    )
                })}
            </div>
            <style>{`.vf-frame:hover > div:last-child{outline-color:${accentColor}!important}`}</style>
        </div>
    )
}

const slot = (n: number, l: string) => ({
    ["image" + n]: { type: ControlType.ResponsiveImage, title: `Frame ${n}` },
    ["label" + n]: { type: ControlType.String, title: `Frame ${n} label`, defaultValue: l },
})
addPropertyControls(FilmStrip, {
    ...slot(1, "Night Drive"), ...slot(2, "Undertow"), ...slot(3, "Afterimage"), ...slot(4, "Long Hall"),
    ...slot(5, "Concrete Sky"), ...slot(6, "First Light"), ...slot(7, "Lunar Index"), ...slot(8, "Dune"),
    startFrame: { type: ControlType.Number, title: "First frame no.", min: 0, max: 99, step: 1, defaultValue: 24 },
    edgeText: { type: ControlType.String, title: "Edge print", defaultValue: "RS 400 VOID" },
    frameWidth: { type: ControlType.Number, title: "Frame width", min: 160, max: 600, step: 10, unit: "px", defaultValue: 360 },
    speed: { type: ControlType.Number, title: "Drift speed", min: 0, max: 80, step: 1, unit: "px/s", defaultValue: 18 },
    scrollTravel: { type: ControlType.Number, title: "Scroll travel", min: 0, max: 1600, step: 20, unit: "px", defaultValue: 420 },
    resting: { type: ControlType.Number, title: "Latent image", min: 0, max: 60, step: 1, unit: "%", defaultValue: 46 },
    filmColor: { type: ControlType.Color, title: "Film", defaultValue: "#0A0A0C" },
    holeColor: { type: ControlType.Color, title: "Sprockets", defaultValue: "#1F1F25" },
    codeColor: { type: ControlType.Color, title: "Edge codes", defaultValue: "#8E8670" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: BONE },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: ION },
})
