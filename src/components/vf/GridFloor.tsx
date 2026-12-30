// @ts-nocheck
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "../../lib/framerShim"
import { useFonts, useViewport, useBoxWidth, reducedMotion, rgba, MONO, SANS, VOID, CARBON, LINE, DIM, BONE, ION } from "./VfCore.tsx"

// Voidfolio · GridFloor: practice plates standing on a perspective grid that flows toward you.
// Hover a plate: it lifts and its lane on the floor lights up in the accent.

interface GridFloorProps {
    title1?: string; note1?: string; title2?: string; note2?: string; title3?: string; note3?: string; title4?: string; note4?: string
    flow?: number; cell?: number; voidColor?: string; plateColor?: string; lineColor?: string; inkColor?: string; dimColor?: string; accentColor?: string
    style?: React.CSSProperties
}

/**
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 620
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function GridFloor(props: GridFloorProps) {
    const { flow = 14, cell = 64, voidColor = VOID, plateColor = CARBON, lineColor = "#26262D", inkColor = BONE, dimColor = DIM, accentColor = ION, style } = props
    useFonts()
    const isStatic = useIsStaticRenderer()
    const wrap = React.useRef<HTMLDivElement>(null)
    const plane = React.useRef<HTMLDivElement>(null)
    const plateRefs = React.useRef<(HTMLDivElement | null)[]>([])
    const W = useBoxWidth(wrap)
    const [hot, setHot] = React.useState(-1)
    const vis = React.useRef(true)
    useViewport(wrap, (s) => { vis.current = s.visible })
    const plates: { t: string; n: string }[] = []
    const DEF = [["Motion", "Systems that move with intent"], ["Interface", "Quiet, fast, tactile screens"], ["Real-time", "Canvas and shaders, 60 fps"], ["Direction", "From black frame to launch"]]
    for (let i = 1; i <= 4; i++) { const pt = (props as any)["title" + i], t = pt === undefined ? DEF[i - 1][0] : pt; const pn = (props as any)["note" + i]; if (t) plates.push({ t, n: pn === undefined ? DEF[i - 1][1] : pn }) }
    const phone = W < 700
    React.useEffect(() => {
        if (isStatic || reducedMotion()) return
        let raf = 0, alive = true, y = 0, last = performance.now()
        const tick = (now: number) => {
            if (!alive) return
            raf = requestAnimationFrame(tick)
            const dt = Math.min(0.05, (now - last) / 1000); last = now
            if (!vis.current) return
            y = (y + dt * flow) % cell
            if (plane.current) plane.current.style.backgroundPosition = `0px ${y.toFixed(2)}px`
            const t = now / 1000
            plateRefs.current.forEach((p, i) => { if (p && p.dataset.hot !== "1") p.style.transform = `translate3d(0,${(Math.sin(t * 0.9 + i * 1.3) * 4).toFixed(2)}px,0)` })
        }
        raf = requestAnimationFrame(tick)
        return () => { alive = false; cancelAnimationFrame(raf) }
    }, [isStatic, flow, cell])

    const n = Math.max(1, plates.length)
    const gap = phone ? 12 : 18
    const pw = phone ? (W - 32 - gap) / 2 : Math.min(260, (W - 56 - gap * (n - 1)) / n)
    const ph = phone ? pw * 1.05 : pw * 1.08
    const rowW = phone ? W - 32 : pw * n + gap * (n - 1)
    return (
        <div ref={wrap} style={{ ...style, position: "relative", width: "100%", height: "100%", overflow: "hidden", background: voidColor, perspective: 700 }}>
            <div ref={plane} aria-hidden style={{
                position: "absolute", left: "-60%", right: "-60%", top: phone ? "34%" : "48%", height: "150%", transformOrigin: "top center", transform: "rotateX(76deg)",
                backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(90deg, ${lineColor} 1px, transparent 1px)`,
                backgroundSize: `${cell}px ${cell}px`, WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%)", maskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%)",
            }} />
            {!phone && plates.map((_, i) => {
                const cx = (W - rowW) / 2 + i * (pw + gap) + pw / 2
                return <div key={"lane" + i} aria-hidden style={{
                    position: "absolute", top: "48%", height: "60%", left: cx - pw * 0.42, width: pw * 0.84, transformOrigin: "top center", transform: "perspective(700px) rotateX(76deg)",
                    background: `linear-gradient(to bottom, ${rgba(accentColor, 0)} 0%, ${rgba(accentColor, 0.42)} 55%, ${rgba(accentColor, 0)} 100%)`,
                    opacity: hot === i ? 1 : 0, transition: "opacity .45s ease",
                }} />
            })}
            <div style={{ position: "absolute", left: "50%", top: phone ? 24 : "48%", transform: phone ? "translateX(-50%)" : `translate(-50%, -${ph * 0.82}px)`, width: rowW, display: "grid", gridTemplateColumns: phone ? "1fr 1fr" : `repeat(${n}, ${pw}px)`, gap }}>
                {plates.map((p, i) => (
                    <div key={i} ref={(el) => (plateRefs.current[i] = el)} data-hot={hot === i ? "1" : "0"}
                        onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(-1)}
                        style={{
                            height: ph, background: plateColor, border: `1px solid ${hot === i ? accentColor : "#2A2A31"}`, padding: phone ? 14 : 18,
                            display: "flex", flexDirection: "column", justifyContent: "space-between", cursor: "default",
                            transform: hot === i ? "translate3d(0,-16px,0)" : undefined, transition: "border-color .35s ease, transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .5s ease",
                            boxShadow: hot === i ? `0 24px 48px -24px ${rgba(accentColor, 0.55)}` : "0 20px 40px -28px rgba(0,0,0,.9)",
                        }}>
                        <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.04em", color: hot === i ? accentColor : dimColor, display: "flex", justifyContent: "space-between" }}>
                            <span>{String(i + 1).padStart(2, "0")}</span><span>{hot === i ? "◉" : "○"}</span>
                        </div>
                        <div>
                            <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: phone ? 22 : 30, lineHeight: 1.04, letterSpacing: "-0.03em", color: inkColor }}>{p.t}</div>
                            <div style={{ fontFamily: MONO, fontSize: phone ? 10 : 11, lineHeight: 1.45, letterSpacing: "0.03em", textTransform: "uppercase", color: dimColor, marginTop: 10 }}>{p.n}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

addPropertyControls(GridFloor, {
    title1: { type: ControlType.String, title: "Plate 1", defaultValue: "Motion" },
    note1: { type: ControlType.String, title: "Plate 1 note", defaultValue: "Systems that move with intent" },
    title2: { type: ControlType.String, title: "Plate 2", defaultValue: "Interface" },
    note2: { type: ControlType.String, title: "Plate 2 note", defaultValue: "Quiet, fast, tactile screens" },
    title3: { type: ControlType.String, title: "Plate 3", defaultValue: "Real-time" },
    note3: { type: ControlType.String, title: "Plate 3 note", defaultValue: "Canvas and shaders, 60 fps" },
    title4: { type: ControlType.String, title: "Plate 4", defaultValue: "Direction" },
    note4: { type: ControlType.String, title: "Plate 4 note", defaultValue: "From black frame to launch" },
    flow: { type: ControlType.Number, title: "Floor flow", min: 0, max: 80, step: 1, unit: "px/s", defaultValue: 14 },
    cell: { type: ControlType.Number, title: "Grid cell", min: 24, max: 160, step: 4, unit: "px", defaultValue: 64 },
    voidColor: { type: ControlType.Color, title: "Void", defaultValue: VOID },
    plateColor: { type: ControlType.Color, title: "Plate", defaultValue: CARBON },
    lineColor: { type: ControlType.Color, title: "Grid lines", defaultValue: "#26262D" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: BONE },
    dimColor: { type: ControlType.Color, title: "Dim", defaultValue: DIM },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: ION },
})
