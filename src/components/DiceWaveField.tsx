// Dice Wave Field — Originkit
// Using component defaults.

"use client"

import * as React from "react"
import { useEffect, useRef } from "react"

/* ---------------------------------------------------------------- constants */

const DPR_MIN = 1.5
const DPR_CAP = 2
const MAX_PULSES = 12
const MAX_SIDE = 0.68
const AXIS_REACH = Math.SQRT2 / 2
const HALF_DIAG = Math.sqrt(3) / 2
const RING_SPACING_CELLS = 16
const TRAVEL_CELLS_PER_SEC_AT_50 = 9
const FLIP_SECONDS = 0.5
const MAX_LIVE_RINGS = 10
const FOG_NEAR_FRAC = 0.35
const FOG_FAR_MUL = 1.02
const CLOCK_WRAP = 3600
const LIGHT_DIR: [number, number, number] = [-0.34, 0.72, 0.6]

/* ------------------------------------------------------------------ shaders */

const VERT = `
precision highp float;
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;

#define MAX_PULSES 12
#define MAX_CELLS 14
#define MARCH 20
#define HALF_PI 1.5707963

uniform vec2  uRes;       
uniform float uTanHalf;   
uniform float uCamDist;   
uniform float uTilt;      
uniform float uSide;      
uniform float uTime;      
uniform float uTravel;    
uniform float uFlipRate;  
uniform float uBaseQ;     
uniform vec4  uPulse[MAX_PULSES]; 
uniform vec3  uBase;
uniform vec3  uAccent;
uniform float uAccentMix; 
uniform vec2  uFog;       
uniform vec3  uLight;

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float pipSphere(vec3 p, float h) {
    vec3 a3 = abs(p);
    float mx = max(a3.x, max(a3.y, a3.z));
    vec2 q2; float val;
    if (mx == a3.x)      { q2 = p.yz; val = p.x > 0.0 ? 1.0 : 6.0; }
    else if (mx == a3.y) { q2 = p.xz; val = p.y > 0.0 ? 2.0 : 5.0; }
    else                 { q2 = p.xy; val = p.z > 0.0 ? 3.0 : 4.0; }

    float a  = uSide * 0.27;   
    float pr = uSide * 0.105;  
    float pd = 1e5;

    if (val < 1.5 || (val > 2.5 && val < 3.5) || (val > 4.5 && val < 5.5))
        pd = min(pd, length(q2));
    if (val > 1.5 && val < 3.5)
        pd = min(pd, min(length(q2 - vec2(a, a)), length(q2 + vec2(a, a))));
    if (val > 3.5)
        pd = min(pd, length(abs(q2) - vec2(a, a)));
    if (val > 5.5)
        pd = min(pd, length(abs(q2) - vec2(a, 0.0)));

    float cz = h + pr - uSide * 0.05; 
    return length(vec2(pd, mx - cz)) - pr;
}

float sdBody(vec3 p) {
    float h = uSide * 0.5;
    float r = uSide * 0.13;
    vec3 q = abs(p) - (vec3(h) - r);
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float sdDie(vec3 p) {
    float h = uSide * 0.5;
    return max(sdBody(p), -pipSphere(p, h));
}

vec3 rotA(vec3 p, vec3 a, float ang) {
    float s = sin(ang), c = cos(ang);
    return p * c + cross(a, p) * s + a * dot(a, p) * (1.0 - c);
}

void cellRot(vec2 cell, out vec3 ax, out float ang) {
    float h1 = hash21(cell + 11.7);
    float h2 = hash21(cell - 3.1);
    ax = h1 < 0.38 ? vec3(1.0, 0.0, 0.0)
       : h1 < 0.76 ? vec3(0.0, 1.0, 0.0)
                   : vec3(0.0, 0.0, 1.0);
    ax *= h2 < 0.5 ? -1.0 : 1.0;

    vec2 c = cell + 0.5;
    float sum = 0.0;
    for (int i = 0; i < MAX_PULSES; i++) {
        vec4 pu = uPulse[i];
        float arrive = pu.z + length(c - pu.xy) / uTravel;
        float e = clamp((uTime - arrive) * uFlipRate, 0.0, 1.0);
        sum += pu.w * (e * e * (3.0 - 2.0 * e));
    }
    ang = HALF_PI * (uBaseQ + sum);
}

vec3 dieNormal(vec3 p) {
    vec2 k = vec2(1.0, -1.0);
    float e = uSide * 0.004;
    return normalize(k.xyy * sdDie(p + k.xyy * e) +
                     k.yyx * sdDie(p + k.yyx * e) +
                     k.yxy * sdDie(p + k.yxy * e) +
                     k.xxx * sdDie(p + k.xxx * e));
}

void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

    float st = sin(uTilt), ct = cos(uTilt);
    vec3 R = vec3(1.0, 0.0, 0.0);
    vec3 F = vec3(0.0,  st, -ct);   
    vec3 U = vec3(0.0,  ct,  st);   
    vec3 ro = vec3(0.0, -uCamDist * st, uCamDist * ct);
    vec3 rd = normalize(uv.x * R + uv.y * U + (0.5 / uTanHalf) * F);

    vec3 col = vec3(0.0);
    float alpha = 0.0;

    float hz = uSide * 0.70711 + 0.002;
    if (rd.z < -1e-3) {
        float t0 = max((hz - ro.z) / rd.z, 0.0);
        float t1 = (-hz - ro.z) / rd.z;
        float tEnd = min(t1, uFog.y);

        if (tEnd > t0) {
            vec2 pos = (ro + rd * t0).xy;
            vec2 cell = floor(pos);
            vec2 sgn = vec2(rd.x >= 0.0 ? 1.0 : -1.0, rd.y >= 0.0 ? 1.0 : -1.0);
            vec2 tDelta = 1.0 / max(abs(rd.xy), vec2(1e-6));
            vec2 bound = cell + max(sgn, 0.0);
            vec2 tMaxV = t0 + (bound - pos) * sgn * tDelta;

            float tCur = t0;
            float hitT = -1.0;
            vec3 hitN = vec3(0.0);
            vec3 hitAlbedo = vec3(0.0);

            for (int i = 0; i < MAX_CELLS; i++) {
                float tNext = min(min(tMaxV.x, tMaxV.y), tEnd);

                vec3 cc = vec3(cell + 0.5, 0.0);
                vec3 oc = ro - cc;
                float bRad = uSide * 0.86603;
                float b = dot(oc, rd);
                float cq = dot(oc, oc) - bRad * bRad;
                float disc = b * b - cq;

                if (disc > 0.0) {
                    float sq = sqrt(disc);
                    float sNear = -b - sq;
                    float sFar  = -b + sq;
                    if (sFar > tCur && sNear < tNext) {
                        vec3 ax; float ang;
                        cellRot(cell, ax, ang);

                        vec3 lo = rotA(ro - cc, ax, -ang);
                        vec3 ld = rotA(rd, ax, -ang);

                        float h = uSide * 0.5 + 0.002;
                        vec3 idl = 1.0 / max(abs(ld), vec3(1e-6)) *
                                   vec3(ld.x >= 0.0 ? 1.0 : -1.0,
                                        ld.y >= 0.0 ? 1.0 : -1.0,
                                        ld.z >= 0.0 ? 1.0 : -1.0);
                        vec3 ta = (-vec3(h) - lo) * idl;
                        vec3 tb = ( vec3(h) - lo) * idl;
                        vec3 t1v = min(ta, tb);
                        vec3 t2v = max(ta, tb);
                        float tn = max(max(t1v.x, t1v.y), t1v.z);
                        float tf = min(min(t2v.x, t2v.y), t2v.z);

                        float ts = max(max(tn, tCur), 0.0);
                        float te = min(min(tf, tNext), tEnd);

                        if (tf > tn && te > ts) {
                            float t = ts;
                            for (int s = 0; s < MARCH; s++) {
                                vec3 p = lo + ld * t;
                                float d = sdDie(p);
                                if (d < 0.0012) {
                                    vec3 n = rotA(dieNormal(p), ax, ang);
                                    float pipMask =
                                        step(sdBody(p), -pipSphere(p, uSide * 0.5));

                                    float hc = hash21(cell + 71.3);
                                    vec3 body = hc < uAccentMix ? uAccent : uBase;
                                    float lum = dot(body, vec3(0.299, 0.587, 0.114));
                                    vec3 pipCol = lum > 0.45
                                        ? body * 0.12
                                        : min(body + vec3(0.72), vec3(1.0));

                                    hitAlbedo = mix(body, pipCol, pipMask);
                                    hitN = n;
                                    hitT = t;
                                    break;
                                }
                                t += d;
                                if (t > te) break;
                            }
                        }
                    }
                }

                if (hitT > 0.0) break;
                if (tNext >= tEnd) break;

                if (tMaxV.x < tMaxV.y) {
                    cell.x += sgn.x; tCur = tMaxV.x; tMaxV.x += tDelta.x;
                } else {
                    cell.y += sgn.y; tCur = tMaxV.y; tMaxV.y += tDelta.y;
                }
            }

            if (hitT > 0.0) {
                vec3 n = hitN;
                float ndl = max(dot(n, uLight), 0.0);
                float amb = 0.26 + 0.20 * max(n.z, 0.0);
                col = hitAlbedo * (amb + 0.86 * ndl);
                vec3 hv = normalize(uLight - rd);
                col += vec3(1.0) * pow(max(dot(n, hv), 0.0), 46.0) * 0.30;
                alpha = 1.0 - smoothstep(uFog.x, uFog.y, hitT);
            }
        }
    }

    gl_FragColor = vec4(col * alpha, alpha);
}
`

/* ------------------------------------------------------------------- helpers */

function parseColor(input: string): [number, number, number] {
    if (!input) return [0, 0, 0]
    const s = input.trim()
    const fn = s.match(/rgba?\(([^)]+)\)/i)
    if (fn) {
        const p = fn[1].split(",").map((v) => parseFloat(v.trim()))
        return [(p[0] || 0) / 255, (p[1] || 0) / 255, (p[2] || 0) / 255]
    }
    let h = s.replace("#", "")
    if (h.length === 3 || h.length === 4)
        h = h.split("").map((c) => c + c).join("")
    h = h.padEnd(6, "0")
    return [
        parseInt(h.slice(0, 2), 16) / 255,
        parseInt(h.slice(2, 4), 16) / 255,
        parseInt(h.slice(4, 6), 16) / 255,
    ]
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
        console.warn("DiceWaveField shader:", gl.getShaderInfoLog(sh))
    return sh
}

function linkProg(gl: WebGLRenderingContext, vs: string, fs: string) {
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, vs))
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, fs))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
        console.warn("DiceWaveField link:", gl.getProgramInfoLog(prog))
    return prog
}

/* --------------------------------------------------------------------- props */

interface WaveGroup {
    travel?: number
    turns?: number
}

const WAVE_DEFAULTS: Required<WaveGroup> = { travel: 50, turns: 1 }

interface DiceWaveFieldProps {
    background?: string
    baseColor?: string
    accentColor?: string
    accentMix?: number
    glow?: string
    density?: number
    dieSize?: number
    speed?: number
    distance?: number
    tilt?: number
    wave?: WaveGroup
    damping?: number
    width?: number
    height?: number
    style?: React.CSSProperties
}

/* ----------------------------------------------------------------- component */

export default function DiceWaveField(props: DiceWaveFieldProps) {
    const {
        background = "transparent",
        baseColor = "#EDEDED",
        accentColor = "#6c5ce7",
        accentMix = 27,
        glow = "rgba(255,255,255,0.07)",
        density = 20,
        dieSize = 100,
        speed = 50,
        distance = 22,
        tilt = 45,
        wave,
        damping = 100,
        style,
    } = props

    const w: Required<WaveGroup> = { ...WAVE_DEFAULTS, ...(wave || {}) }

    const hostRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)

    const live = useRef({
        baseColor, accentColor, accentMix, density, dieSize,
        speed, distance, tilt, travel: w.travel, turns: w.turns, damping,
    })
    live.current = {
        baseColor, accentColor, accentMix, density, dieSize,
        speed, distance, tilt, travel: w.travel, turns: w.turns, damping,
    }

    useEffect(() => {
        const host = hostRef.current
        const canvas = canvasRef.current
        if (!host || !canvas) return

        const gl = canvas.getContext("webgl", {
            alpha: true,
            antialias: false,
            premultipliedAlpha: true,
            depth: false,
        }) as WebGLRenderingContext | null
        if (!gl) return

        const prog = linkProg(gl, VERT, FRAG)
        gl.useProgram(prog)

        const aPos = gl.getAttribLocation(prog, "aPos")
        const U = (n: string) => gl.getUniformLocation(prog, n)
        const u = {
            res: U("uRes"), tanHalf: U("uTanHalf"), camDist: U("uCamDist"),
            tilt: U("uTilt"), side: U("uSide"), time: U("uTime"),
            travel: U("uTravel"), flipRate: U("uFlipRate"), baseQ: U("uBaseQ"),
            pulse: U("uPulse[0]"),
            base: U("uBase"), accent: U("uAccent"), accentMix: U("uAccentMix"),
            fog: U("uFog"), light: U("uLight"),
        }

        const tri = gl.createBuffer()!
        gl.bindBuffer(gl.ARRAY_BUFFER, tri)
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 3, -1, -1, 3]),
            gl.STATIC_DRAW
        )
        gl.enableVertexAttribArray(aPos)
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

        gl.disable(gl.DEPTH_TEST)
        gl.enable(gl.BLEND)
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

        let cssW = 0, cssH = 0, dpr = 1
        const resize = () => {
            dpr = Math.min(Math.max(window.devicePixelRatio || 1, DPR_MIN), DPR_CAP)
            cssW = canvas.clientWidth || host.clientWidth || 1
            cssH = canvas.clientHeight || host.clientHeight || 1
            const wpx = Math.max(1, Math.round(cssW * dpr))
            const hpx = Math.max(1, Math.round(cssH * dpr))
            if (canvas.width !== wpx || canvas.height !== hpx) {
                canvas.width = wpx
                canvas.height = hpx
            }
            gl.viewport(0, 0, wpx, hpx)
        }
        resize()
        const ro = new ResizeObserver(resize)
        ro.observe(canvas)

        const pulseBuf = new Float32Array(MAX_PULSES * 4)
        const pulses: { x: number; y: number; t: number; turns: number }[] = []
        let bankedQ = 0

        const ptr = { x: 0, y: 0, has: false }
        const originC = { x: 0, y: 0 }

        const cam = {
            tanHalf: 0.3, dist: 22, st: 0, ct: 1,
        }

        const planeT = (uvx: number, uvy: number): number | null => {
            const fl = 0.5 / cam.tanHalf
            let dy = uvy * cam.ct + fl * cam.st
            let dz = uvy * cam.st - fl * cam.ct
            const L = Math.sqrt(uvx * uvx + dy * dy + dz * dz) || 1
            dz /= L
            if (dz > -1e-4) return null
            return -(cam.dist * cam.ct) / dz
        }

        const screenToField = (mx: number, my: number): [number, number] => {
            const wpx = canvas.width, hpx = canvas.height
            if (hpx <= 0) return [0, 0]
            const uvx = (mx * dpr - 0.5 * wpx) / hpx
            const uvy = (0.5 * hpx - my * dpr) / hpx
            const fl = 0.5 / cam.tanHalf
            let dx = uvx
            let dy = uvy * cam.ct + fl * cam.st
            let dz = uvy * cam.st - fl * cam.ct
            const L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1
            dx /= L; dy /= L; dz /= L
            const oz = cam.dist * cam.ct
            const oy = -cam.dist * cam.st
            if (dz > -1e-4) return [originC.x, originC.y]
            const t = -oz / dz
            return [t * dx, oy + t * dy]
        }

        let raf = 0
        let last = performance.now()
        let sceneT = 0
        let lastEmit = -Infinity
        let idleT = 0

        const frame = (now: number) => {
            raf = requestAnimationFrame(frame)
            const dtReal = Math.min((now - last) / 1000, 0.05)
            last = now
            if (cssW <= 0 || cssH <= 0) { resize(); return }

            const L = live.current
            const dt = dtReal * (L.speed / 50)
            sceneT += dt
            if (sceneT > CLOCK_WRAP) {
                sceneT -= CLOCK_WRAP
                lastEmit -= CLOCK_WRAP
                for (const p of pulses) p.t -= CLOCK_WRAP
            }

            cam.dist = L.distance
            cam.tanHalf = Math.min(
                Math.max(L.density / (2 * Math.max(L.distance, 1)), 0.06),
                1.1
            )
            const tiltRad = (L.tilt * Math.PI) / 180
            cam.st = Math.sin(tiltRad)
            cam.ct = Math.cos(tiltRad)

            const aspect = cssW / Math.max(cssH, 1)
            let tMin = Infinity, tMax = 0
            for (const [ux, uy] of [
                [-0.5 * aspect, -0.5], [0.5 * aspect, -0.5],
                [-0.5 * aspect, 0.5], [0.5 * aspect, 0.5], [0, 0],
            ]) {
                const t = planeT(ux, uy)
                if (t === null) continue
                tMin = Math.min(tMin, t)
                tMax = Math.max(tMax, t)
            }
            if (!isFinite(tMin) || tMax <= tMin) {
                tMin = L.distance
                tMax = L.distance * 3
            }
            tMax = Math.min(tMax, L.distance * 8)
            const fogNear = tMin + FOG_NEAR_FRAC * (tMax - tMin)
            const fogFar = tMax * FOG_FAR_MUL
            const travel = Math.max(
                (L.travel / 50) * TRAVEL_CELLS_PER_SEC_AT_50,
                0.05
            )

            idleT += dtReal
            let tx: number, ty: number
            if (ptr.has) {
                const p = screenToField(ptr.x, ptr.y)
                tx = p[0]; ty = p[1]
            } else {
                const rad = L.density * 0.22
                tx = Math.sin(idleT * 0.21) * rad
                ty = Math.cos(idleT * 0.147) * rad * 0.6
            }
            const k = 1 - Math.exp(-(L.damping / 100) * 12 * dtReal)
            originC.x += (tx - originC.x) * k
            originC.y += (ty - originC.y) * k

            const retireR = fogFar + Math.hypot(originC.x, originC.y) + 6
            const flightDone = retireR / travel + FLIP_SECONDS
            for (let i = pulses.length - 1; i >= 0; i--) {
                const p = pulses[i]
                if (sceneT - p.t > flightDone) {
                    bankedQ = (bankedQ + p.turns) % 4
                    pulses.splice(i, 1)
                }
            }

            const spacing = Math.max(RING_SPACING_CELLS, retireR / MAX_LIVE_RINGS)
            if (L.speed > 0 && (sceneT - lastEmit) * travel >= spacing) {
                if (pulses.length < MAX_PULSES)
                    pulses.push({
                        x: originC.x, y: originC.y,
                        t: sceneT, turns: L.turns,
                    })
                lastEmit = sceneT
            }

            for (let i = 0; i < MAX_PULSES; i++) {
                const p = pulses[i]
                if (p) {
                    pulseBuf[i * 4] = p.x
                    pulseBuf[i * 4 + 1] = p.y
                    pulseBuf[i * 4 + 2] = p.t
                    pulseBuf[i * 4 + 3] = p.turns
                } else {
                    pulseBuf[i * 4] = 0
                    pulseBuf[i * 4 + 1] = 0
                    pulseBuf[i * 4 + 2] = sceneT + 1e6 
                    pulseBuf[i * 4 + 3] = 0
                }
            }

            const [br, bg, bb] = parseColor(L.baseColor)
            const [ar, ag, ab] = parseColor(L.accentColor)
            const side = MAX_SIDE * Math.min(Math.max(L.dieSize, 1), 100) / 100

            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)

            gl.uniform2f(u.res, canvas.width, canvas.height)
            gl.uniform1f(u.tanHalf, cam.tanHalf)
            gl.uniform1f(u.camDist, cam.dist)
            gl.uniform1f(u.tilt, tiltRad)
            gl.uniform1f(u.side, side)
            gl.uniform1f(u.time, sceneT)
            gl.uniform1f(u.travel, travel)
            gl.uniform1f(u.flipRate, 1 / FLIP_SECONDS)
            gl.uniform1f(u.baseQ, bankedQ)
            gl.uniform4fv(u.pulse, pulseBuf)
            gl.uniform3f(u.base, br, bg, bb)
            gl.uniform3f(u.accent, ar, ag, ab)
            gl.uniform1f(u.accentMix, Math.min(Math.max(L.accentMix, 0), 100) / 100)
            gl.uniform2f(u.fog, fogNear, fogFar)
            gl.uniform3f(u.light, LIGHT_DIR[0], LIGHT_DIR[1], LIGHT_DIR[2])

            gl.drawArrays(gl.TRIANGLES, 0, 3)
        }
        raf = requestAnimationFrame(frame)

        const onMove = (e: PointerEvent) => {
            const r = host.getBoundingClientRect()
            const scale = r.width > 0 ? host.clientWidth / r.width : 1
            ptr.x = (e.clientX - r.left) * scale
            ptr.y = (e.clientY - r.top) * scale
            ptr.has = true
        }
        const onLeave = () => { ptr.has = false }
        const onDown = (e: PointerEvent) => {
            onMove(e)
            if (pulses.length < MAX_PULSES)
                pulses.push({
                    x: originC.x, y: originC.y,
                    t: sceneT, turns: live.current.turns * 2,
                })
        }

        host.addEventListener("pointermove", onMove)
        host.addEventListener("pointerdown", onDown)
        host.addEventListener("pointerleave", onLeave)
        window.addEventListener("pointerup", onLeave)

        return () => {
            cancelAnimationFrame(raf)
            ro.disconnect()
            host.removeEventListener("pointermove", onMove)
            host.removeEventListener("pointerdown", onDown)
            host.removeEventListener("pointerleave", onLeave)
            window.removeEventListener("pointerup", onLeave)
        }
    }, [])

    return (
        <div
            ref={hostRef}
            style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: -1,
                overflow: "hidden",
                background: background === "transparent" ? "transparent" : `radial-gradient(68% 54% at 50% 46%, ${glow} 0%, transparent 72%), ${background}`,
                ...style,
            }}
        >
            <canvas
                ref={canvasRef}
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    display: "block",
                }}
            />
        </div>
    )
}
