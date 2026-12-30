import * as React from "react"
import type { ComponentType } from "react"

// Voidfolio · motion overrides. Each override only adds a class name; one shared engine does the work.
// Content is always visible without JS: every effect starts from the finished state and only plays
// once the engine has measured the element.
//  withDecode   mono text scrambles then resolves on enter and on hover; the column's "Rule" lights up
//  withDevelop  text develops out of film grain as it scrolls into view (SVG filter, removed when done)
//  withRow      work-index row: hover shifts "Title", lights "Rule", turns "Arrow"; rows rise in on scroll
//  withMagnet   button drifts toward the pointer
//  withRise     any layer rises gently into place on scroll (scroll-driven CSS, no JS)
//  withDevelopHover  text rests half-developed in grain and fully develops on hover (Contact email)
//  withLog      a list gets an accent scanline sweeping down it
//  withLogRow   a log row decodes on enter and inverts to bone on hover

const ACCENT = "var(--vf-accent, #6B7CFF)"
const CSS = `
.vf-decode [data-framer-name="Rule"],.vf-row [data-framer-name="Rule"]{transition:background-color .35s ease,transform .5s cubic-bezier(.2,.8,.2,1);transform-origin:left center}
.vf-decode:hover [data-framer-name="Rule"]{background-color:${ACCENT}!important}
.vf-decode{transition:background-color .35s ease}
.vf-decode:hover{background-color:rgba(107,124,255,.07)}
.vf-decode [data-framer-name="Rule"]{position:relative;overflow:hidden}
.vf-decode [data-framer-name="Rule"]::after{content:"";position:absolute;top:0;bottom:0;left:-35%;width:35%;background:linear-gradient(90deg,transparent,${ACCENT},transparent);animation:vfRead 3.6s cubic-bezier(.5,0,.5,1) infinite}
.vf-decode:nth-child(2) [data-framer-name="Rule"]::after{animation-delay:.5s}.vf-decode:nth-child(3) [data-framer-name="Rule"]::after{animation-delay:1s}
.vf-decode:nth-child(4) [data-framer-name="Rule"]::after{animation-delay:1.5s}.vf-decode:nth-child(5) [data-framer-name="Rule"]::after{animation-delay:2s}
@keyframes vfRead{0%{left:-35%}60%{left:100%}100%{left:100%}}
@media (prefers-reduced-motion: reduce){.vf-decode [data-framer-name="Rule"]::after{animation:none;opacity:0}}
.vf-row [data-framer-name="Title"]{transition:transform .5s cubic-bezier(.2,.8,.2,1),color .3s ease}
.vf-row [data-framer-name="Arrow"]{transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.vf-row [data-framer-name="Index"]{transition:color .3s ease}
.vf-row:hover [data-framer-name="Title"]{transform:translateX(18px)}
.vf-row:hover [data-framer-name="Arrow"]{transform:rotate(-45deg)}
.vf-row:hover [data-framer-name="Index"] p,.vf-row:hover [data-framer-name="Index"] *{color:${ACCENT}!important}
.vf-row:hover [data-framer-name="Rule"]{background-color:${ACCENT}!important}
.vf-magnet{transition:translate .5s cubic-bezier(.2,.8,.2,1)}
.vf-log{background-image:linear-gradient(to bottom,rgba(107,124,255,0) 0%,rgba(107,124,255,.95) 50%,rgba(107,124,255,0) 100%)!important;background-size:100% 9px!important;background-repeat:no-repeat!important;background-position:0 -20px;animation:vfScan 4.8s cubic-bezier(.45,0,.55,1) infinite}
@keyframes vfScan{0%{background-position:0 -20px}100%{background-position:0 calc(100% + 20px)}}
.vf-inv{transition:background-color .25s ease}
.vf-inv:hover{background-color:${"var(--vf-bone, #E9E7E2)"}!important}
.vf-inv:hover p,.vf-inv:hover h3,.vf-inv:hover span{color:#050506!important}
@media (prefers-reduced-motion: reduce){.vf-log{animation:none;background-image:none!important}}
@media (prefers-reduced-motion: no-preference){@supports (animation-timeline: view()){
.vf-row,.vf-rise{animation:vfRise linear both;animation-timeline:view();animation-range:entry 0% entry 70%}
@keyframes vfRise{from{translate:0 36px;opacity:.15}to{translate:0 0;opacity:1}}
}}
`
const GLYPHS = "!<>-_/[]{}=+*^?#01ABCDEFXYZ"
const S: any = typeof window !== "undefined" ? ((window as any).__vfm = (window as any).__vfm || { started: false }) : {}

function reduced() { return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches }
function vh() { return window.innerHeight || document.documentElement.clientHeight || 800 }

function scramble(el: HTMLElement) {
    const st: any = (el as any).__vfd || ((el as any).__vfd = {})
    if (st.running) return
    if (!st.nodes) {
        st.nodes = []
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
        let n: Node | null
        while ((n = w.nextNode())) if (n.nodeValue && n.nodeValue.trim()) st.nodes.push([n, n.nodeValue])
    }
    if (!st.nodes.length) return
    st.running = true
    const t0 = performance.now(), dur = 620
    const tick = () => {
        const p = Math.min(1, (performance.now() - t0) / dur)
        for (const [node, orig] of st.nodes) {
            const keep = Math.floor(orig.length * p)
            let s = orig.slice(0, keep)
            for (let i = keep; i < orig.length; i++) s += orig[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0]
            if (node.nodeValue !== s) node.nodeValue = s
        }
        if (p >= 1) { for (const [node, orig] of st.nodes) node.nodeValue = orig; st.running = false; clearInterval(st.iv) }
    }
    st.iv = setInterval(tick, 32); tick()
}

let filterSeq = 0
function makeFilter(): { id: string; set: (p: number) => void } {
    let svg = document.getElementById("vf-filters") as any
    if (!svg) {
        svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.id = "vf-filters"
        svg.setAttribute("width", "0"); svg.setAttribute("height", "0"); svg.setAttribute("aria-hidden", "true")
        svg.style.position = "absolute"; svg.style.width = "0"; svg.style.height = "0"; svg.style.pointerEvents = "none"
        document.body.appendChild(svg)
    }
    const id = "vfdev" + ++filterSeq
    const acc = (getComputedStyle(document.documentElement).getPropertyValue("--vf-accent") || "#6B7CFF").trim() || "#6B7CFF"
    svg.insertAdjacentHTML("beforeend", `<filter id="${id}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="1" seed="${filterSeq * 7}" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 0 0 0 -0.3" result="na"/>
<feComponentTransfer in="na" result="m"><feFuncA type="linear" slope="14" intercept="-14"/></feComponentTransfer>
<feComponentTransfer in="na" result="m2"><feFuncA type="linear" slope="14" intercept="-13"/></feComponentTransfer>
<feComposite in="m2" in2="m" operator="out" result="band"/>
<feFlood flood-color="${acc}" result="ac"/>
<feComposite in="ac" in2="band" operator="in" result="acb"/>
<feComposite in="acb" in2="SourceAlpha" operator="in" result="acs"/>
<feComposite in="SourceGraphic" in2="m" operator="in" result="dev"/>
<feMerge><feMergeNode in="acs"/><feMergeNode in="dev"/></feMerge></filter>`)
    const f = svg.querySelector("#" + id)
    const a = f.querySelectorAll("feFuncA")
    return {
        id,
        set(p: number) {
            const t = 1.25 - p * 1.35 // threshold falls as p rises
            a[0].setAttribute("intercept", String(-14 * t)); a[1].setAttribute("intercept", String(-14 * (t - 0.06)))
        },
    }
}

// a slow re-exposure: every ~7 s the developed text briefly dips back into grain, so the void never sits still
function living(st: any) {
    if (st.ph === undefined) st.ph = Math.random() * 6.28
    const t = performance.now() / 1000
    const w = Math.max(0, Math.sin(t * (6.283 / 7) + st.ph))
    return 1 - 0.2 * Math.pow(w, 14)
}
let liveRaf = 0
function liveLoop() {
    if (liveRaf) return
    const loop = () => {
        const H = vh(); let any = false
        document.querySelectorAll<HTMLElement>(".vf-develop").forEach((el: any) => { const r = el.getBoundingClientRect(); if (r.top < H && r.bottom > 0) any = true })
        document.querySelectorAll<HTMLElement>(".vf-develop-hover").forEach((el: any) => {
            const st = el.__vfh; if (!st || !st.f) return
            const r = el.getBoundingClientRect(); if (!(r.top < H && r.bottom > 0)) return
            any = true
            if (Math.abs(st.goal - st.p) < 0.004 && st.goal < 1) { const v = Math.min(st.goal + 0.06 * Math.sin(performance.now() / 900 + (st.ph || 0)), living(st) * st.goal / 0.72 * 0.72 + (1 - living(st)) * 0); st.f.set(Math.max(0.4, v)) }
        })
        if (any) tickAll()
        liveRaf = requestAnimationFrame(loop)
    }
    liveRaf = requestAnimationFrame(loop)
}
let hovRaf = 0
function kickHover() {
    if (hovRaf) return
    const loop = () => {
        let busy = false
        document.querySelectorAll<HTMLElement>(".vf-develop-hover").forEach((el: any) => {
            const st = el.__vfh; if (!st || !st.f) return
            const np = st.p + (st.goal - st.p) * 0.09
            if (Math.abs(st.goal - np) > 0.003) busy = true; st.p = Math.abs(st.goal - np) > 0.003 ? np : st.goal
            if (st.p >= 0.995) { if (st.on) { el.style.filter = ""; st.on = false } } else { if (!st.on) { el.style.filter = `url(#${st.f.id})`; st.on = true } st.f.set(st.p) }
        })
        hovRaf = busy ? requestAnimationFrame(loop) : 0
    }
    hovRaf = requestAnimationFrame(loop)
}
let dipRaf = 0
function kickDip() { if (dipRaf) return; const loop = () => { tickAll(); const any = Array.from(document.querySelectorAll<HTMLElement>(".vf-develop")).some((e: any) => e.__vfv && e.__vfv.dip); dipRaf = any ? requestAnimationFrame(loop) : 0 }; dipRaf = requestAnimationFrame(loop) }
function tickAll() {
    const H = vh()
    document.querySelectorAll<HTMLElement>(".vf-decode").forEach((el) => {
        const st: any = (el as any).__vfd || ((el as any).__vfd = {})
        if (!st.bound) { st.bound = true; el.addEventListener("pointerenter", () => { const now = performance.now(); if (!st.last || now - st.last > 1200) { st.last = now; scramble(el) } }) }
        if (!st.seen) { const r = el.getBoundingClientRect(); if (r.top < H * 0.88 && r.bottom > 0 && r.width > 0) { st.seen = true; st.last = performance.now(); if (!reduced()) scramble(el) } }
    })
    document.querySelectorAll<HTMLElement>(".vf-develop-hover").forEach((el) => {
        if (reduced()) return
        const st: any = (el as any).__vfh || ((el as any).__vfh = { p: 0.72, goal: 0.72 })
        if (!st.bound) { st.bound = true; el.addEventListener("pointerenter", () => { st.goal = 1; kickHover() }); el.addEventListener("pointerleave", () => { st.goal = 0.72; kickHover() }) }
        if (!st.f) { st.f = makeFilter(); el.style.filter = `url(#${st.f.id})`; st.on = true; st.f.set(st.p) }
    })
    document.querySelectorAll<HTMLElement>(".vf-develop").forEach((el) => {
        if (reduced()) return
        const st: any = (el as any).__vfv || ((el as any).__vfv = {})
        const r = el.getBoundingClientRect()
        if (r.width === 0) return
        let p = Math.max(0, Math.min(1, (H * 0.95 - r.top) / (H * 0.4)))
        if (!st.bound) { st.bound = true; el.addEventListener("pointerenter", () => { st.dip = performance.now(); kickDip() }) }
        if (st.dip) { const t = (performance.now() - st.dip) / 900; if (t >= 1) st.dip = 0; else p = Math.min(p, 0.55 + 0.45 * Math.pow(Math.abs(t * 2 - 1), 1.6)) }
        if (!st.f) { st.f = makeFilter() }
        if (p >= 0.995 && r.top < H && r.bottom > 0) p = Math.min(p, living(st))
        if (p >= 0.995) { if (st.on) { el.style.filter = ""; st.on = false } return }
        if (!st.on) { el.style.filter = `url(#${st.f.id})`; st.on = true }
        if (st.p === undefined || Math.abs(st.p - p) > 0.004) { st.f.set(p); st.p = p }
    })
}

export function startVfMotion() {
    if (S.started || typeof window === "undefined") return
    S.started = true
    const st = document.createElement("style"); st.id = "vf-motion-css"; st.textContent = CSS; document.head.appendChild(st)
    let queued = false
    const q = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; tickAll() }) }
    window.addEventListener("scroll", q, { passive: true }); window.addEventListener("resize", q)
    S.iv = setInterval(tickAll, 180); tickAll()
    if (!reduced()) liveLoop()
    // magnet
    window.addEventListener("pointermove", (e) => {
        document.querySelectorAll<HTMLElement>(".vf-magnet").forEach((el) => {
            const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2
            const dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy), R = Math.max(120, r.width)
            el.style.translate = d < R && !reduced() ? `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px` : "0px 0px"
        })
    }, { passive: true })
}

function useEngine() { React.useEffect(() => { startVfMotion() }, []) }
const cx = (a: any, b: string) => (a ? a + " " + b : b)

export function withDecode(Component: ComponentType<any>): ComponentType<any> {
    return function VfDecode(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-decode")} /> }
}
export function withDevelop(Component: ComponentType<any>): ComponentType<any> {
    return function VfDevelop(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-develop")} /> }
}
export function withRow(Component: ComponentType<any>): ComponentType<any> {
    return function VfRow(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-row")} /> }
}
export function withMagnet(Component: ComponentType<any>): ComponentType<any> {
    return function VfMagnet(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-magnet")} /> }
}
export function withRise(Component: ComponentType<any>): ComponentType<any> {
    return function VfRise(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-rise")} /> }
}
export function withDevelopHover(Component: ComponentType<any>): ComponentType<any> {
    return function VfDevelopHover(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-develop-hover")} /> }
}
export function withLog(Component: ComponentType<any>): ComponentType<any> {
    return function VfLog(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-log")} /> }
}
export function withLogRow(Component: ComponentType<any>): ComponentType<any> {
    return function VfLogRow(props: any) { useEngine(); return <Component {...props} className={cx(props.className, "vf-decode vf-inv")} /> }
}
