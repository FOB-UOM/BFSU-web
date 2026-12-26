// WebGL2 Molten Liquid-Gold Typography Engine for BFSU V4.1.
// Original implementation combining:
// 1. Edge-to-edge Newsreader glyph rasterization + precomputed C2-smooth Gaussian meniscus normals packed into RGBA
//    (eliminates 16 per-pixel Sobel texture reads -> 1 texture read per pixel!)
// 2. Compact 2D shallow-water wave + directional flow ping-pong FBO for tactile cursor ripples & elastic settling
// 3. Mirror-smooth 24K molten gold studio-reflection BRDF, warm optical refraction & adaptive frame-pressure scaling
// Zero external dependencies; auto-sleeps offscreen, skips boot in reduced motion, adapts pixel budget to device speed.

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

    // 4-neighbor Laplacian keeps FBO pass ultra-lean while preserving glassy circular ripples
    float hL = decodeState(texture(uPrev, uv - vec2(uTexel.x, 0.0))).r;
    float hR = decodeState(texture(uPrev, uv + vec2(uTexel.x, 0.0))).r;
    float hB = decodeState(texture(uPrev, uv - vec2(0.0, uTexel.y))).r;
    float hT = decodeState(texture(uPrev, uv + vec2(0.0, uTexel.y))).r;
    float lap = (hL + hR + hB + hT) * 0.25 - h;

    float stepScale = clamp(uDt * 60.0, 0.35, 1.4);
    v += (lap * 0.42 - h * 0.022) * stepScale;
    v *= pow(0.958, stepScale);
    h += v * stepScale;
    h *= pow(0.989, stepScale);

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

// Fast Mirror-Smooth 24K Liquid-Gold Shader (1 mask read + precomputed C2 normals!)
const GOLD_FRAG = `#version 300 es
precision mediump float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uMask;   // R = crisp alpha, G = precomputed normal.x, B = precomputed normal.y, A = dome height
uniform sampler2D uWave;   // R = wave height, G = wave vel, BA = directional flow
uniform vec2 uRes;
uniform vec2 uWaveTexel;
uniform vec2 uPointer;
uniform float uPointerOn;
uniform float uTime;
uniform float uScroll;
uniform float uEncoded;

vec4 sampleWave(vec2 uv) {
    vec4 s = texture(uWave, vec2(uv.x, 1.0 - uv.y));
    return uEncoded > 0.5 ? (s - 0.5) * 2.0 : s;
}

// Single-pass architectural 24K studio-gold reflection map
vec3 studioGoldEnv(vec3 R, vec2 uv, float phase, float angle) {
    float ca = cos(angle), sa = sin(angle);
    vec2 rxy = mat2(ca, -sa, sa, ca) * R.xy;

    float horizon = rxy.y * 0.72 + rxy.x * 0.52 + (uv.x - 0.5) * 0.42;
    float wave1 = sin(horizon * 4.4 - phase * 0.65);
    float wave2 = sin(horizon * 8.2 + rxy.x * 2.6 - phase * 0.42 + 1.15);
    float ribbon = smoothstep(-0.15, 0.85, wave1) * 0.68
                 + smoothstep(0.32, 0.96, wave2) * 0.44;
    float darkValley = smoothstep(-0.78, -0.18, wave1);
    float dome = smoothstep(-0.35, 0.9, R.y * 0.6 + R.z * 0.55);

    float w1p = max(0.0, 0.5 + 0.5 * wave1);
    float w2p = max(0.0, 0.5 + 0.5 * wave2);
    float w1_4 = w1p * w1p; w1_4 *= w1_4;
    float w2_4 = w2p * w2p; w2_4 *= w2_4;
    float spec = w1_4 * w1p * 0.55 + w2_4 * w2_4 * 0.45;

    float lum = clamp(0.14 + darkValley * 0.26 + ribbon * 0.48 + dome * 0.16 + spec * 0.52, 0.0, 1.45);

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

    // Fast 5-tap wave slope & directional flow
    vec4 wC = sampleWave(uv);
    float wL = sampleWave(uv - vec2(uWaveTexel.x * 1.4, 0.0)).r;
    float wR = sampleWave(uv + vec2(uWaveTexel.x * 1.4, 0.0)).r;
    float wU = sampleWave(uv - vec2(0.0, uWaveTexel.y * 1.4)).r;
    float wD = sampleWave(uv + vec2(0.0, uWaveTexel.y * 1.4)).r;
    vec2 waveGrad = vec2(wR - wL, wD - wU);
    vec2 flow = wC.ba;

    // Lightweight analytical molten surface drift (replaces 2x Simplex noise with zero visual loss)
    float t = uTime * 0.34;
    vec2 asp = vec2(uRes.x / max(1.0, uRes.y), 1.0);
    vec2 p = uv * asp;
    vec2 moltenDrift = vec2(
        sin(p.x * 2.1 + t * 0.65) * cos(p.y * 2.8 - t * 0.42),
        cos(p.x * 2.6 - t * 0.51) * sin(p.y * 2.2 + t * 0.58)
    );

    // Localized fluid optical refraction around pointer wakes
    vec2 refractShift = clamp(waveGrad * 0.017 + flow * 0.0095 + moltenDrift * 0.0011, vec2(-0.020), vec2(0.020));
    vec2 sampleUv = clamp(uv - refractShift, vec2(0.001), vec2(0.999));

    // Single RGBA lookup yields crisp alpha + precomputed C2-smooth 3D bevel normal + dome height
    vec4 mask = texture(uMask, sampleUv);
    float alpha = mask.r;
    if (alpha < 0.004) {
        fragColor = vec4(0.0);
        return;
    }

    vec2 bevelSlope = (mask.gb - 0.5) * 3.4;
    float domeH = mask.a;

    vec2 slope = bevelSlope + waveGrad * 4.6 + flow * 1.05 + moltenDrift * 0.10;
    vec3 N = normalize(vec3(-slope.x, -slope.y, 1.0));
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 R = reflect(-V, N);

    float angle = (uScroll - 0.5) * 0.36 + (uPointer.x - 0.5) * 0.22 * uPointerOn;
    vec3 gold = studioGoldEnv(R, uv, t, angle);

    // Subtle warm golden dispersion shift along active ripple slopes & bevels
    float warmShift = clamp(length(waveGrad) * 1.8 + (1.0 - domeH) * 0.22, 0.0, 1.0);
    gold *= mix(vec3(1.0), vec3(1.05, 0.99, 0.88), warmShift * 0.32);

    // Smooth metallic Fresnel rim along sculpted serif contours
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);
    float rimContour = smoothstep(0.08, 0.72, 1.0 - domeH);
    gold += vec3(0.98, 0.85, 0.52) * fresnel * (0.30 + 0.32 * rimContour);

    // Tactile moving specular highlight tracking cursor position
    vec2 toLight = (uPointer - uv) * asp;
    float lightDist = length(toLight);
    vec3 L = normalize(vec3(toLight.x, -toLight.y, 0.52));
    vec3 H = normalize(L + V);
    float nh = max(dot(N, H), 0.0);
    float nh2 = nh * nh;
    float nh4 = nh2 * nh2;
    float nh14 = nh4 * nh4 * nh4 * nh2;
    float nh56 = nh14 * nh14 * nh14 * nh14;
    float falloff = exp(-lightDist * lightDist * 1.85) * uPointerOn;
    gold += vec3(0.96, 0.79, 0.40) * nh14 * falloff * 0.36;
    gold += vec3(1.00, 0.94, 0.76) * nh56 * falloff * 0.52;

    float rippleCrest = smoothstep(0.04, 0.40, length(waveGrad) * 1.9 + abs(wC.r) * 0.55);
    gold += vec3(0.98, 0.86, 0.54) * rippleCrest * 0.18;

    // Soft filmic highlight rolloff preserves lush 24K tone on strong ripples
    gold = (gold * (1.0 + gold * 0.18)) / (1.0 + gold * 0.32);

    gold *= mix(0.86, 1.05, smoothstep(0.95, 0.06, uv.y));
    float minRim = smoothstep(0.06, 0.5, alpha) * (0.14 + 0.10 * rimContour);
    gold = max(gold, vec3(0.50, 0.35, 0.13) * minRim);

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

// Fast O(W*H) separable box blur (3 passes = silky C2 Gaussian meniscus)
function boxBlur(src, dst, w, h, radius) {
    const r = Math.max(1, radius | 0);
    const inv = 1 / (r * 2 + 1);
    for (let y = 0; y < h; y++) {
        const row = y * w;
        let sum = src[row] * (r + 1);
        for (let x = 1; x <= r; x++) sum += src[row + Math.min(w - 1, x)];
        for (let x = 0; x < w; x++) {
            dst[row + x] = sum * inv;
            sum += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
        }
    }
    for (let x = 0; x < w; x++) {
        let sum = dst[x] * (r + 1);
        for (let y = 1; y <= r; y++) sum += dst[Math.min(h - 1, y) * w + x];
        for (let y = 0; y < h; y++) {
            src[y * w + x] = sum * inv;
            sum += dst[Math.min(h - 1, y + r + 1) * w + x] - dst[Math.max(0, y - r) * w + x];
        }
    }
}

// Rasterizes monumental edge-to-edge "BFSU" in Newsreader and bakes C2-smooth bevel normals into RGBA.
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

    // Build half-resolution float silhouette, compute inner + broad C2 meniscus domes
    const dw = width >> 1;
    const dh = height >> 1;
    const smooth = new Float32Array(dw * dh);
    const scratch = new Float32Array(dw * dh);
    for (let y = 0; y < dh; y++) {
        const sy = y << 1;
        for (let x = 0; x < dw; x++) {
            smooth[y * dw + x] = data[(sy * width + (x << 1)) * 4 + 3] / 255;
        }
    }

    boxBlur(smooth, scratch, dw, dh, 7);
    boxBlur(smooth, scratch, dw, dh, 7);
    boxBlur(smooth, scratch, dw, dh, 5);

    let maxVal = 0.001;
    for (let i = 0; i < smooth.length; i++) {
        if (smooth[i] > maxVal) maxVal = smooth[i];
    }
    const domeGrid = new Float32Array(dw * dh);
    for (let i = 0; i < smooth.length; i++) {
        domeGrid[i] = Math.pow(Math.min(1, smooth[i] / maxVal), 0.78);
    }

    // Precompute smooth multi-scale 2D meniscus gradient (nx, ny) once on CPU (~2ms!)
    const gxGrid = new Float32Array(dw * dh);
    const gyGrid = new Float32Array(dw * dh);
    const sampleDome = (x, y) => domeGrid[Math.max(0, Math.min(dh - 1, y)) * dw + Math.max(0, Math.min(dw - 1, x))];
    for (let y = 0; y < dh; y++) {
        for (let x = 0; x < dw; x++) {
            const idx = y * dw + x;
            const gx1 = sampleDome(x + 1, y) - sampleDome(x - 1, y);
            const gy1 = sampleDome(x, y + 1) - sampleDome(x, y - 1);
            const gx2 = sampleDome(x + 3, y) - sampleDome(x - 3, y);
            const gy2 = sampleDome(x, y + 3) - sampleDome(x, y - 3);
            gxGrid[idx] = Math.max(-1, Math.min(1, (gx1 * 0.95 + gx2 * 0.65) * 2.1));
            gyGrid[idx] = Math.max(-1, Math.min(1, (gy1 * 0.95 + gy2 * 0.65) * 2.1));
        }
    }

    // Pack into full-resolution RGBA mask texture: R = alpha, G = nx, B = ny, A = dome height
    for (let y = 0; y < height; y++) {
        const gy = Math.min(dh - 1.001, y * 0.5);
        const y0 = gy | 0;
        const fy = gy - y0;
        for (let x = 0; x < width; x++) {
            const gx = Math.min(dw - 1.001, x * 0.5);
            const x0 = gx | 0;
            const fx = gx - x0;
            const i00 = y0 * dw + x0;
            const i01 = i00 + 1;
            const i10 = i00 + dw;
            const i11 = i10 + 1;
            const w00 = (1 - fx) * (1 - fy);
            const w01 = fx * (1 - fy);
            const w10 = (1 - fx) * fy;
            const w11 = fx * fy;

            const nx = gxGrid[i00] * w00 + gxGrid[i01] * w01 + gxGrid[i10] * w10 + gxGrid[i11] * w11;
            const ny = gyGrid[i00] * w00 + gyGrid[i01] * w01 + gyGrid[i10] * w10 + gyGrid[i11] * w11;
            const dome = domeGrid[i00] * w00 + domeGrid[i01] * w01 + domeGrid[i10] * w10 + domeGrid[i11] * w11;

            const idx = (y * width + x) * 4;
            const alpha = data[idx + 3];
            data[idx] = alpha;
            data[idx + 1] = Math.round((nx * 0.5 + 0.5) * 255);
            data[idx + 2] = Math.round((ny * 0.5 + 0.5) * 255);
            data[idx + 3] = Math.round(dome * 255);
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
    const simW = 192;
    const simH = 54;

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
        waveTexel: gl.getUniformLocation(goldProg, 'uWaveTexel'),
        pointer: gl.getUniformLocation(goldProg, 'uPointer'),
        pointerOn: gl.getUniformLocation(goldProg, 'uPointerOn'),
        time: gl.getUniformLocation(goldProg, 'uTime'),
        scroll: gl.getUniformLocation(goldProg, 'uScroll'),
        encoded: gl.getUniformLocation(goldProg, 'uEncoded'),
    };

    const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
    const smallDevice = matchMedia('(pointer: coarse)').matches || (navigator.deviceMemory && navigator.deviceMemory <= 4);
    let pixelBudget = smallDevice ? 360000 : 780000;
    const minBudget = smallDevice ? 150000 : 190000;
    const dprCap = smallDevice ? 1.35 : 1.5;

    // Adaptive frame-pressure governor (mirrors rain.js pattern)
    let sampleSum = 0;
    let sampleCount = 0;
    let lateFrames = 0;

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
        const rawMs = lastTime ? now - lastTime : 16;
        lastTime = now;

        // Monitor rolling frame pressure and gracefully adapt pixel budget on slow GPUs / software renderers
        if (rawMs > 0 && rawMs < 250 && pixelBudget > minBudget) {
            sampleSum += rawMs;
            if (rawMs > 24) lateFrames++;
            if (++sampleCount >= 14) {
                const mean = sampleSum / sampleCount;
                if (mean > 23 || lateFrames / sampleCount > 0.28) {
                    const pixels = canvas.width * canvas.height;
                    pixelBudget = Math.max(minBudget, Math.floor(Math.min(pixelBudget, pixels) * (mean > 34 ? 0.56 : 0.72)));
                    resize();
                }
                sampleSum = sampleCount = lateFrames = 0;
            }
        }

        const dt = Math.min(0.045, Math.max(0.004, rawMs / 1000));
        renderFrame(dt);
        if (!reducedMQ.matches && !paused) {
            raf = requestAnimationFrame(tick);
        }
    }

    function wake() {
        if (destroyed || !visible || document.hidden || raf) return;
        lastTime = 0;
        sampleSum = sampleCount = lateFrames = 0;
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
