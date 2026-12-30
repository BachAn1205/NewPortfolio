import * as React from "react"
import { addPropertyControls, ControlType } from "../../lib/framerShim"

// Voidfolio · LiveClock: a ticking local time for any city (IANA time zone), set in mono.

interface LiveClockProps {
    timeZone?: string
    suffix?: string
    seconds?: boolean
    blink?: boolean
    color?: string
    accent?: string
    font?: React.CSSProperties
    size?: number
    wide?: boolean
    style?: React.CSSProperties
}

function fmt(tz: string, secs: boolean) {
    try {
        return new Intl.DateTimeFormat("en-GB", { timeZone: tz || undefined, hour: "2-digit", minute: "2-digit", second: secs ? "2-digit" : undefined, hour12: false }).format(new Date())
    } catch (e) {
        return new Date().toTimeString().slice(0, secs ? 8 : 5)
    }
}

/**
 * @framerIntrinsicWidth 110
 * @framerIntrinsicHeight 16
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function LiveClock(props: LiveClockProps) {
    const { timeZone = "Europe/Lisbon", suffix = "WET", seconds = true, blink = true, color = "#E9E7E2", accent = "#6B7CFF", font, size = 11, wide = false, style } = props
    React.useEffect(() => { if (wide && typeof document !== "undefined" && !document.getElementById("vf-anybody")) { const l = document.createElement("link"); l.id = "vf-anybody"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,100..900&display=swap"; document.head.appendChild(l) } }, [wide])
    const [t, setT] = React.useState("00:00:00")
    const [on, setOn] = React.useState(true)
    const [mix, setMix] = React.useState("")
    const scramble = () => {
        const G = "0123456789:/#", t0 = performance.now()
        const iv = window.setInterval(() => { const p = (performance.now() - t0) / 520; if (p >= 1) { setMix(""); window.clearInterval(iv); return } setMix(fmt(timeZone, seconds).split("").map((c, i) => (i / 8 < p || c === ":" ? c : G[(Math.random() * G.length) | 0])).join("")) }, 40)
    }
    React.useEffect(() => {
        const up = () => { setT(fmt(timeZone, seconds)); setOn((v) => !v) }
        up()
        const iv = window.setInterval(up, 1000)
        return () => window.clearInterval(iv)
    }, [timeZone, seconds])
    return (
        <span style={{ ...style, display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", minWidth: "max-content", color, fontFamily: '"Fragment Mono", ui-monospace, monospace', letterSpacing: "0.03em", textTransform: "uppercase", fontVariantNumeric: "tabular-nums", ...font, fontSize: size, ...(wide ? { fontFamily: '"Anybody", sans-serif', fontVariationSettings: '"wdth" 130', fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.9, gap: size * 0.12 } : {}) }}>
            {blink && <i aria-hidden style={{ width: wide ? Math.max(6, size * 0.08) : 5, height: wide ? Math.max(6, size * 0.08) : 5, borderRadius: 99, alignSelf: wide ? "flex-start" : "center", marginTop: wide ? size * 0.08 : 0, background: accent, opacity: on ? 1 : 0.25, transition: "opacity .4s" }} />}
            <span onPointerEnter={scramble} style={{ cursor: "default" }}>{mix || t}{suffix && !wide ? " " + suffix : ""}</span>
        </span>
    )
}

addPropertyControls(LiveClock, {
    timeZone: { type: ControlType.String, title: "Time zone", defaultValue: "Europe/Lisbon", placeholder: "Europe/Lisbon" },
    suffix: { type: ControlType.String, title: "Suffix", defaultValue: "WET" },
    seconds: { type: ControlType.Boolean, title: "Seconds", defaultValue: true },
    blink: { type: ControlType.Boolean, title: "Pulse dot", defaultValue: true },
    color: { type: ControlType.Color, title: "Colour", defaultValue: "#E9E7E2" },
    accent: { type: ControlType.Color, title: "Dot", defaultValue: "#6B7CFF" },
    size: { type: ControlType.Number, title: "Size", min: 8, max: 320, step: 1, unit: "px", defaultValue: 11 },
    wide: { type: ControlType.Boolean, title: "Display numerals", defaultValue: false },
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "monospace", defaultValue: { fontSize: "11px", letterSpacing: "0.03em", lineHeight: "1.4em" } },
})
