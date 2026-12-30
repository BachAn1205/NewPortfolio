// @ts-nocheck
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "../../lib/framerShim"
import { useFonts, useViewport, reducedMotion, MONO, LINE, DIM, BONE, ION } from "./VfCore.tsx"

// Voidfolio · Availability: the next twelve months as a bar. Booked months fill in on enter,
// the first open month pulses in the accent, and a read head sweeps the year.

interface AvailabilityProps { booked?: number; openLabel?: string; bookedLabel?: string; inkColor?: string; dimColor?: string; lineColor?: string; accentColor?: string; style?: React.CSSProperties }
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/**
 * @framerIntrinsicWidth 520
 * @framerIntrinsicHeight 96
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function Availability(props: AvailabilityProps) {
    const { booked = 1, openLabel = "Open", bookedLabel = "Booked", inkColor = BONE, dimColor = DIM, lineColor = LINE, accentColor = ION, style } = props
    useFonts()
    const isStatic = useIsStaticRenderer()
    const root = React.useRef<HTMLDivElement>(null)
    const [shown, setShown] = React.useState(isStatic ? 1 : 0)
    const [head, setHead] = React.useState(0)
    const vis = React.useRef(false), seen = React.useRef(false)
    useViewport(root, (s) => { vis.current = s.visible; if (s.visible && s.top < s.vh * 0.85) seen.current = true })
    React.useEffect(() => {
        if (isStatic) return
        if (reducedMotion()) { setShown(1); return }
        let raf = 0, alive = true, p = 0, h = 0, last = performance.now()
        const tick = (now: number) => {
            if (!alive) return
            raf = requestAnimationFrame(tick)
            const dt = Math.min(0.05, (now - last) / 1000); last = now
            if (!vis.current) return
            if (seen.current && p < 1) { p = Math.min(1, p + dt * 0.9); setShown(p) }
            h = (h + dt * 0.12) % 1; setHead(h)
        }
        raf = requestAnimationFrame(tick)
        return () => { alive = false; cancelAnimationFrame(raf) }
    }, [isStatic])
    const now = new Date(), m0 = now.getMonth(), y0 = now.getFullYear()
    const months = Array.from({ length: 12 }, (_, i) => { const mm = (m0 + i) % 12, yy = y0 + Math.floor((m0 + i) / 12); return { m: MON[mm], y: yy } })
    const nb = Math.max(0, Math.min(11, Math.round(booked)))
    const mono: React.CSSProperties = { fontFamily: MONO, fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 1.4 }
    const pulse = 0.55 + 0.45 * Math.sin(head * Math.PI * 2 * 6)
    return (
        <div ref={root} style={{ ...style, width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ ...mono, display: "flex", justifyContent: "space-between", color: dimColor }}>
                <span><span style={{ color: inkColor }}>{bookedLabel}</span> {months[0].m} — {nb > 0 ? months[nb - 1].m : "–"}</span>
                <span style={{ color: accentColor }}>{openLabel} {months[nb].m} {months[nb].y}</span>
            </div>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 4, height: 34 }}>
                {months.map((mo, i) => {
                    const fill = i < nb ? Math.max(0, Math.min(1, shown * nb - i)) : 0
                    const open = i === nb
                    return (
                        <div key={i} style={{ position: "relative", border: `1px solid ${open ? accentColor : lineColor}`, overflow: "hidden" }}>
                            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: inkColor }} />
                            {open && <div style={{ position: "absolute", inset: 0, background: accentColor, opacity: 0.25 + 0.5 * pulse * shown }} />}
                        </div>
                    )
                })}
                <div style={{ position: "absolute", top: -6, bottom: -6, left: `${head * 100}%`, width: 1, background: accentColor, boxShadow: `0 0 8px ${accentColor}`, opacity: 0.8 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 4 }}>
                {months.map((mo, i) => <span key={i} style={{ ...mono, fontSize: 9.5, color: i === nb ? accentColor : dimColor }}>{mo.m}</span>)}
            </div>
        </div>
    )
}

addPropertyControls(Availability, {
    booked: { type: ControlType.Number, title: "Months booked", min: 0, max: 11, step: 1, defaultValue: 1, displayStepper: true },
    bookedLabel: { type: ControlType.String, title: "Booked label", defaultValue: "Booked" },
    openLabel: { type: ControlType.String, title: "Open label", defaultValue: "Open" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: BONE },
    dimColor: { type: ControlType.Color, title: "Dim", defaultValue: DIM },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: LINE },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: ION },
})
