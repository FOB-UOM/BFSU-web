// WebGL2 Molten Liquid-Gold Typography Engine for BFSU V4.0.
// Original implementation combining:
// 1. High-resolution Newsreader glyph rasterization fitted edge-to-edge + C2-smooth Gaussian meniscus heightfield
// 2. Compact 2D shallow-water wave + directional flow ping-pong FBO for tactile cursor ripples & elastic settling
// 3. Mirror-smooth 24K molten gold studio-reflection BRDF, warm optical refraction & Fresnel rim brilliance
// Zero external dependencies; auto-sleeps offscreen, degrades gracefully on 8-bit FBOs or no-WebGL.

const VERT = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    vUv = vec2(p.x, 1.0 - p.y);
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// Viscous shallow-water wave & directional flow simulation pass: (height, velocity, flowX, flowY).
const WAVE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPrev;
uniform vec2 uTexel;
uniform vec2 uSegA;
uniform vec2 uSegB;
uniform vec2 uVel;
uniform vec2 uAspect;
uniform float uImpulse;
uniform float uRadius;
uniform float uDt;
uniform float uEncoded;

vec4 decodeState(vec4 s) {
    return uEncoded > 0.5 ? (s - 0.5) * 2.0 : s;
}
vec4 encodeState(vec4 s) {
    return uEncoded > 0.5 ? clamp(s * 0.5 + 0.5, 0.0, 1.0) : clamp(s, -2.5, 2.5);
}

void main() {
    vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
    vec4 c = decodeState(texture(uPrev, uv));
    float h = c.r;
    float v = c.g;
    vec2 flow = c.ba;

    // 8-neighbor isotropic Laplacian for glassy circular liquid-metal waves
    float hL  = decodeState(texture(uPrev, uv - vec2(uTexel.x, 0.0))).r;
    float hR  = decodeState(texture(uPrev, uv + vec2(uTexel.x, 0.0))).r;
    float hB  = decodeState(texture(uPrev, uv - vec2(0.0, uTexel.y))).r;
    float hT  = decodeState(texture(uPrev, uv + vec2(0.0, uTexel.y))).r;
    float hTL = decodeState(texture(uPrev, uv + vec2(-uTexel.x, uTexel.y))).r;
    float hTR = decodeState(texture(uPrev, uv + vec2(uTexel.x, uTexel.y))).r;
    float hBL = decodeState(texture(uPrev, uv + vec2(-uTexel.x, -uTexel.y))).r;
    float hBR = decodeState(texture(uPrev, uv + vec2(uTexel.x, -uTexel.y))).r;
    float avg = (hL + hR + hB + hT) * 0.2 + (hTL + hTR + hBL + hBR) * 0.05;
    float lap = avg - h;

    // Heavy molten-gold surface tension: broad elastic waves that settle smoothly to mirror calm
    float stepScale = clamp(uDt * 60.0, 0.35, 1.4);
    v += (lap * 0.42 - h * 0.022) * stepScale;
    v *= pow(0.958, stepScale);
    h += v * stepScale;
    h *= pow(0.989, stepScale);

    // Advect & decay directional flow wake (flip Y from top-down pointer to bottom-up FBO)
    vec2 backUv = clamp(uv - vec2(flow.x, -flow.y) * uTexel * 2.2 * stepScale, vec2(0.0), vec2(1.0));
    vec2 advFlow = decodeState(texture(uPrev, backUv)).ba;
    flow = mix(flow, advFlow, 0.48) * pow(0.942, stepScale);

    if (uImpulse > 0.001) {
        vec2 p = vUv * uAspect;
        vec2 a = uSegA * uAspect;
        vec2 b = uSegB * uAspect;
        vec2 ab = b - a;
        float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
        vec2 closest = a + ab * t;
        float d = length(p - closest);
        float r = max(0.02, uRadius);
        float g = exp(-(d * d) / (r * r));
        float rim = exp(-pow((d - r * 0.78) / (r * 0.58), 2.0));
        v += (-0.42 * g + 0.18 * rim) * uImpulse;
        flow += uVel * g * 0.85;
    }

    float edgeFade = smoothstep(0.0, 0.04, uv.x) * smoothstep(0.0, 0.04, 1.0 - uv.x)
                   * smoothstep(0.0, 0.07, uv.y) * smoothstep(0.0, 0.07, 1.0 - uv.y);
    h *= mix(0.85, 1.0, edgeFade);
    v *= mix(0.85, 1.0, edgeFade);
    flow *= mix(0.86, 1.0, edgeFade);

    fragColor = encodeState(vec4(h, v, flow));
}`;

// Mirror-Smooth 24K Liquid-Gold Surface & Optical Refraction Shader
const GOLD_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uMask;   // R = crisp glyph alpha, G = C2-smooth meniscus dome, B = broad soft bevel
uniform sampler2D uWave;   // R = wave height, G = wave vel, BA = directional flow
uniform vec2 uRes;
uniform vec2 uMaskTexel;
uniform vec2 uWaveTexel;
uniform vec2 uPointer;
uniform float uPointerOn;
uniform float uTime;
uniform float uScroll;
uniform float uEncoded;

// Compact 2D Simplex noise for gentle, broad molten surface drift
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
}

vec4 sampleWave(vec2 uv) {
    vec4 s = texture(uWave, vec2(uv.x, 1.0 - uv.y));
    return uEncoded > 0.5 ? (s - 0.5) * 2.0 : s;
}

// Smooth Sobel gradient on the C2 meniscus heightfield — zero quantization noise
vec2 maskBevelGrad(vec2 uv, float spread) {
    vec2 t = uMaskTexel * spread;
    float tl = texture(uMask, uv + vec2(-t.x, -t.y)).g;
    float tc = texture(uMask, uv + vec2( 0.0, -t.y)).g;
    float tr = texture(uMask, uv + vec2( t.x, -t.y)).g;
    float ml = texture(uMask, uv + vec2(-t.x,  0.0)).g;
    float mr = texture(uMask, uv + vec2( t.x,  0.0)).g;
    float bl = texture(uMask, uv + vec2(-t.x,  t.y)).g;
    float bc = texture(uMask, uv + vec2( 0.0,  t.y)).g;
    float br = texture(uMask, uv + vec2( t.x,  t.y)).g;
    float gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
    float gy = (bl + 2.0 * bc + br) - (tl + 2.0 * tc + tr);
    return vec2(gx, gy) * 0.25;
}

// Lush architectural studio-gold environment map (broad mirror bands, zero harsh aliasing)
vec3 studioGoldEnv(vec3 R, vec2 uv, float phase, float angle) {
    float ca = cos(angle), sa = sin(angle);
    vec2 rxy = mat2(ca, -sa, sa, ca) * R.xy;

    // Continuous smooth studio reflection horizon + sweeping luxury softbox ribbons
    float horizon = rxy.y * 0.72 + rxy.x * 0.52 + (uv.x - 0.5) * 0.42;
    float wave1 = sin(horizon * 4.4 - phase * 0.65);
    float wave2 = sin(horizon * 8.2 + rxy.x * 2.6 - phase * 0.42 + 1.15);
    float ribbon = smoothstep(-0.15, 0.85, wave1) * 0.68
                 + smoothstep(0.32, 0.96, wave2) * 0.44;

    // Sculpted dark obsidian studio reflection strip (gives liquid metal true depth & mirror contrast)
    float darkValley = smoothstep(-0.78, -0.18, wave1);

    // Broad warm overhead studio dome
    float dome = smoothstep(-0.35, 0.9, R.y * 0.6 + R.z * 0.55);
    float spec = pow(max(0.0, 0.5 + 0.5 * wave1), 5.0) * 0.55
               + pow(max(0.0, 0.5 + 0.5 * wave2), 8.0) * 0.45;

    float lum = clamp(0.14 + darkValley * 0.26 + ribbon * 0.48 + dome * 0.16 + spec * 0.52, 0.0, 1.45);

    // Authentic 24K liquid-gold spectral ramp (pure warm bronze -> rich gold -> champagne ivory)
    vec3 obsidianBronze = vec3(0.12, 0.078, 0.024);
    vec3 antiqueGold    = vec3(0.56, 0.38, 0.12);
    vec3 pureGold       = vec3(0.87, 0.67, 0.27);
    vec3 champagne      = vec3(0.99, 0.91, 0.69);
    vec3 incandescent   = vec3(1.00, 0.98, 0.90);

    vec3 col = mix(obsidianBronze, antiqueGold, smoothstep(0.04, 0.36, lum));
    col = mix(col, pureGold, smoothstep(0.30, 0.70, lum));
    col = mix(col, champagne, smoothstep(0.68, 1.04, lum));
    col = mix(col, incandescent, smoothstep(1.02, 1.38, lum));
    return col;
}

void main() {
    vec2 uv = vUv;

    // Smoothly sample wave height & flow field
    vec4 wC = sampleWave(uv);
    float wL = sampleWave(uv - vec2(uWaveTexel.x * 1.4, 0.0)).r;
    float wR = sampleWave(uv + vec2(uWaveTexel.x * 1.4, 0.0)).r;
    float wU = sampleWave(uv - vec2(0.0, uWaveTexel.y * 1.4)).r;
    float wD = sampleWave(uv + vec2(0.0, uWaveTexel.y * 1.4)).r;
    vec2 waveGrad = vec2(wR - wL, wD - wU);
    vec2 flow = wC.ba;

    // Slow, velvety molten drift across the full wordmark
    float t = uTime * 0.34;
    vec2 asp = vec2(uRes.x / max(1.0, uRes.y), 1.0);
    float nA = snoise(uv * asp * 0.85 + vec2(t * 0.26, -t * 0.14));
    float nB = snoise(uv * asp * 1.55 - vec2(t * 0.18, t * 0.21));
    vec2 moltenDrift = vec2(nA, nB);

    // Localized liquid optical refraction around cursor wakes (bounded to keep BFSU crystal-clear)
    vec2 refractShift = clamp(waveGrad * 0.017 + flow * 0.0095 + moltenDrift * 0.0011, vec2(-0.020), vec2(0.020));
    vec2 sampleUv = clamp(uv - refractShift, vec2(0.001), vec2(0.999));

    vec3 mask = texture(uMask, sampleUv).rgb;
    float alpha = mask.r;
    if (alpha < 0.004) {
        fragColor = vec4(0.0);
        return;
    }

    // Velvety 3D bevel normal (inner meniscus + broader crown curvature) + liquid cursor waves
    vec2 bevelInner = maskBevelGrad(sampleUv, 2.2);
    vec2 bevelBroad = maskBevelGrad(sampleUv, 5.5);
    vec2 bevelSlope = bevelInner * 1.35 + bevelBroad * 1.15;

    vec2 slope = bevelSlope + waveGrad * 4.6 + flow * 1.05 + moltenDrift * 0.12;
    vec3 N = normalize(vec3(-slope.x, -slope.y, 1.0));
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 R = reflect(-V, N);

    // Scroll-responsive & pointer-responsive reflection sweep angle
    float angle = (uScroll - 0.5) * 0.36 + (uPointer.x - 0.5) * 0.22 * uPointerOn;

    // Warm golden optical sheen (amber-to-champagne shift along wave crests — zero green chromatic noise!)
    vec3 goldBase = studioGoldEnv(R, uv, t, angle);
    float warmShift = clamp(length(waveGrad) * 1.8 + (1.0 - mask.g) * 0.25, 0.0, 1.0);
    vec3 goldRefract = studioGoldEnv(normalize(R + vec3(0.08 * warmShift, -0.04 * warmShift, 0.0)), uv, t + 0.12, angle);
    vec3 gold = mix(goldBase, goldRefract * vec3(1.04, 0.98, 0.88), 0.32 * warmShift);

    // Smooth metallic Fresnel rim along sculpted serif contours
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);
    float rimContour = smoothstep(0.08, 0.72, 1.0 - mask.g);
    gold += vec3(0.98, 0.85, 0.52) * fresnel * (0.30 + 0.32 * rimContour);

    // Tactile moving specular highlight tracking cursor position
    vec2 toLight = (uPointer - uv) * asp;
    float lightDist = length(toLight);
    vec3 L = normalize(vec3(toLight.x, -toLight.y, 0.52));
    vec3 H = normalize(L + V);
    float specBroad = pow(max(dot(N, H), 0.0), 14.0);
    float specPeak  = pow(max(dot(N, H), 0.0), 64.0);
    float falloff = exp(-lightDist * lightDist * 1.85) * uPointerOn;
    gold += vec3(0.96, 0.79, 0.40) * specBroad * falloff * 0.36;
    gold += vec3(1.00, 0.94, 0.76) * specPeak  * falloff * 0.52;

    // Gentle molten shimmer right on active fluid ripple crests
    float rippleCrest = smoothstep(0.04, 0.40, length(waveGrad) * 1.9 + abs(wC.r) * 0.55);
    gold += vec3(0.98, 0.86, 0.54) * rippleCrest * 0.18;

    // Soft filmic highlight rolloff keeps specular waves rich 24K gold without clipping white
    gold = (gold * (1.0 + gold * 0.18)) / (1.0 + gold * 0.32);

    // Subtle sculptural vertical weight & silhouette lift on darkest obsidian ground
    gold *= mix(0.86, 1.05, smoothstep(0.95, 0.06, uv.y));
    float minRim = smoothstep(0.06, 0.5, alpha) * (0.14 + 0.10 * rimContour);
    gold = max(gold, vec3(0.50, 0.35, 0.13) * minRim);

    // Micro-dither eliminates 8-bit banding on smooth obsidian-gold transitions
    float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    gold = clamp(gold + dither, 0.0, 1.0);

    fragColor = vec4(gold * alpha, alpha);
}`;

function compileShader(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        const msg = gl.getShaderInfoLog(s);
        gl.deleteShader(s);
        throw new Error('Shader compile failed: ' + msg);
    }
    return s;
}

function linkProgram(gl, vSrc, fSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fSrc);
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        const msg = gl.getProgramInfoLog(p);
        gl.deleteProgram(p);
        throw new Error('Program link failed: ' + msg);
    }
    return p;
}

// Fast O(W*H) separable box blur (3 passes = silky C2 Gaussian surface — zero medial-axis crinkles)
function boxBlur(src, dst, w, h, radius) {
    const r = Math.max(1, radius | 0);
    const win = r * 2 + 1;
    const inv = 1 / win;
    // Horizontal pass: src -> dst
    for (let y = 0; y < h; y++) {
        const row = y * w;
        let sum = src[row] * (r + 1);
        for (let x = 1; x <= r; x++) sum += src[row + Math.min(w - 1, x)];
        for (let x = 0; x < w; x++) {
            dst[row + x] = sum * inv;
            const addX = Math.min(w - 1, x + r + 1);
            const subX = Math.max(0, x - r);
            sum += src[row + addX] - src[row + subX];
        }
    }
    // Vertical pass: dst -> src
    for (let x = 0; x < w; x++) {
        let sum = dst[x] * (r + 1);
        for (let y = 1; y <= r; y++) sum += dst[Math.min(h - 1, y) * w + x];
        for (let y = 0; y < h; y++) {
            src[y * w + x] = sum * inv;
            const addY = Math.min(h - 1, y + r + 1);
            const subY = Math.max(0, y - r);
            sum += dst[addY * w + x] - dst[subY * w + x];
        }
    }
}

// Rasterizes monumental edge-to-edge "BFSU" in Newsreader and builds a velvety C2-smooth meniscus dome.
function buildWordmarkMask(text = 'BFSU', width = 1280, height = 390) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'alphabetic';

    const chars = text.split('');
    const fontFor = (px) => `400 ${px}px Newsreader, Georgia, serif`;

    // Measure at reference size 200px, with monumental architectural tracking (+0.055em)
    // so BFSU commands ~93% of the full footer width without losing editorial poise.
    const refPx = 200;
    const measureAt = (px) => {
        ctx.font = fontFor(px);
        const tracking = px * 0.055;
        let total = 0;
        let ascent = px * 0.72;
        let descent = px * 0.05;
        for (let i = 0; i < chars.length; i++) {
            const m = ctx.measureText(chars[i]);
            total += m.width + (i < chars.length - 1 ? tracking : 0);
            if (m.actualBoundingBoxAscent) ascent = Math.max(ascent, m.actualBoundingBoxAscent);
            if (m.actualBoundingBoxDescent) descent = Math.max(descent, m.actualBoundingBoxDescent);
        }
        return { total, tracking, ascent, descent };
    };

    const ref = measureAt(refPx);
    const scaleW = (width * 0.94) / Math.max(1, ref.total);
    const scaleH = (height * 0.86) / Math.max(1, ref.ascent + ref.descent);
    const fontSize = Math.round(refPx * Math.min(scaleW, scaleH));
    const m = measureAt(fontSize);

    ctx.font = fontFor(fontSize);
    ctx.textAlign = 'left';
    let cursorX = (width - m.total) * 0.5;
    const glyphH = m.ascent + m.descent;
    const baselineY = (height - glyphH) * 0.5 + m.ascent;
    for (let i = 0; i < chars.length; i++) {
        ctx.fillText(chars[i], cursorX, baselineY);
        cursorX += ctx.measureText(chars[i]).width + m.tracking;
    }

    const img = ctx.getImageData(0, 0, width, height);
    const data = img.data;

    // Build half-resolution float silhouette (640x170), apply 3-pass Gaussian blur for velvety meniscus dome
    const dw = width >> 1;
    const dh = height >> 1;
    const smooth = new Float32Array(dw * dh);
    const scratch = new Float32Array(dw * dh);
    for (let y = 0; y < dh; y++) {
        const sy = y << 1;
        for (let x = 0; x < dw; x++) {
            const sx = x << 1;
            smooth[y * dw + x] = data[(sy * width + sx) * 4 + 3] / 255;
        }
    }

    // 3 passes of separable box blur = smooth Gaussian liquid meniscus (~4ms total)
    boxBlur(smooth, scratch, dw, dh, 7);
    boxBlur(smooth, scratch, dw, dh, 7);
    boxBlur(smooth, scratch, dw, dh, 5);

    // Normalize interior dome height to [0, 1] with smooth S-curve crown
    let maxVal = 0.001;
    for (let i = 0; i < smooth.length; i++) {
        if (smooth[i] > maxVal) maxVal = smooth[i];
    }

    for (let y = 0; y < height; y++) {
        const gy = Math.min(dh - 1.001, y * 0.5);
        const y0 = gy | 0;
        const fy = gy - y0;
        for (let x = 0; x < width; x++) {
            const gx = Math.min(dw - 1.001, x * 0.5);
            const x0 = gx | 0;
            const fx = gx - x0;
            const i00 = y0 * dw + x0;
            const b =
                (smooth[i00] * (1 - fx) + smooth[i00 + 1] * fx) * (1 - fy) +
                (smooth[i00 + dw] * (1 - fx) + smooth[i00 + dw + 1] * fx) * fy;

            const idx = (y * width + x) * 4;
            const alpha = data[idx + 3];
            const norm = Math.min(1, b / maxVal);
            // Smooth liquid meniscus height stored in G (and broad contour in B)
            const dome = Math.pow(norm, 0.78);
            data[idx] = alpha;
            data[idx + 1] = Math.round(dome * 255);
            data[idx + 2] = Math.round(norm * 255);
            data[idx + 3] = 255;
        }
    }

    return { width, height, data };
}

export function createLiquidGoldWordmark(canvas, host, { text = 'BFSU', onReady, onLoss } = {}) {
    const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: true,
        powerPreference: 'default',
    });
    if (!gl) return null;

    let waveProg, goldProg;
    try {
        waveProg = linkProgram(gl, VERT, WAVE_FRAG);
        goldProg = linkProgram(gl, VERT, GOLD_FRAG);
    } catch {
        return null;
    }

    const hasFloat = Boolean(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    const encoded = hasFloat ? 0 : 1;
    const simW = 224;
    const simH = 60;

    function createTarget(w, h) {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        const internal = hasFloat ? gl.RGBA16F : gl.RGBA8;
        const type = hasFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
        gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, gl.RGBA, type, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.viewport(0, 0, w, h);
        gl.clearColor(encoded ? 0.5 : 0, encoded ? 0.5 : 0, encoded ? 0.5 : 0, encoded ? 0.5 : 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        return { tex, fbo, w, h };
    }

    let readBuf = createTarget(simW, simH);
    let writeBuf = createTarget(simW, simH);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const maskData = buildWordmarkMask(text, 1280, 390);
    if (!maskData) return null;

    const maskTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, maskTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, maskData.width, maskData.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, maskData.data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const wU = {
        prev: gl.getUniformLocation(waveProg, 'uPrev'),
        texel: gl.getUniformLocation(waveProg, 'uTexel'),
        segA: gl.getUniformLocation(waveProg, 'uSegA'),
        segB: gl.getUniformLocation(waveProg, 'uSegB'),
        vel: gl.getUniformLocation(waveProg, 'uVel'),
        aspect: gl.getUniformLocation(waveProg, 'uAspect'),
        impulse: gl.getUniformLocation(waveProg, 'uImpulse'),
        radius: gl.getUniformLocation(waveProg, 'uRadius'),
        dt: gl.getUniformLocation(waveProg, 'uDt'),
        encoded: gl.getUniformLocation(waveProg, 'uEncoded'),
    };
    const gU = {
        mask: gl.getUniformLocation(goldProg, 'uMask'),
        wave: gl.getUniformLocation(goldProg, 'uWave'),
        res: gl.getUniformLocation(goldProg, 'uRes'),
        maskTexel: gl.getUniformLocation(goldProg, 'uMaskTexel'),
        waveTexel: gl.getUniformLocation(goldProg, 'uWaveTexel'),
        pointer: gl.getUniformLocation(goldProg, 'uPointer'),
        pointerOn: gl.getUniformLocation(goldProg, 'uPointerOn'),
        time: gl.getUniformLocation(goldProg, 'uTime'),
        scroll: gl.getUniformLocation(goldProg, 'uScroll'),
        encoded: gl.getUniformLocation(goldProg, 'uEncoded'),
    };

    const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
    const smallDevice = matchMedia('(pointer: coarse)').matches || (navigator.deviceMemory && navigator.deviceMemory <= 4);
    const pixelBudget = smallDevice ? 500000 : 1150000;
    const dprCap = smallDevice ? 1.4 : 1.75;

    let visible = false;
    let paused = false;
    let destroyed = false;
    let raf = 0;
    let lastTime = 0;
    let elapsed = 2.6;
    let scrollProg = 0.5;

    let pointerX = 0.5;
    let pointerY = 0.5;
    let smoothPx = 0.5;
    let smoothPy = 0.5;
    let pointerActive = 0;
    let pointerTarget = 0;
    let pendingSplat = null;
    let prevPointer = null;
    let hasNotifiedReady = false;

    function resize() {
        if (destroyed || gl.isContextLost()) return;
        const cw = host.clientWidth || 1;
        const ch = host.clientHeight || 1;
        const dpr = Math.min(window.devicePixelRatio || 1, dprCap, Math.sqrt(pixelBudget / Math.max(1, cw * ch)));
        const pw = Math.max(2, Math.round(cw * dpr));
        const ph = Math.max(2, Math.round(ch * dpr));
        if (canvas.width !== pw || canvas.height !== ph) {
            canvas.width = pw;
            canvas.height = ph;
        }
    }

    function computeScrollProgress() {
        const r = host.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        scrollProg = Math.max(0, Math.min(1, (vh - r.top) / Math.max(1, vh * 0.72)));
    }

    function renderFrame(dt) {
        if (destroyed || gl.isContextLost()) return;
        resize();
        computeScrollProgress();

        const staticMode = reducedMQ.matches || paused;
        if (!staticMode) {
            elapsed += dt;
            const k = 1 - Math.exp(-dt * 7.0);
            smoothPx += (pointerX - smoothPx) * k;
            smoothPy += (pointerY - smoothPy) * k;
            pointerActive += (pointerTarget - pointerActive) * (1 - Math.exp(-dt * 4.8));

            const aspect = (canvas.width || 1) / Math.max(1, canvas.height || 1);
            gl.disable(gl.BLEND);
            gl.useProgram(waveProg);
            gl.bindFramebuffer(gl.FRAMEBUFFER, writeBuf.fbo);
            gl.viewport(0, 0, simW, simH);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, readBuf.tex);
            gl.uniform1i(wU.prev, 0);
            gl.uniform2f(wU.texel, 1 / simW, 1 / simH);
            gl.uniform2f(wU.aspect, aspect, 1);
            gl.uniform1f(wU.dt, dt);
            gl.uniform1f(wU.encoded, encoded);

            if (pendingSplat) {
                gl.uniform2f(wU.segA, pendingSplat.ax, pendingSplat.ay);
                gl.uniform2f(wU.segB, pendingSplat.bx, pendingSplat.by);
                gl.uniform2f(wU.vel, pendingSplat.vx, pendingSplat.vy);
                gl.uniform1f(wU.impulse, pendingSplat.strength);
                gl.uniform1f(wU.radius, pendingSplat.radius);
                pendingSplat = null;
            } else {
                gl.uniform2f(wU.segA, 0, 0);
                gl.uniform2f(wU.segB, 0, 0);
                gl.uniform2f(wU.vel, 0, 0);
                gl.uniform1f(wU.impulse, 0);
                gl.uniform1f(wU.radius, 0.16);
            }
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            const tmp = readBuf;
            readBuf = writeBuf;
            writeBuf = tmp;
        }

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(goldProg);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, maskTex);
        gl.uniform1i(gU.mask, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, readBuf.tex);
        gl.uniform1i(gU.wave, 1);

        gl.uniform2f(gU.res, canvas.width, canvas.height);
        gl.uniform2f(gU.maskTexel, 1 / maskData.width, 1 / maskData.height);
        gl.uniform2f(gU.waveTexel, 1 / simW, 1 / simH);
        gl.uniform2f(gU.pointer, smoothPx, smoothPy);
        gl.uniform1f(gU.pointerOn, staticMode ? 0 : pointerActive);
        gl.uniform1f(gU.time, elapsed);
        gl.uniform1f(gU.scroll, scrollProg);
        gl.uniform1f(gU.encoded, encoded);

        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (!hasNotifiedReady) {
            hasNotifiedReady = true;
            onReady?.();
        }
    }

    function tick(now) {
        raf = 0;
        if (destroyed || !visible || document.hidden) return;
        const dt = lastTime ? Math.min(0.045, Math.max(0.004, (now - lastTime) / 1000)) : 0.016;
        lastTime = now;
        renderFrame(dt);
        if (!reducedMQ.matches && !paused) {
            raf = requestAnimationFrame(tick);
        }
    }

    function wake() {
        if (destroyed || !visible || document.hidden || raf) return;
        lastTime = 0;
        raf = requestAnimationFrame(tick);
    }

    function stop() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        lastTime = 0;
    }

    function onPointer(e) {
        if (reducedMQ.matches || paused || !visible) return;
        const r = host.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        const ny = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
        const [ax, ay] = prevPointer || [nx, ny];
        const dx = nx - ax;
        const dy = ny - ay;
        const dist = Math.hypot(dx * (r.width / r.height), dy);
        const speed = Math.min(2.4, dist * 15 + (e.type === 'pointerdown' ? 1.05 : 0.14));

        pointerX = nx;
        pointerY = ny;
        pointerTarget = 1;
        pendingSplat = {
            ax,
            ay,
            bx: nx,
            by: ny,
            vx: Math.max(-1.5, Math.min(1.5, dx * 20)),
            vy: Math.max(-1.5, Math.min(1.5, dy * 20)),
            strength: Math.min(1.15, 0.24 + speed * 0.38),
            radius: e.pointerType === 'touch' ? 0.24 : 0.175,
        };
        prevPointer = [nx, ny];
        wake();
    }

    function onLeave() {
        pointerTarget = 0;
        prevPointer = null;
    }

    function onContextLost(e) {
        e.preventDefault();
        stop();
        onLoss?.();
    }

    const io = new IntersectionObserver(
        (entries) => {
            visible = entries.some((entry) => entry.isIntersecting);
            if (visible) {
                if (!reducedMQ.matches && !paused && !hasNotifiedReady) {
                    pendingSplat = { ax: 0.15, ay: 0.52, bx: 0.85, by: 0.48, vx: 0.3, vy: -0.04, strength: 0.28, radius: 0.24 };
                }
                wake();
            } else {
                stop();
            }
        },
        { rootMargin: '180px' }
    );
    io.observe(host);

    const ro = new ResizeObserver(() => {
        resize();
        if (visible) wake();
    });
    ro.observe(host);

    const onVisibility = () => (document.hidden ? stop() : wake());
    const onMotionChange = () => {
        if (reducedMQ.matches) {
            stop();
            renderFrame(0);
        } else {
            wake();
        }
    };

    document.addEventListener('visibilitychange', onVisibility);
    reducedMQ.addEventListener('change', onMotionChange);
    host.addEventListener('pointermove', onPointer, { passive: true });
    host.addEventListener('pointerdown', onPointer, { passive: true });
    host.addEventListener('pointerleave', onLeave, { passive: true });
    host.addEventListener('pointercancel', onLeave, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);

    resize();

    return {
        setPaused(value) {
            paused = Boolean(value);
            if (paused) {
                stop();
                if (visible) renderFrame(0);
            } else {
                wake();
            }
        },
        destroy() {
            destroyed = true;
            stop();
            io.disconnect();
            ro.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
            reducedMQ.removeEventListener('change', onMotionChange);
            host.removeEventListener('pointermove', onPointer);
            host.removeEventListener('pointerdown', onPointer);
            host.removeEventListener('pointerleave', onLeave);
            host.removeEventListener('pointercancel', onLeave);
            canvas.removeEventListener('webglcontextlost', onContextLost);
            if (!gl.isContextLost()) {
                gl.deleteTexture(maskTex);
                gl.deleteTexture(readBuf.tex);
                gl.deleteFramebuffer(readBuf.fbo);
                gl.deleteTexture(writeBuf.tex);
                gl.deleteFramebuffer(writeBuf.fbo);
                gl.deleteProgram(waveProg);
                gl.deleteProgram(goldProg);
                gl.getExtension('WEBGL_lose_context')?.loseContext();
            }
        },
    };
}
