// @ts-nocheck
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "../../lib/framerShim"
import { useFonts, useViewport, useBoxWidth, reducedMotion, MONO, WIDE, VOID, LINE, DIM, BONE, ION } from "./VfCore.tsx"

// Voidfolio · YearOdometer: huge years on rolling reels. Scrolling through the block rolls the
// end year from the start year; a ruler below scrubs with it. Hover a tick to jump to that year.

interface YearOdometerProps {
    startYear?: number; endYear?: number
    year1?: number; event1?: string; year2?: number; event2?: string; year3?: number; event3?: string
    year4?: number; event4?: string; year5?: number; event5?: string; year6?: number; event6?: string
    fill?: number; inkColor?: string; dimColor?: string; lineColor?: string; accentColor?: string
    style?: React.CSSProperties
}

function Reel({ value, h }: { value: number; h: number }) {
    // value: fractional digit 0..10 (10 wraps to 0)
    const y = -(value % 10) * h
    return (
        <span style={{ display: "inline-block", height: h, overflow: "hidden", verticalAlign: "top" }}>
            <span style={{ display: "flex", flexDirection: "column", transform: `translate3d(0,${y}px,0)`, willChange: "transform" }}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <span key={i} style={{ height: h, lineHeight: `${h}px` }}>{d}</span>)}
            </span>
        </span>
    )
}
function digitsOf(v: number, n: number) {
    const out: number[] = []
    for (let i = n - 1; i >= 0; i--) {
        const p = Math.pow(10, i), whole = Math.floor(v / p), rem = v - whole * p
        const roll = i === 0 ? v - Math.floor(v) : Math.max(0, rem - (p - 1))
        out.push((whole % 10) + roll)
    }
    return out
}

/**
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 360
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function YearOdometer(props: YearOdometerProps) {
    const { startYear = 2019, endYear = 2026, fill = 100, inkColor = BONE, dimColor = DIM, lineColor = LINE, accentColor = ION, style } = props
    useFonts()
    const isStatic = useIsStaticRenderer()
    const wrap = React.useRef<HTMLDivElement>(null)
    const W = useBoxWidth(wrap)
    const [v, setV] = React.useState(isStatic ? endYear : startYear)
    const [hover, setHover] = React.useState<number | null>(null)
    const [scan, setScan] = React.useState(0)
    const target = React.useRef(startYear), cur = React.useRef(isStatic ? endYear : startYear), vis = React.useRef(false), hov = React.useRef<number | null>(null)
    const events: { y: number; t: string }[] = []
    const DEF: [number, string][] = [[2019, "First commission"], [2021, "Went independent"], [2023, "Moved to Lisbon"], [2025, "Concrete Sky ships"], [2026, "Booking Nov 2026"], [0, ""]]
    for (let i = 1; i <= 6; i++) { const py = (props as any)["year" + i], pt = (props as any)["event" + i]; const y = py === undefined ? DEF[i - 1][0] : py, t = pt === undefined ? DEF[i - 1][1] : pt; if (y && t) events.push({ y, t }) }
    useViewport(wrap, (s) => {
        vis.current = s.visible
        const p = Math.max(0, Math.min(1, (s.vh * 0.85 - s.top) / (s.vh * 0.45)))
        target.current = startYear + (endYear - startYear) * p
    })
    React.useEffect(() => {
        if (isStatic) return
        if (reducedMotion()) { setV(endYear); return }
        let raf = 0, alive = true
        const tick = () => {
            if (!alive) return
            raf = requestAnimationFrame(tick)
            if (!vis.current) return
            setScan((performance.now() / 1000 / 3.2) % 1)
            const goal = Math.round(hov.current != null ? hov.current : target.current)
            const nv = cur.current + (goal - cur.current) * 0.1
            if (Math.abs(nv - cur.current) > 0.0005) { cur.current = nv; setV(nv) }
        }
        raf = requestAnimationFrame(tick)
        return () => { alive = false; cancelAnimationFrame(raf) }
    }, [isStatic, startYear, endYear])

    const meas = React.useRef<HTMLSpanElement>(null)
    const [unit, setUnit] = React.useState(0.62) // measured em-width of the full line per px of font size
    React.useEffect(() => {
        const m = () => { const el = meas.current; if (el && el.offsetWidth > 10) setUnit(el.offsetWidth / 100) }
        m(); if (typeof document !== "undefined" && (document as any).fonts) (document as any).fonts.ready.then(m)
        const t = setTimeout(m, 1200); return () => clearTimeout(t)
    }, [])
    const size = Math.max(40, Math.floor(((W * (fill / 100)) / Math.max(1, unit * 10)) * 10 / 1.04))
    const h = Math.round(size * 0.9)
    const span = Math.max(1, endYear - startYear)
    const p = Math.max(0, Math.min(1, (v - startYear) / span))
    const yearsList: number[] = []; for (let y = startYear; y <= endYear; y++) yearsList.push(y)
    const ev = (y: number) => events.find((e) => e.y === y)
    const shown = hover != null ? ev(hover) : events.filter((e) => e.y <= Math.round(v)).slice(-1)[0]
    const big: React.CSSProperties = { fontFamily: WIDE, fontVariationSettings: '"wdth" 130', fontWeight: 800, fontSize: size, lineHeight: `${h}px`, letterSpacing: "-0.03em", color: inkColor, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", display: "flex", alignItems: "flex-start" }
    return (
        <div ref={wrap} style={{ ...style, position: "relative", width: "100%", display: "flex", flexDirection: "column", gap: Math.round(size * 0.28) }}>
            <span ref={meas} aria-hidden style={{ ...big, fontSize: 100, lineHeight: 1, position: "absolute", visibility: "hidden", pointerEvents: "none", left: 0, top: 0, display: "inline-block" }}>{startYear}—{endYear}</span>
            <div style={{ ...big, justifyContent: "space-between", cursor: "ew-resize" }} aria-label={`${startYear} to ${endYear}`}
                onPointerMove={(e) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); const y = startYear + (endYear - startYear) * f; hov.current = y; setHover(Math.round(y)) }}
                onPointerLeave={() => { hov.current = null; setHover(null) }}>
                <span style={{ display: "flex" }}>{String(startYear).split("").map((d, i) => <span key={i} style={{ height: h, display: "inline-block" }}>{d}</span>)}</span>
                <span style={{ color: accentColor, fontWeight: 400, opacity: 0.55 + 0.45 * Math.abs(Math.sin(scan * Math.PI * 2)) }}>—</span>
                <span style={{ display: "flex" }}>{digitsOf(v, 4).map((d, i) => <Reel key={i} value={d} h={h} />)}</span>
            </div>
            <div style={{ position: "relative", height: 64 }}>
                <div style={{ position: "absolute", left: 0, right: 0, top: 22, height: 1, background: lineColor }} />
                <div style={{ position: "absolute", left: 0, width: `${p * 100}%`, top: 22, height: 1, background: accentColor }} />
                <div style={{ position: "absolute", left: `${p * 100}%`, top: 8, width: 1, height: 30, background: accentColor, boxShadow: `0 0 10px ${accentColor}` }} />
                {!isStatic && <div style={{ position: "absolute", left: `${scan * 100}%`, top: 20, width: 90, height: 5, transform: "translateX(-90px)", background: `linear-gradient(90deg, transparent, ${accentColor})`, opacity: 0.8, pointerEvents: "none" }} />}
                {Array.from({ length: span * 4 + 1 }).map((_, i) => (
                    <div key={"t" + i} style={{ position: "absolute", left: `${(i / (span * 4)) * 100}%`, top: i % 4 === 0 ? 12 : 17, width: 1, height: i % 4 === 0 ? 20 : 10, background: i / (span * 4) <= p ? accentColor : lineColor }} />
                ))}
                {yearsList.map((y, i) => {
                    const e = ev(y)
                    return (
                        <div key={y} onPointerEnter={() => { hov.current = y; setHover(y) }} onPointerLeave={() => { hov.current = null; setHover(null) }}
                            style={{ position: "absolute", left: `${(i / span) * 100}%`, top: 0, transform: `translateX(${i === 0 ? 0 : i === span ? -100 : -50}%)`, padding: "0 6px", height: 64, display: "flex", alignItems: "flex-end", cursor: e ? "pointer" : "default" }}>
                            <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.04em", color: hover === y || (hover == null && Math.round(v) === y) ? inkColor : dimColor }}>{W < 600 && i % 2 === 1 && i !== span ? "" : y}{e ? " ●" : ""}</span>
                        </div>
                    )
                })}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.04em", textTransform: "uppercase", color: inkColor, minHeight: 18 }}>
                <span style={{ color: accentColor }}>{shown ? shown.y : Math.round(v)}</span>&nbsp;&nbsp;{shown ? shown.t : ""}
            </div>
        </div>
    )
}

addPropertyControls(YearOdometer, {
    startYear: { type: ControlType.Number, title: "Start year", min: 1950, max: 2100, step: 1, defaultValue: 2019, displayStepper: true },
    endYear: { type: ControlType.Number, title: "End year", min: 1950, max: 2100, step: 1, defaultValue: 2026, displayStepper: true },
    year1: { type: ControlType.Number, title: "Mark 1 year", defaultValue: 2019, displayStepper: true }, event1: { type: ControlType.String, title: "Mark 1", defaultValue: "First commission" },
    year2: { type: ControlType.Number, title: "Mark 2 year", defaultValue: 2021, displayStepper: true }, event2: { type: ControlType.String, title: "Mark 2", defaultValue: "Went independent" },
    year3: { type: ControlType.Number, title: "Mark 3 year", defaultValue: 2023, displayStepper: true }, event3: { type: ControlType.String, title: "Mark 3", defaultValue: "Moved to Lisbon" },
    year4: { type: ControlType.Number, title: "Mark 4 year", defaultValue: 2025, displayStepper: true }, event4: { type: ControlType.String, title: "Mark 4", defaultValue: "Concrete Sky ships" },
    year5: { type: ControlType.Number, title: "Mark 5 year", defaultValue: 2026, displayStepper: true }, event5: { type: ControlType.String, title: "Mark 5", defaultValue: "Booking Nov 2026" },
    year6: { type: ControlType.Number, title: "Mark 6 year", defaultValue: 0, displayStepper: true }, event6: { type: ControlType.String, title: "Mark 6", defaultValue: "" },
    fill: { type: ControlType.Number, title: "Fill width", min: 40, max: 100, step: 1, unit: "%", defaultValue: 100 },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: BONE },
    dimColor: { type: ControlType.Color, title: "Dim", defaultValue: DIM },
    lineColor: { type: ControlType.Color, title: "Ruler", defaultValue: LINE },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: ION },
})
