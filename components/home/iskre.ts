export const W = 1914;
export const H = 1507;
export const RISE = 1.35;

type RGB = [number, number, number];
type Kind = {
  burn: number; snap: number; fall: number; slow: number;
  life: number; sink: number; share: number; spark: number; tail: number; pistil: number; crack: number;
  star: RGB; tip: RGB; hot: RGB; mid: RGB; cool: RGB;
};

export const KINDS: Kind[] = [
  { burn: 3.5, snap: 15, fall: 62, slow: 1.1, life: 2.3, sink: 24, share: 1, spark: 0.5, tail: 0.34, pistil: 0, crack: 0,
    star: [1, 0.7, 0.34], tip: [1, 0.52, 0.18], hot: [1, 0.64, 0.27], mid: [1, 0.4, 0.09], cool: [0.62, 0.13, 0.02] },
  { burn: 2.15, snap: 34, fall: 44, slow: 1.3, life: 0.8, sink: 18, share: 0.8, spark: 0.35, tail: 0.17, pistil: 0.22, crack: 0,
    star: [1, 0.11, 0.09], tip: [1, 0.36, 0.2], hot: [1, 0.22, 0.1], mid: [0.9, 0.14, 0.05], cool: [0.4, 0.04, 0.01] },
  { burn: 1.9, snap: 30, fall: 34, slow: 1.4, life: 1.25, sink: 16, share: 0.9, spark: 0.95, tail: 0.12, pistil: 0, crack: 1,
    star: [0.92, 0.95, 1], tip: [1, 0.97, 0.9], hot: [0.95, 0.93, 0.9], mid: [0.86, 0.74, 0.58], cool: [0.5, 0.26, 0.1] },
];

export type Burst = { x: number; y: number; r: number; kind: number; at: number; seed: number };

const PATH = `
uniform vec4 uView; uniform vec3 uC; uniform vec4 uM; uniform vec4 uS; uniform float uT; uniform float uPx; uniform mat3 uTurn;
vec2 path(vec3 d, float k, float t) {
  float g = log(1.0 + uM.y * t) / log(1.0 + uM.y * uM.x);
  float z = 1.0 / (1.0 - d.z * 0.17);
  vec2 p = d.xy * uC.z * k * g * z;
  p.y += uM.z * (t - (1.0 - exp(-uM.w * t)) / uM.w);
  p.x += 5.0 * t;
  return uC.xy + p;
}
vec4 place(vec2 p) { vec2 q = (p - uView.xy) / uView.zw; return vec4(q.x * 2.0 - 1.0, 1.0 - q.y * 2.0, 0.0, 1.0); }
`;

const DOT_V = `
attribute vec4 aD; attribute vec4 aE;
uniform vec4 uL; uniform vec4 uX; uniform vec3 uStar; uniform vec3 uTip; uniform vec3 uHot; uniform vec3 uMid; uniform vec3 uCool; uniform float uPow;
varying vec3 vC; varying float vHead;
${PATH}
float hash(float n) { return fract(sin(n) * 43758.5453); }
void main() {
  gl_Position = vec4(3.0, 3.0, 0.0, 1.0); gl_PointSize = 1.0; vC = vec3(0.0); vHead = 0.0;
  bool rise = uX.w > 0.5;
  if (rise) {
    float head = aE.x < 0.0 ? 1.0 : 0.0;
    float te = head > 0.5 ? uT : aE.x * uS.x;
    float age = uT - te;
    if (age < 0.0 || te > uS.x) return;
    float q = clamp(te / uS.x, 0.0, 1.0), up = (1.0 - q) * (1.0 - q);
    vec2 p = vec2(uC.x + (uS.z - 0.5) * 64.0 * up + sin(te * 21.0 + uS.z * 9.0) * 1.1, uC.y + (1077.0 - uC.y) * up);
    float life = 0.22 + 0.75 * aE.y * aE.y;
    float x = age / life;
    if (x > 1.0) return;
    float e = 1.0 - exp(-5.0 * age);
    p += vec2((aE.z - 0.5) * 11.0 * e + 4.0 * age, 26.0 * age * age + (aE.w - 0.5) * 10.0 * e);
    float dim = mix(1.0, 0.45, q);
    float on = head > 0.5 ? 1.5 : pow(1.0 - x, 1.7) * 0.75 * (0.5 + 0.5 * hash(floor(uT * 30.0) + aE.y * 91.0));
    vC = mix(vec3(1.0, 0.76, 0.44), vec3(0.9, 0.3, 0.06), x) * on * dim * uPow;
    vHead = head;
    gl_Position = place(p);
    gl_PointSize = (head > 0.5 ? 5.0 : 2.0) * uPx;
    return;
  }
  vec3 d = uTurn * aD.xyz;
  float inner = step(aD.w, uX.x);
  float k = mix(0.9 + 0.17 * fract(aD.w * 57.0), 0.4 + 0.07 * fract(aD.w * 31.0), inner);
  float burn = uM.x * (0.76 + 0.24 * fract(aD.w * 131.0));
  float near = 0.86 + 0.14 * d.z;
  if (aE.x < 0.0) {
    if (uT > burn) return;
    float left = 1.0 - uT / burn;
    float beat = left < 0.3 ? 0.45 + 0.85 * step(0.42, hash(floor(uT * 26.0) + aD.w * 77.0)) : 1.0;
    vec3 c = mix(uTip, uStar, smoothstep(0.12, 0.62, left));
    c = mix(c, vec3(1.0, 0.72, 0.36), inner);
    c = mix(c, vec3(1.0, 0.95, 0.86), exp(-uT * 8.0));
    vC = c * (1.35 + 2.6 * exp(-uT * 7.0)) * smoothstep(0.0, 0.16, left) * beat * near * uPow;
    vHead = 1.0;
    gl_Position = place(path(d, k, uT));
    gl_PointSize = (5.6 + 2.6 * exp(-uT * 5.0)) * near * uPx;
    return;
  }
  if (aE.y > uL.z) return;
  float te = burn * pow(aE.x, 1.55);
  float r = aE.y / uL.z;
  float pop = uX.y * step(0.8, aE.x);
  float wait = pop * (0.04 + 0.62 * aE.z);
  if (pop > 0.5) te = burn;
  float age = uT - te - wait;
  if (age < 0.0) return;
  float life = uL.x * (0.22 + 0.95 * r * r + 0.22 * aE.w);
  if (pop > 0.5) life = 0.1 + 0.16 * r;
  float x = age / life;
  if (x > 1.0) return;
  vec2 p = path(d, k, te);
  vec2 v = (path(d, k, te + 0.02) - p) / 0.02;
  float e = 1.0 - exp(-6.0 * age);
  float a = aE.z * 6.283;
  vec2 dir = vec2(cos(a), sin(a)) * sqrt(aE.w);
  p += v * 0.035 * e + dir * (pop > 0.5 ? 15.0 * (1.0 - exp(-9.0 * (age + wait))) : 2.7 * e);
  p.y += uL.y * (age - (1.0 - exp(-3.0 * age)) / 3.0) * (0.7 + 0.6 * aE.w);
  p.x += age * (5.0 + 3.5 * sin(p.y * 0.021 + aD.w * 4.0));
  float f = hash(floor(uT * 22.0 + r * 9.0) + r * 311.0);
  float tw = mix(1.0, 0.18 + 1.5 * step(0.56, f), uL.w * smoothstep(0.12, 0.5, x));
  vec3 c = x < 0.42 ? mix(uHot, uMid, x / 0.42) : mix(uMid, uCool, (x - 0.42) / 0.58);
  c = mix(c, mix(vec3(1.0, 0.74, 0.4), vec3(0.8, 0.28, 0.06), x), inner);
  if (pop > 0.5) c = vec3(1.0, 0.95, 0.84) * 1.7;
  vC = c * pow(1.0 - x, 0.95) * tw * near * uPow * (pop > 0.5 ? 1.0 : 1.35);
  gl_Position = place(p);
  gl_PointSize = mix(2.5, 1.7, x) * near * uPx;
}`;

const MASK = `
uniform sampler2D uMask; uniform vec4 uView; uniform vec2 uCanvas;
float sky() { vec2 p = uView.xy + vec2(gl_FragCoord.x, uCanvas.y - gl_FragCoord.y) / uCanvas * uView.zw; return p.y > 1053.0 ? 0.0 : texture2D(uMask, p / vec2(1914.0, 1053.0)).a; }
`;

const DOT_F = `
precision highp float; varying vec3 vC; varying float vHead;
${MASK}void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q);
  if (r > 1.0) discard;
  float a = vHead > 0.5 ? exp(-r * 7.0) * 1.7 + 0.16 * (1.0 - r) * (1.0 - r) : 1.0 - r * r;
  vec3 c = (1.0 - exp(-vC * a * 1.55)) * sky();
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}`;

const LINE_V = `
attribute vec4 aD; attribute vec2 aE;
uniform vec4 uX; uniform vec3 uStar; uniform vec3 uTip; uniform vec3 uHot; uniform float uPow;
varying vec3 vC; varying float vS;
${PATH}
void main() {
  vec3 d = uTurn * aD.xyz;
  float inner = step(aD.w, uX.x);
  float k = mix(0.9 + 0.17 * fract(aD.w * 57.0), 0.4 + 0.07 * fract(aD.w * 31.0), inner);
  float burn = uM.x * (0.76 + 0.24 * fract(aD.w * 131.0));
  float left = 1.0 - uT / burn;
  if (left <= 0.0) { gl_Position = vec4(3.0, 3.0, 0.0, 1.0); vC = vec3(0.0); vS = 0.0; return; }
  float near = 0.86 + 0.14 * d.z;
  float len = min(uX.z * (1.0 + 1.3 * smoothstep(0.0, 1.2, uT)), uT * 0.8);
  float t = uT - aE.x * len;
  vec2 p = path(d, k, t);
  vec2 v = path(d, k, t + 0.006) - path(d, k, max(0.0, t - 0.006));
  vec2 n = vec2(-v.y, v.x) / max(length(v), 0.0001);
  p += n * aE.y * mix(1.9, 0.7, aE.x) * near * uS.w;
  vec3 c = mix(mix(uTip, uStar, smoothstep(0.12, 0.62, left)), uHot, aE.x);
  c = mix(c, vec3(1.0, 0.66, 0.3), inner);
  c = mix(c, vec3(1.0, 0.93, 0.8), exp(-uT * 7.0) * (1.0 - aE.x * 0.6));
  vC = c * pow(1.0 - aE.x, 1.1) * (1.25 + 1.5 * exp(-uT * 6.0)) * smoothstep(0.0, 0.2, left) * near * uPow;
  vS = aE.y;
  gl_Position = place(p);
}`;

const LINE_F = `
precision highp float; varying vec3 vC; varying float vS;
${MASK}void main() {
  vec3 c = (1.0 - exp(-vC * (1.0 - vS * vS) * 1.5)) * sky();
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}`;

const PUFF_V = `
attribute vec2 aP; uniform vec4 uView; uniform vec4 uB; varying vec2 vP;
void main() { vP = aP; vec2 q = (uB.xy + aP * uB.zw - uView.xy) / uView.zw; gl_Position = vec4(q.x * 2.0 - 1.0, 1.0 - q.y * 2.0, 0.0, 1.0); }`;

const PUFF_F = `
precision highp float; varying vec2 vP; uniform vec3 uTint; uniform vec3 uF; uniform float uSeed;
${MASK}float h(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  float r = length(vP);
  if (r > 1.0) discard;
  vec2 q = vP * 2.6 + uSeed;
  float s = n(q) * 0.52 + n(q * 2.1 + 7.0) * 0.28 + n(q * 4.3 + uF.z) * 0.2;
  float m = smoothstep(0.42, 0.74, s) * (1.0 - smoothstep(0.35, 1.0, r));
  float a = m * uF.x;
  float f = exp(-r * r * 26.0) * uF.y;
  vec3 c = (mix(uTint, vec3(dot(uTint, vec3(0.4))), 0.45) * 0.8 + vec3(0.1, 0.12, 0.19)) * a + vec3(1.0, 0.95, 0.85) * f;
  gl_FragColor = vec4(c, clamp(a + f * 0.6, 0.0, 1.0)) * sky();
}`;

const GLOW_V = `
attribute vec2 aP; uniform vec4 uView; varying vec2 vP;
void main() { vP = (uView.xy + (aP * 0.5 + 0.5) * uView.zw) / vec2(1914.0, 1507.0); gl_Position = vec4(aP.x, -aP.y, 0.0, 1.0); }`;

const GLOW_F = `
precision mediump float; varying vec2 vP; uniform sampler2D uA; uniform sampler2D uB2; uniform sampler2D uC2; uniform vec3 uK;
void main() {
  vec3 c = 1.0 - (1.0 - texture2D(uA, vP).rgb * uK.x) * (1.0 - texture2D(uB2, vP).rgb * uK.y) * (1.0 - texture2D(uC2, vP).rgb * uK.z);
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}`;

function rnd(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

type Prog = { p: WebGLProgram; u: (name: string) => WebGLUniformLocation | null };

function program(gl: WebGLRenderingContext, v: string, f: string): Prog | null {
  const p = gl.createProgram();
  if (!p) return null;
  for (const [type, src] of [[gl.VERTEX_SHADER, `precision highp float;${v}`], [gl.FRAGMENT_SHADER, f]] as const) {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  const quad = v === PUFF_V || v === GLOW_V;
  gl.bindAttribLocation(p, 0, quad ? "aP" : "aD");
  if (!quad) gl.bindAttribLocation(p, 1, "aE");
  gl.linkProgram(p);
  const at = new Map<string, WebGLUniformLocation | null>();
  return { p, u: (name) => { if (!at.has(name)) at.set(name, gl.getUniformLocation(p, name)); return at.get(name) ?? null; } };
}

const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));

async function linked(gl: WebGLRenderingContext, list: Prog[]) {
  const ext = gl.getExtension("KHR_parallel_shader_compile");
  for (let i = 0; ext && i < 120; i++) {
    if (list.every((x) => gl.getProgramParameter(x.p, ext.COMPLETION_STATUS_KHR))) break;
    await wait(25);
  }
  for (const x of list) {
    if (gl.isContextLost() || !gl.getProgramParameter(x.p, gl.LINK_STATUS)) return false;
    if (!ext) await wait(0);
  }
  return true;
}

async function picture(src: string): Promise<TexImageSource> {
  const im = new Image();
  im.src = src;
  await im.decode();
  if (typeof createImageBitmap !== "function") return im;
  return createImageBitmap(im).catch(() => im);
}

export type View = { x: number; y: number; w: number; h: number };

const STARS = 156;
const SPARKS = 104;
const PARTS = 9;

export async function show(gl: WebGLRenderingContext, mask: string, glows: string[]) {
  const dot = program(gl, DOT_V, DOT_F);
  const line = program(gl, LINE_V, LINE_F);
  const puff = program(gl, PUFF_V, PUFF_F);
  const glow = program(gl, GLOW_V, GLOW_F);
  if (!dot || !line || !puff || !glow) return null;
  const pics = await Promise.all([mask, ...glows].map(picture));
  if (!(await linked(gl, [dot, line, puff, glow]))) return null;
  for (let i = 0; i < pics.length; i++) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const kind = i ? gl.RGB : gl.RGBA;
    gl.texImage2D(gl.TEXTURE_2D, 0, kind, kind, gl.UNSIGNED_BYTE, pics[i]);
    const p = pics[i];
    if ("close" in p) (p as ImageBitmap).close();
    await wait(0);
  }
  gl.useProgram(glow.p);
  gl.uniform1i(glow.u("uA"), 1);
  gl.uniform1i(glow.u("uB2"), 2);
  gl.uniform1i(glow.u("uC2"), 3);

  const q = rnd(4099);
  const stars = Array.from({ length: STARS }, (_, i) => {
    const z = 1 - (2 * (i + 0.5)) / STARS + (q() - 0.5) * 0.07;
    const a = i * 2.39996 + (q() - 0.5) * 0.34;
    const s = Math.sqrt(Math.max(0, 1 - z * z));
    return [s * Math.cos(a), z, s * Math.sin(a), ((i * 0.754877 + 0.013) % 1)];
  });
  const dots: number[] = [];
  for (const s of stars) dots.push(...s, -1, 0, 0, 0);
  for (let j = 0; j < SPARKS; j++) for (const s of stars) dots.push(...s, (j * 0.61803 + q() * 0.08 + s[3]) % 1, q(), q(), q());
  const lines: number[] = [];
  for (const s of stars) for (let j = 0; j < PARTS; j++) {
    const a = j / PARTS, b = (j + 1) / PARTS;
    for (const [u, side] of [[a, -1], [a, 1], [b, -1], [b, -1], [a, 1], [b, 1]]) lines.push(...s, u, side);
  }
  const buffer = (data: number[]) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    return b;
  };
  const bDot = buffer(dots);
  const bLine = buffer(lines);
  const bQuad = buffer([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
  const use = (b: WebGLBuffer | null, n0: number, n1: number) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, n0, gl.FLOAT, false, (n0 + n1) * 4, 0);
    if (n1) { gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, n1, gl.FLOAT, false, (n0 + n1) * 4, n0 * 4); }
    else gl.disableVertexAttribArray(1);
  };

  let view: View = { x: 0, y: 0, w: W, h: H };
  let empty = false;
  const look = (P: Prog) => {
    gl.useProgram(P.p);
    gl.uniform4f(P.u("uView"), view.x, view.y, view.w, view.h);
    gl.uniform2f(P.u("uCanvas"), gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform1i(P.u("uMask"), 0);
  };

  const common = (P: Prog, b: Burst, t: number, px: number, power: number) => {
    const K = KINDS[b.kind];
    gl.uniform3f(P.u("uC"), b.x, b.y, b.r);
    gl.uniform4f(P.u("uM"), K.burn, K.snap, K.fall, K.slow);
    gl.uniform4f(P.u("uS"), RISE, 0, (b.seed % 97) / 97, Math.max(0.55, 0.75 / px));
    gl.uniform1f(P.u("uT"), t);
    gl.uniform1f(P.u("uPow"), power);
    gl.uniform1f(P.u("uPx"), Math.max(0.72, px));
    const a = b.seed * 0.37, c = Math.cos(a), s = Math.sin(a), e = 0.5 + (b.seed % 7) * 0.13, ce = Math.cos(e), se = Math.sin(e);
    gl.uniformMatrix3fv(P.u("uTurn"), false, [c, s * ce, s * se, -s, c * ce, c * se, 0, -se, ce]);
    gl.uniform3fv(P.u("uStar"), K.star);
    gl.uniform3fv(P.u("uTip"), K.tip);
    gl.uniform3fv(P.u("uHot"), K.hot);
    return K;
  };

  const light = (b: Burst, now: number) => {
    const s = now - b.at - RISE;
    if (s < 0) return 0;
    const K = KINDS[b.kind];
    return Math.min(1, 0.75 * Math.exp(-s / 0.11) + Math.min(1, s / 0.05) * 0.72 * Math.pow(Math.max(0, 1 - s / (K.burn * 1.05)), 1.35) * (0.93 + 0.07 * Math.sin(s * 37)));
  };

  const draw = (list: Burst[], now: number, px: number, power: number, quality: number, v: View) => {
    if (!list.length && empty) return;
    empty = !list.length;
    view = v;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (empty) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    use(bQuad, 2, 0);
    const k = [0, 0, 0];
    for (const b of list) k[b.kind] = Math.max(k[b.kind], light(b, now) * 0.5);
    if (Math.max(...k) > 0.004) {
      look(glow);
      gl.uniform3f(glow.u("uK"), k[0], k[1], k[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    look(puff);
    for (const b of list) {
      const s = now - b.at - RISE;
      if (s < 0) continue;
      const l = light(b, now), g = 1 - Math.exp(-2.4 * s), r = b.r * (0.62 + 0.62 * g + 0.05 * s);
      gl.uniform4f(puff.u("uB"), b.x + 9 * s, b.y + 9 * s, r * 1.12, r);
      const K = KINDS[b.kind];
      gl.uniform3f(puff.u("uTint"), K.mid[0] * l, K.mid[1] * l, K.mid[2] * l);
      gl.uniform3f(puff.u("uF"), 0.15 * power * Math.min(1, s / 0.35) * Math.max(0, 1 - s / 5.4), 0.95 * power * Math.exp(-s / 0.055), s * 0.13);
      gl.uniform1f(puff.u("uSeed"), (b.seed % 61) + 3);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_COLOR, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    use(bLine, 4, 2);
    look(line);
    for (const b of list) {
      const s = now - b.at - RISE;
      const K = KINDS[b.kind];
      if (s < 0 || s > K.burn) continue;
      common(line, b, s, px, power);
      gl.uniform4f(line.u("uX"), K.pistil, K.crack, K.tail, 0);
      gl.drawArrays(gl.TRIANGLES, 0, STARS * PARTS * 6);
    }
    use(bDot, 4, 4);
    look(dot);
    for (const b of list) {
      const t = now - b.at, rise = t < RISE + 1;
      const K = common(dot, b, t, px, power);
      gl.uniform4f(dot.u("uL"), K.life, K.sink, K.share, K.spark);
      gl.uniform3fv(dot.u("uMid"), K.mid);
      gl.uniform3fv(dot.u("uCool"), K.cool);
      if (rise) {
        gl.uniform4f(dot.u("uX"), 0, 0, 0, 1);
        if (t < RISE) gl.drawArrays(gl.POINTS, 0, 1);
        gl.drawArrays(gl.POINTS, STARS, 520);
      }
      if (t < RISE) continue;
      gl.uniform1f(dot.u("uT"), t - RISE);
      gl.uniform4f(dot.u("uX"), K.pistil, K.crack, 0, 0);
      gl.drawArrays(gl.POINTS, 0, STARS * (1 + Math.round(SPARKS * quality)));
    }
  };

  const over = (b: Burst, now: number) => now - b.at - RISE > 5.5;
  return { draw, over };
}
