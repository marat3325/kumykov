(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,82440,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(16310);let o=`#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uTime;
uniform vec4 uWord;
const vec2 uTilt = vec2(0.0);
const float uDisp = 0.6;

out vec4 color;

${r.MERCURY}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec2 point = (uv - 0.5) * vec2(uSize.x / uSize.y, 1.0);
  float t = 10.0 + uTime * 0.40;
  // Stretch the same relief across the screen, with a gentle diagonal bend.
  point.y += 0.14 * point.x + 0.08 * sin(point.x * 2.8 - t * 0.23);
  float along, crest, valley;
  vec3 sheet = liquidLight(point, t, along, crest, valley);

  float light = dot(sheet, vec3(0.21, 0.72, 0.07));
  float soft = smoothstep(0.10, 0.72, light);
  float reflection = smoothstep(0.28, 0.92, light);
  float glint = smoothstep(0.12, 0.68, crest);
  float hollow = 1.0 - 0.62 * valley;
  float hue = 0.5 + 0.5 * sin(point.x * 1.75 - point.y * 1.30 + t * 0.10);
  float crestLight = max(reflection, glint);
  vec3 baseTint = mix(vec3(0.26, 0.68, 0.61), vec3(0.42, 0.57, 0.78), hue);
  vec3 mint = mix(vec3(0.329, 0.616, 0.518), vec3(0.518, 0.894, 0.800), 0.48 * crestLight);
  vec3 raspberry = mix(vec3(0.549, 0.227, 0.282), vec3(0.831, 0.439, 0.498), 0.42 + 0.58 * crestLight);
  vec3 cool = mix(baseTint, mint, 0.42 + 0.43 * crestLight);
  float warm = smoothstep(-0.09, 0.21, noise(point * 2.6 + vec2(-t * 0.055, t * 0.038)));
  vec3 tint = mix(cool, raspberry, warm * (0.16 + 0.72 * crestLight));
  // Keep the background brightness set by the previous scroll fade.
  const vec3 luma = vec3(0.21, 0.72, 0.07);
  tint *= dot(baseTint, luma) / max(dot(tint, luma), 0.001);
  color = vec4(tint * (0.033 * soft + 0.064 * reflection + 0.047 * glint) * hollow, 1.0);
}
`,i=1e3/24;e.s(["default",0,function(){let e=(0,a.useRef)(null),n=(0,a.useRef)(null),s=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=e.current,a=t?.parentElement?.querySelector(".hero");if(!t||!a)return;let r=0,o=1,i=0,n=()=>{let e=Math.min(1,Math.max(0,(window.scrollY-r)/o)),a=Math.round(e*e*(3-2*e)*7600)/1e4;if(a===i)return;t.style.opacity=String(a);let n=0===i!=(0===a);i=a,n&&s.current?.()},l=()=>{let e=a.getBoundingClientRect();r=window.scrollY+e.top+.58*e.height,o=Math.max(1,.57*e.height),n()},c=new ResizeObserver(l);return l(),c.observe(a),window.addEventListener("scroll",n,{passive:!0}),()=>{c.disconnect(),window.removeEventListener("scroll",n),t.style.removeProperty("opacity")}},[]),(0,a.useEffect)(()=>{let t=n.current,a=e.current;if(!t||!a)return;let l=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:!0,powerPreference:"low-power",stencil:!1});if(!l)return;let c=l.createProgram();if(!c)return;for(let[e,t]of[[l.VERTEX_SHADER,r.VERT],[l.FRAGMENT_SHADER,o]]){let a=l.createShader(e);if(!a)return void l.deleteProgram(c);if(l.shaderSource(a,t),l.compileShader(a),!l.getShaderParameter(a,l.COMPILE_STATUS)){console.warn("Ambient mercury:",l.getShaderInfoLog(a)),l.deleteShader(a),l.deleteProgram(c);return}l.attachShader(c,a),l.deleteShader(a)}if(l.linkProgram(c),!l.getProgramParameter(c,l.LINK_STATUS))return void l.deleteProgram(c);let h=l.createVertexArray();l.useProgram(c),l.bindVertexArray(h);let d=l.getUniformLocation(c,"uSize"),m=l.getUniformLocation(c,"uTime"),u=l.getUniformLocation(c,"uWord"),f=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,g=0,v=0,x=()=>{l.uniform1f(m,p),l.drawArrays(l.TRIANGLES,0,3)},w=()=>{let e=t.clientWidth,a=t.clientHeight;if(!e||!a||l.isContextLost())return;let r=Math.min(1,480/e,300/a),o=Math.max(1,Math.round(e*r)),i=Math.max(1,Math.round(a*r));t.width!==o&&(t.width=o),t.height!==i&&(t.height=i),l.viewport(0,0,o,i),l.uniform2f(d,o,i);let n=o/i*.65;l.uniform4f(u,-n,n,-.02,.78),x(),t.dataset.ready=""},y=e=>{let t=e-g;t>=i-1&&(p+=Math.min(t,100)/1e3,g=e,x()),v=requestAnimationFrame(y)},b=()=>{cancelAnimationFrame(v),v=0},E=()=>{b(),f.matches||document.hidden||l.isContextLost()||0===Number(a.style.opacity)||(g=performance.now(),v=requestAnimationFrame(y))},M=()=>{b(),delete t.dataset.ready},T=new ResizeObserver(w);return T.observe(t),w(),s.current=E,E(),document.addEventListener("visibilitychange",E),f.addEventListener("change",E),t.addEventListener("webglcontextlost",M),()=>{s.current=null,b(),T.disconnect(),document.removeEventListener("visibilitychange",E),f.removeEventListener("change",E),t.removeEventListener("webglcontextlost",M),l.deleteVertexArray(h),l.deleteProgram(c),delete t.dataset.ready}},[]),(0,t.jsx)("div",{ref:e,className:"landing__ambient","aria-hidden":"true",children:(0,t.jsx)("canvas",{ref:n,className:"landing__mercury"})})}])},73984,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({children:e,immediate:r=!1}){let o=(0,a.useRef)(null),i=function(e,t=!1){let[r,o]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{if(t)return void o(!0);let a=e.current;if(!a)return;let r=new IntersectionObserver(([e])=>{e.isIntersecting&&(o(!0),r.disconnect())},{rootMargin:"0px 0px -20% 0px"});return r.observe(a),()=>r.disconnect()},[e,t]),r}(o,r),n=0;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"sr-only",children:e}),(0,t.jsx)("span",{ref:o,"aria-hidden":!0,className:"chars","data-in":!!i||void 0,children:e.split(" ").map((e,r)=>(0,t.jsxs)(a.Fragment,{children:[r>0&&" ",(0,t.jsx)("span",{className:"chars__w",children:[...e].map(e=>(0,t.jsx)("span",{className:"chars__c",style:{"--i":n++},children:e},n))})]},r))})]})}],73984)},81749,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({className:e=""}){let[r,o]=(0,a.useState)(null);return(0,a.useEffect)(()=>{let e=()=>o(new Date().toLocaleTimeString("ru-RU",{hour12:!1}));e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[]),(0,t.jsx)("time",{className:e,"data-part":!0,children:r??"--:--:--"})}])},67572,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({children:e}){let r=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=r.current,t=e.parentElement,a=a=>{"mouse"===a.pointerType&&function(e,t,a,r=e){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let o=r.getBoundingClientRect(),i=e=>Math.min(1,Math.max(0,e)),n=i((t-(o.left+o.width/2))/r.offsetWidth+.5),s=i((a-(o.top+o.height/2))/r.offsetHeight+.5);e.style.setProperty("--rx",`${(.5-s)*12}deg`),e.style.setProperty("--ry",`${(n-.5)*12}deg`)}(e,a.clientX,a.clientY,t)},o=()=>(function(e){for(let t of["--rx","--ry"])e.style.removeProperty(t)})(e);return t.addEventListener("pointermove",a),t.addEventListener("pointerleave",o),()=>{t.removeEventListener("pointermove",a),t.removeEventListener("pointerleave",o)}},[]),(0,t.jsx)("div",{ref:r,className:"hero-tilt absolute inset-0",children:e})}],67572)},16310,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(775);let o="KUMYKOV",i=`#version 300 es
precision highp float;
const vec2 verts[3] = vec2[3](vec2(-1.,-1.), vec2(3.,-1.), vec2(-1.,3.));
void main(){ gl_Position = vec4(verts[gl_VertexID], 0., 1.); }`,n=`vec2 hash2(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(dot(hash2(i+vec2(0,0)), f-vec2(0,0)),
                 dot(hash2(i+vec2(1,0)), f-vec2(1,0)), u.x),
             mix(dot(hash2(i+vec2(0,1)), f-vec2(0,1)),
                 dot(hash2(i+vec2(1,1)), f-vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

// Three octaves only. The sheet has to be smooth: on a tight terminator every
// high-frequency wobble shows up as a notch in the edge.
float fbmSoft(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i=0;i<3;i++){ v += a*noise(p); p *= 2.0; a *= 0.5; }
  return v;
}

// A lit, rumpled sheet inside a fixed arc: a height field shaded properly —
// normal from its gradient, Lambert plus a tight specular — so the creases
// fall out of the maths.
float heightAt(vec2 e, float t){
  vec2 q = vec2(fbmSoft(e * 1.05 + vec2(0.0, t * 0.115)),
                fbmSoft(e * 1.05 + vec2(4.2, 1.1) - vec2(t * 0.090, 0.0)));
  return fbmSoft(e * 1.35 + 2.05 * q + vec2(t * 0.05, 0.0));
}

// v2 (2026-10-19): depth. v1 lit the sheet with diffuse light and one soft
// highlight, so it read as a brightness map run through a colour ramp — a
// moving gradient. What makes a heavy liquid read as deep is what it mirrors
// and where it holds light, so v2 adds both, on the same corridor and drift:
//  - the surface mirrors a studio light, a soft-edged band overhead-left. The
//    band bends along every fold, so bright turns to dark in sharp, curving
//    steps, the way mercury looks;
//  - hollows (by the relief's curvature) hold less light, ridges catch more;
//  - two highlights, a tight hot one and a broad wet one, and steep slopes
//    brighten at grazing angles (Fresnel): the light bends round the folds;
//  - dispersion only in the reflection: each channel sees the band a hair
//    apart, so its edges get thin coloured fringes.
// One relief, sampled five times (v1 sampled it twelve times for its three
// colour channels), so it also costs less than half of v1.

// The environment the liquid mirrors, by reflected direction.
// v4 (2026-10-19): the light follows the mouse. The softbox and the key light
// turn toward the pointer, so the mirrored band and the highlights slide over
// the folds as the mouse moves — the surface answers like real metal held
// under a lamp. With the mouse away (uTilt 0) every number is v3's exactly.
const vec2 BOX0 = vec2(-0.45, 0.82); // the softbox's direction at rest

float envAt(vec3 R){
  // across the softbox, tilted toward the key light
  float band = dot(R.xy, normalize(BOX0 + uTilt * 1.1)) * length(BOX0);
  float box = smoothstep(0.16, 0.26, band) * (1.0 - smoothstep(0.58, 0.78, band));
  float low = smoothstep(-0.12, -0.50, band) * 0.18; // a faint bounce from below, so undersides are not dead
  return box + low;
}

// v3 (2026-10-19): the light lives in the word's own units, not the
// screen's. u runs -1..1 from the K's left edge to the V's right edge, v -1..1
// from the letters' foot to their top, and the relief is scaled by the cap
// height — so the arc, the spirals and the dark K and V sit in the letters the
// same way on any screen (on a phone the word used to be one flat mint).
// REF_CAP is the cap height, in screen heights, the look was tuned at: the
// user's own full-width browser window.
const float REF_CAP = 0.64;

vec3 liquidLight(vec2 p, float t, out float along, out float crest, out float valley){
  float cx = 0.5 * (uWord.x + uWord.y);
  float hw = 0.5 * (uWord.y - uWord.x);
  float hh = 0.5 * uWord.w;
  float u = (p.x - cx) / hw;
  float v = (p.y - uWord.z) / hh;
  // The corridor: it peaks just above the middle, over Y, runs through the
  // lower half of U and O and ends at the foot of K and V — inside the word
  // all the way. v2's peaked three quarters up, and with its wide falloff the
  // light reached the top edge, so the arc seemed to rise out through the word.
  float arcV = 0.18 - 1.2 * u * u;
  float dv = v - arcV;

  float sc = REF_CAP / max(uWord.w, 1e-3);
  vec2 e = vec2((p.x - cx) * 0.85, dv * hh * 0.80) * sc;

  const float hs = 0.020;
  float h0  = heightAt(e, t);
  float hxp = heightAt(e + vec2(hs, 0.0), t);
  float hxm = heightAt(e - vec2(hs, 0.0), t);
  float hyp = heightAt(e + vec2(0.0, hs), t);
  float hym = heightAt(e - vec2(0.0, hs), t);
  vec3 n = normalize(vec3(-(hxp - hxm) * 4.0, -(hyp - hym) * 4.0, 0.40));
  // curvature: + in a hollow, - on a ridge
  float curv = clamp((hxp + hxm + hyp + hym - 4.0 * h0) * 14.0, -1.0, 1.0);
  valley = clamp(max(curv, 0.0) + 0.6 * smoothstep(0.05, -0.25, h0), 0.0, 1.0);

  vec3 L = normalize(vec3(vec2(-0.42, 0.48) + uTilt * 0.45, 0.77));
  // wrapped Lambert: folds turned away from the light stay dim instead of
  // dropping to black
  float diff = pow(clamp(dot(n, L) * 0.9 + 0.1, 0.0, 1.0), 1.55);
  float nh = max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0);
  float spec = pow(nh, 90.0) + 0.22 * pow(nh, 14.0);
  float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);
  vec3 R = reflect(vec3(0.0, 0.0, -1.0), n);
  vec3 dR = vec3(0.028, 0.018, 0.0) * uDisp;
  vec3 env = vec3(envAt(R + dR), envAt(R), envAt(R - dR));

  // gentle falloff: the outer letters (K, V) keep a readable amount of light.
  // Above the arc the light fades faster than below it, so the top of every
  // letter stays a little dark: a lid over the arc.
  float fall = dv > 0.0 ? dv / 0.85 : dv / 1.25;
  along = exp(-pow(u * 1.15, 2.0)) * exp(-fall * fall);
  float hold = 1.0 - 0.40 * max(curv, 0.0);  // hollows hold less light
  float catchL = 0.12 * max(-curv, 0.0);     // ridges catch a little more
  crest = (spec + 0.35 * fres * env.g) * along;

  return (vec3(diff * 0.80 + spec * 0.62 + catchL) + env * (0.38 + 0.45 * fres)) * hold * along;
}

`,s=`#version 300 es
precision highp float;

uniform sampler2D uSdf;       // signed distance to the lettering, in screen heights, + outside (half resolution)
uniform sampler2D uMask;      // the lettering itself at full resolution: coverage in alpha
uniform float uSettled;       // 0 during the intro, 1 once nothing moves
uniform vec2  uRes;
uniform float uTime;
uniform float uFront;         // the fill front: letters exist left of this x
uniform float uHeadY;         // height of the stream's head: the front leads there
uniform float uBow;           // how far the front's top and bottom lag its middle (0.9: a round bulge, near 0: a straight wall)
uniform float uK;             // lengths below are for letters 0.48 screen heights tall: this rescales them
uniform vec4  uWord;          // the lettering's box, screen heights from the centre: left, right, middle y, cap height
uniform vec2  uTilt;          // where the mouse is over the hero, -1..1 each way (y up), eased; 0 at rest
uniform sampler2D uCaps;      // capsules, one per column. Row 0: body xy, body radius, quiver (share of the radius); row 1: the other end xy, radius, quiver phase
uniform int   uBallCount;
uniform vec4  uBallBox;       // where the balls can matter: min xy, max xy
uniform float uFlow;
uniform float uGlowAmt;
uniform float uDisp;
uniform float uChroma;

out vec4 fragColor;

${n}float smin(float a, float b, float k){
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// The fill front at this height: it starts as a round bulge where the drop
// pours in and straightens as the drop spreads to the letters' full height.
float frontAt(vec2 s, float tm){
  float dy = s.y - uHeadY;
  float f = uFront - uBow / uK * dy * dy;
  if (abs(s.x - f) < 0.12 * uK) f += 0.02 * uK * fbmSoft(vec2(s.y * 5.0 / uK, tm * 0.9));
  return f;
}

// The letters as far as the liquid has filled them.
float lettersAt(vec2 s, float tm, float aspect, float front){
  float d = texture(uSdf, vec2(s.x / aspect, s.y) + 0.5).r;
  // cut at the front, rounded where it crosses a letter
  return -smin(-d, front - s.x, 0.03 * uK);
}

// One drop or stream piece: an uneven capsule (the 2D round cone from Inigo
// Quilez) from a round body at a to a round end at b, its surface quivering.
float capsuleAt(vec2 s, vec4 a, vec4 b){
  vec2 p = s - a.xy;
  vec2 ba = b.xy - a.xy;
  float h = dot(ba, ba);
  float dr = a.z - b.z;
  float d;
  if (h <= dr * dr + 1e-10) {
    d = min(length(p) - a.z, length(s - b.xy) - b.z); // one end holds the other: plain circles
  } else {
    vec2 q = vec2(dot(p, vec2(ba.y, -ba.x)), dot(p, ba)) / h;
    q.x = abs(q.x);
    vec2 c = vec2(sqrt(h - dr * dr), dr);
    float k = c.x * q.y - c.y * q.x;
    float n = dot(q, q);
    if (k < 0.0) d = sqrt(h * n) - a.z;
    else if (k > c.x) d = sqrt(h * (n + 1.0 - 2.0 * q.y)) - b.z;
    else d = dot(c, q) - a.z;
  }
  if (a.w > 0.0) {
    // the surface wobbles in two slow modes, so no drop is ever a perfect circle
    float ang = atan(p.y, p.x);
    d -= a.w * a.z * (0.6 * sin(2.0 * ang + uTime * 4.3 + b.w) + 0.4 * sin(3.0 * ang - uTime * 5.7 + b.w * 1.7));
  }
  return d;
}

// Drops and the stream, merged into each other like water.
float ballsAt(vec2 s){
  if (uBallCount == 0 || s.x < uBallBox.x || s.y < uBallBox.y || s.x > uBallBox.z || s.y > uBallBox.w) return 1.0;
  // a tight blend: drops that touch flow together, but a thin neck can break
  float k = 0.012 * uK;
  float d = 1.0;
  for (int i = 0; i < uBallCount; i++) {
    vec4 a = texelFetch(uCaps, ivec2(i, 0), 0);
    vec4 b = texelFetch(uCaps, ivec2(i, 1), 0);
    // too far to change the blend: skip the exact distance
    float bound = 0.5 * length(b.xy - a.xy) + max(a.z, b.z) * (1.0 + a.w);
    if (length(s - 0.5 * (a.xy + b.xy)) - bound > d + k) continue;
    d = smin(d, capsuleAt(s, a, b), k);
  }
  return d;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 s = (uv - 0.5) * vec2(aspect, 1.0);
  float tm = uTime * uFlow;
  float px = 1.0 / uRes.y;

  float front = frontAt(s, tm);
  float dL = lettersAt(s, tm, aspect, front);
  // behind the front the stream dissolves into the filled letters, so it never
  // shows as bars across the gaps it has already passed
  float bRaw = ballsAt(s);
  float dB = bRaw + 0.1 * uK * clamp((front - s.x - 0.05 * uK) / (0.06 * uK), 0.0, 1.0);
  float dAll = smin(dL, dB, 0.02 * uK);
  float cover = clamp(0.5 - dAll / px, 0.0, 1.0);
  // Away from the liquid (the fill front, drops, the stream) and always once
  // the intro is over, the outline comes from the full-resolution lettering,
  // not the half-resolution field: straight edges stay exactly straight.
  float exact = max(uSettled, smoothstep(0.03 * uK, 0.06 * uK, min(abs(front - s.x), dB)));
  if (exact > 0.0) {
    float mask = texture(uMask, uv).a * step(s.x, front);
    cover = mix(cover, mask, exact);
  }
  // glow: full round the letters, only a faint one round the drops, so they stay clear
  float halo = max(0.5 * exp(-max(dL, 0.0) / (0.03 * uK)), 0.16 * exp(-max(dAll, 0.0) / (0.02 * uK)));

  float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233))) * 43758.5453);
  // Away from the liquid and its glow there is nothing to light: skip the lit
  // sheet below (~120 noise calls a pixel). Below this level the glow is under
  // half a step of 8-bit colour anyway.
  if (cover == 0.0 && halo < 0.004) {
    fragColor = vec4(vec3(max((g - 0.5) * 0.014, 0.0)), 1.0);
    return;
  }

  float along, crest, valley;
  vec3 sheet = liquidLight(s, tm, along, crest, valley);

  float sc = REF_CAP / max(uWord.w, 1e-3); // the word's scale, as in liquidLight
  float plate = 0.030 + 0.030 * fbm(s * sc * 4.0);

  float mid = (sheet.r + sheet.g + sheet.b) / 3.0;
  vec3 chroma = sheet - vec3(mid);

  // One green family with more steps inside it, measured off the reference;
  // a rose counterpoint drifting through it.
  vec3 cream = vec3(0.894, 0.894, 0.800);
  vec3 gDeep = vec3(0.141, 0.235, 0.141);
  vec3 gDark = vec3(0.196, 0.318, 0.259);
  vec3 gBase = vec3(0.329, 0.616, 0.518);
  vec3 gLift = vec3(0.427, 0.757, 0.659);
  vec3 gHigh = vec3(0.518, 0.894, 0.800);
  vec3 rose     = vec3(0.831, 0.439, 0.498);
  vec3 roseDeep = vec3(0.549, 0.227, 0.282);

  // v3: the raspberry comes more often and lighter — smaller patches, more of
  // them, drifting a little faster, each only a touch of colour
  float warmField = fbmSoft(s * sc * 2.3 + vec2(tm * 0.11, tm * 0.08));
  float warm = smoothstep(-0.02, 0.16, warmField);
  // the raspberry sinks into the hollows and the shaded sides of the folds
  // while the crests stay mint: colour that follows the relief reads as depth
  warm = clamp(warm * mix(0.75, 1.4, valley), 0.0, 1.0);

  float shade = fbmSoft(s * sc * 1.05 + vec2(tm * 0.041, -tm * 0.033));
  float m2 = clamp(mid + shade * 0.42, 0.0, 1.15);

  vec3 cool = mix(gDeep, gDark,  smoothstep(0.00, 0.15, m2));
  cool      = mix(cool,  gBase,  smoothstep(0.11, 0.38, m2));
  cool      = mix(cool,  gLift,  smoothstep(0.34, 0.60, m2));
  cool      = mix(cool,  gHigh,  smoothstep(0.55, 0.80, m2));
  cool      = mix(cool,  cream,  smoothstep(0.76, 1.00, m2));

  vec3 hot  = mix(roseDeep, rose,  smoothstep(0.10, 0.50, mid));
  hot       = mix(hot,      cream, smoothstep(0.52, 0.92, mid));

  vec3 tint = mix(cool, hot, warm * 0.6);

  vec3 crestCol = mix(gHigh, rose, warm * 0.6);
  vec3 lit = vec3(plate)
           + gDark * 0.12
           + tint * mid * 1.05
           + crestCol * crest * 1.25
           + chroma * uChroma * 0.75;
  vec3 col = clamp(lit, 0.0, 1.6);

  // Where a drop or the stream is the surface (not a filled letter), shade it
  // as clear water: a dome over its outline, a dark body you see through, a
  // sharp highlight where it faces the light, the light focused through it
  // glowing on the far side, and a bright rim.
  // Outside the filled letters it is plain water. Over them only right behind
  // the front: the wave washes over the letters it fills and the wet sheen
  // dries off behind it; further back it dissolves into the letter.
  float ballW = clamp(0.5 + 0.5 * (dL - dB) / (0.02 * uK), 0.0, 1.0) * clamp(dL / (0.012 * uK), 0.0, 1.0);
  float wet = clamp(0.5 - bRaw / px, 0.0, 1.0) * (1.0 - smoothstep(0.0, 0.07 * uK, front - s.x)) * clamp(-dL / (0.006 * uK), 0.0, 1.0);
  if (ballW > 0.0 || wet > 0.0) {
    // The surface is a dome over the outline: height rises steeply at the rim
    // and flattens inside. Its slope is taken a few pixels either side, which
    // smooths over the ridge down the middle of a stretched drop (where the
    // distance field creases) instead of lighting it as a hard white line.
    float R0 = 0.024 * uK;
    vec2 e = vec2(max(5.0 * px, 0.008 * uK), 0.0);
    float hx = sqrt(clamp(-ballsAt(s + e.xy) / R0, 0.0, 1.0)) - sqrt(clamp(-ballsAt(s - e.xy) / R0, 0.0, 1.0));
    float hy = sqrt(clamp(-ballsAt(s + e.yx) / R0, 0.0, 1.0)) - sqrt(clamp(-ballsAt(s - e.yx) / R0, 0.0, 1.0));
    float dome = sqrt(clamp(-bRaw / R0, 0.0, 1.0)); // 0 at the rim, 1 where it is thick
    vec3 n = normalize(vec3(-hx, -hy, 2.0 * e.x / R0 * 0.35));
    vec2 dir = n.xy / max(length(n.xy), 1e-6); // outward
    vec3 L = normalize(vec3(-0.45, 0.55, 0.70));
    vec2 lxy = normalize(L.xy);
    float nh = max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0);
    float spec = pow(nh, 60.0);
    float sheen = pow(nh, 18.0);
    float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.5) * (0.35 + 0.65 * max(dot(dir, lxy), 0.0));
    float caustic = pow(max(dot(dir, -lxy), 0.0), 1.6) * smoothstep(0.15, 0.5, dome) * (1.0 - smoothstep(0.55, 0.95, dome));
    vec3 water = vec3(0.012, 0.045, 0.04) + gBase * 0.1 * dome
               + gHigh * caustic * 0.85
               + mix(gHigh, vec3(1.0), 0.35) * rim * 0.6
               + gLift * sheen * 0.22
               + vec3(1.0) * spec * 1.2;
    // over a letter the water is a clear wet film: the letter shows through,
    // a touch deeper, with the water's highlights on top
    vec3 film = col * (0.84 + 0.1 * dome)
              + gHigh * caustic * 0.3
              + mix(gHigh, vec3(1.0), 0.5) * rim * 0.35
              + gLift * sheen * 0.15
              + vec3(1.0) * spec * 1.0;
    col = mix(col, film, wet);
    col = mix(col, water, ballW);
  }

  col *= cover;

  // A soft green glow around the liquid, brighter where the light inside is.
  float haloOut = halo * (1.0 - cover);
  vec3 glowCol = mix(gBase, gHigh, clamp(mid * 1.3, 0.0, 1.0));
  col += glowCol * haloOut * uGlowAmt * (0.35 + 1.1 * mid);

  col += (g - 0.5) * 0.014;

  fragColor = vec4(max(col, 0.0), 1.0);
}`;function l(e,t,a,r,o,i,n){i[0]=0,n[0]=-1e20,n[1]=1e20,o[0]=e[t];for(let s=1,l=0,c=0;s<r;s++){o[s]=e[t+s*a];let r=s*s;do{let e=i[l];c=(o[s]-o[e]+r-e*e)/(s-e)/2}while(c<=n[l]&&--l>-1)i[++l]=s,n[l]=c,n[l+1]=1e20}for(let s=0,l=0;s<r;s++){for(;n[l+1]<s;)l++;let r=i[l],c=s-r;e[t+s*a]=o[r]+c*c}}function c(e,t,a){let r=Math.max(t,a),o=new Float64Array(r),i=new Uint16Array(r),n=new Float64Array(r+1);for(let r=0;r<t;r++)l(e,r,t,a,o,i,n);for(let r=0;r<a;r++)l(e,r*t,1,t,o,i,n)}let h=e=>Math.min(1,Math.max(0,e)),d=(e,t,a)=>{let r=h((a-e)/(t-e));return r*r*(3-2*r)};e.s(["MERCURY",0,n,"VERT",0,i,"default",0,function(){let e=(0,a.useRef)(null);return(0,a.useEffect)(()=>{var t;let a=e.current;if(!a)return;let n=a.getContext("webgl2",{antialias:!1,alpha:!1});if(!n)return;let l=(e,t)=>{let a=n.createShader(e);return n.shaderSource(a,t.trim()),n.compileShader(a),n.getShaderParameter(a,n.COMPILE_STATUS)||console.error(n.getShaderInfoLog(a)),a},m=n.createProgram(),u=new URLSearchParams(window.location.search),f=u.has("t")?Number(u.get("t")):null;n.attachShader(m,l(n.VERTEX_SHADER,i)),n.attachShader(m,l(n.FRAGMENT_SHADER,s)),n.linkProgram(m),n.useProgram(m),n.bindVertexArray(n.createVertexArray());let p={sdf:n.getUniformLocation(m,"uSdf"),mask:n.getUniformLocation(m,"uMask"),settled:n.getUniformLocation(m,"uSettled"),res:n.getUniformLocation(m,"uRes"),time:n.getUniformLocation(m,"uTime"),front:n.getUniformLocation(m,"uFront"),headY:n.getUniformLocation(m,"uHeadY"),bow:n.getUniformLocation(m,"uBow"),k:n.getUniformLocation(m,"uK"),word:n.getUniformLocation(m,"uWord"),tilt:n.getUniformLocation(m,"uTilt"),caps:n.getUniformLocation(m,"uCaps"),ballCount:n.getUniformLocation(m,"uBallCount"),ballBox:n.getUniformLocation(m,"uBallBox"),flow:n.getUniformLocation(m,"uFlow"),glowAmt:n.getUniformLocation(m,"uGlowAmt"),disp:n.getUniformLocation(m,"uDisp"),chroma:n.getUniformLocation(m,"uChroma")};n.uniform1i(p.sdf,0),n.uniform1i(p.mask,1),n.uniform1i(p.caps,2),n.uniform1f(p.flow,1),n.uniform1f(p.glowAmt,.28),n.uniform1f(p.disp,1),n.uniform1f(p.chroma,.5);let g=e=>{let t=n.createTexture();return n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),t},v=g(0),x=g(1),w=g(2);n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);let y=new Float32Array(1280);n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,160,2,0,n.RGBA,n.FLOAT,y);let b=document.createElement("canvas"),E=b.getContext("2d"),M=document.createElement("canvas"),T=M.getContext("2d",{willReadFrequently:!0}),_=getComputedStyle(document.documentElement).getPropertyValue("--font-anton").trim()||"Anton",A=e=>`${e}px ${_}, sans-serif`,R={xL:-.5,xR:.5,yC:0,capH:.4},L={c:0,half:.2},S=1,j=()=>{let e=Math.min(window.devicePixelRatio||1,1.5)*S,t=Math.round(a.clientWidth*e),r=Math.round(a.clientHeight*e);t&&r&&(a.width=t,a.height=r,n.viewport(0,0,t,r),n.uniform2f(p.res,t,r),((e,t)=>{let a=e,r=t;b.width=a,b.height=r,E.textBaseline="middle";let i=e=>{E.font=A(e);let t=0;for(let e of o)t+=E.measureText(e).width;return t+-.026*e*(o.length-1)},s=.93*a/.78,l=200*s/i(200);for(let e=0;e<4;e++)l*=s/i(l);let h=e=>{E.font=A(e);let t=E.measureText(o);return{asc:t.actualBoundingBoxAscent,desc:t.actualBoundingBoxDescent}},d=h(l),m=d.asc+d.desc;m>.74*r&&(l*=.74*r/m,d=h(l));let u=i(l),f=document.createElement("canvas"),g=f.getContext("2d"),w=.35*l,y=.7*l;f.width=Math.ceil(u+2*w),f.height=Math.ceil(d.asc+d.desc+2*y),g.font=A(l),g.textBaseline="middle",g.textAlign="left",g.fillStyle="#fff";let _=-.026*l,S=[...o].map(e=>g.measureText(e).width),j=w,P=y+d.asc;for(let e=0;e<o.length;e++)g.fillText(o[e],j,P),j+=S[e]+_;let N=.78*f.width,C=f.height;{let e=g.measureText("K"),t=r/2-C/2+P-e.actualBoundingBoxAscent,a=r/2-C/2+P+e.actualBoundingBoxDescent;L.c=(r/2-(t+a)/2)/r,L.half=((a-t)/2-1.5)/r}E.clearRect(0,0,a,r),E.imageSmoothingEnabled=!0,E.imageSmoothingQuality="high",E.drawImage(f,a/2-N/2,r/2-C/2,N,C),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,x),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,b),a=Math.ceil(a/2),r=Math.ceil(r/2),M.width=a,M.height=r,T.imageSmoothingEnabled=!0,T.imageSmoothingQuality="high",T.drawImage(b,0,0,a,r);let k=T.getImageData(0,0,a,r).data,B=a*r,U=new Float64Array(B),F=new Float64Array(B),I=a,D=0,q=r,z=0;for(let e=0;e<B;e++){let t=k[4*e+3]/255;if(0===t){U[e]=1e20,F[e]=0;continue}let r=e%a,o=e/a|0;if(r<I&&(I=r),r>D&&(D=r),o<q&&(q=o),o>z&&(z=o),1===t)U[e]=0,F[e]=1e20;else{let a=.5-t;U[e]=a>0?a*a:0,F[e]=a<0?a*a:0}}c(U,a,r),c(F,a,r);let O=new Float32Array(B);for(let e=0;e<r;e++){let t=e*a,o=(r-1-e)*a;for(let e=0;e<a;e++)O[o+e]=(Math.sqrt(U[t+e])-Math.sqrt(F[t+e]))/r}n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,v),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.texImage2D(n.TEXTURE_2D,0,n.R16F,a,r,0,n.RED,n.FLOAT,O),D>=I&&(R.xL=(I-a/2)/r,R.xR=(D+1-a/2)/r,R.yC=(r/2-(q+z+1)/2)/r,R.capH=(z+1-q)/r),n.uniform4f(p.word,R.xL,R.xR,R.yC,R.capH)})(t,r))},P=(t=0x1352834,()=>{let e=Math.imul((t=t+0x6d2b79f5|0)^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}),N=Array.from({length:34},()=>{let e=.2+.55*P();return{fx:2*P()-1,fy:2*P()-1,leave:e,spare:P(),r:.02+.028*P(),bend:(2*P()-1)*.35,phase:6.28*P()}}),C=()=>[R.xL+.06*R.capH,R.xR-.08*R.capH],k=e=>{let t=-(Math.cos(Math.PI*h((e-1.05)/2.2))-1)/2,[a,r]=C();return[a+(r-a)*t,L.c,t]},B=(e,t,a)=>{let r=e.fx*a*.47,o=.44*e.fy,i=Math.max(t,e.leave),n=r+.003*Math.sin(1.7*Math.min(t,e.leave)+e.phase),s=o+.003*Math.cos(1.3*Math.min(t,e.leave)+e.phase),[l,c]=k(e.leave-.35),d=Math.max(.2,Math.sqrt(2*Math.hypot(l-n,c-s)*(1+Math.abs(e.bend))/3.2)),m=e.leave+d,u=h((i-e.leave)/d),[f,p]=k(Math.min(i,m)-.35),g=(n+f)/2-(p-s)*e.bend,v=(s+p)/2+(f-n)*e.bend,x=u*u,w=2*(1-x)*(g-n)+2*x*(f-g),y=2*(1-x)*(v-s)+2*x*(p-v),b=Math.hypot(w,y)||1;return{x:(1-x)*(1-x)*n+2*(1-x)*x*g+x*x*f,y:(1-x)*(1-x)*s+2*(1-x)*x*v+x*x*p,k:u,ux:w/b,uy:y/b,speed:2*b*u/d,lagSpeed:2*b*h(u-.08/d)/d}},U=!1,F=window.matchMedia("(prefers-reduced-motion: reduce)").matches||(0,r.slowGL)(),I=performance.now(),D=0,q=!0,z=!1,O={x:0,y:0,tx:0,ty:0},K=0,X=a.closest("section")??document.body,G=e=>{if("mouse"!==e.pointerType||F)return;let t=X.getBoundingClientRect();O.tx=Math.max(-1,Math.min(1,(e.clientX-t.left)/t.width*2-1)),O.ty=Math.max(-1,Math.min(1,1-(e.clientY-t.top)/t.height*2))},W=()=>{O.tx=0,O.ty=0};X.addEventListener("pointermove",G),X.addEventListener("pointerleave",W);let H=0,$=0,Y=e=>{let t=K?e-K:0;t&&t<100&&"visible"===document.visibilityState&&(H+=t,90==++$&&(H/$>24&&S>.6&&(S=Math.max(.6,.75*S),j()),H=$=0));let r=f??(e-I)/1e3,o=1-Math.exp(-(Math.min(64,e-(K||e))/1e3*4.2));K=e,O.x+=(O.tx-O.x)*o,O.y+=(O.ty-O.y)*o,n.uniform2f(p.tilt,O.x,O.y),n.uniform1f(p.time,F?0:r),((e,t)=>{let a=R.capH/.48,r=d(1.05-.1,1.6,e),o=.9+-.78*r,i=0,s=1/0,l=1/0,c=-1/0,h=-1/0,m=(e,t,a,r,o,n,d,m)=>{if(a<=5e-4||i>=160)return;y.set([e,t,a,d],4*i),y.set([r,o,Math.max(n,2e-4),m],(160+i)*4),i++;let u=1+d;s=Math.min(s,e-a*u,r-n*u),c=Math.max(c,e+a*u,r+n*u),l=Math.min(l,t-a*u,o-n*u),h=Math.max(h,t+a*u,o+n*u)},u=.065*R.capH*d(.5,1.3,e)*(1-d(3.2,3.8,e));if(u*(1-r)>0){let t=null;for(let a=0;a<18;a++){let[o,i]=k(e-.03*a),n=u*(1-r)*Math.pow(1-a/18,.35)*(1+.14*Math.sin(1.1*a-10*e))*(0===a?1.12:1);t&&m(t[0],t[1],t[2],o,i,n,0,0),t=[o,i,n]}}if(u>0&&r>0){let[t,i]=k(e),n=null;for(let s=0;s<9;s++){let l=-1+2*s/8,c=u*(.62+.25*Math.sin(5.5*l-9*e+1.2))*(1-.35*l*l)*(.55+.45*r),h=.87*u*.65*(.55+.45*r)*1.02,f=i+l*Math.max(0,L.half*r-h),p=f-i,g=a*r*(.007*Math.sin(5.5*l-9*e)+.004*Math.sin(9*l+12.5*e)),v=t-o/a*p*p+g;if(n&&m(n[0],n[1],n[2],v,f,c,.02,s),n=[v,f,c],s%2==1){let t=a*d(.6,1,r)*(.018+.03*(.5+.5*Math.sin(3.1*l+6*e+1.7*s)));t>0&&m(v,f,.75*c,v-t,f+l*a*.003,.34*c,.04,2.3*s)}}}let f=d(0,.35,e);for(let a=0;a<34;a++){let r=N[a],o=B(r,e,t);if(o.k>=1)continue;let i=d(.9,2.8,o.lagSpeed),{x:n,y:s,ux:l,uy:c}=o,h=r.r*R.capH*f*(1-d(.9,1,o.k)),u=.035+(.035+.16*Math.exp(-(5*e)))*(1-d(r.leave,r.leave+.3,e)),p=.35+.2*(7.13*r.phase%1),g=3.7*r.phase%1>.45,v=h*(.15+1.3*i);m(n,s,h*(1-.15*i),n+l*v,s+c*v,h*(.85-.5*i),u,r.phase);let x=h*(.4+4*i);if(m(n+l*x,s+c*x,h*p,n+l*x,s+c*x,h*p,.05,r.phase+1),g){let e=h*(.6+2.2*i);m(n-l*e,s-c*e,.3*h*i,n-l*e,s-c*e,.3*h*i,0,0)}}n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,w),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texSubImage2D(n.TEXTURE_2D,0,0,0,160,2,n.RGBA,n.FLOAT,y),n.uniform1i(p.ballCount,i),n.uniform1f(p.k,a);let g=.15*a;n.uniform4f(p.ballBox,s-g,l-g,c+g,h+g);let v=-10,[x,b,E]=k(e);if(e>=1.05){let[e,t]=C();v=x-.004*a-(e-R.xL+.02*a)*(1-d(0,.15,E))+(R.xR-t+.1*a)*d(.85,1,E)}n.uniform1f(p.front,v),n.uniform1f(p.settled,d(3.8,4.1,e)),n.uniform1f(p.headY,b),n.uniform1f(p.bow,o)})(F?4.1:r-.25,a.width/a.height),n.drawArrays(n.TRIANGLES,0,3),(D=q&&!F?requestAnimationFrame(Y):0)||(K=0)},V=new ResizeObserver(()=>{j(),F&&z&&!U&&Y(performance.now())});V.observe(a);let Q=new IntersectionObserver(([e])=>{(q=e.isIntersecting)&&z&&!D&&!U&&!F&&(D=requestAnimationFrame(Y))});Q.observe(a);let J=()=>{U||(j(),I=performance.now(),z=!0,D=requestAnimationFrame(Y))},Z=()=>new Promise(e=>{let t=document.documentElement.getAttribute("data-loading");if(null===t||"leaving"===t)return e();window.addEventListener("loader-leave",()=>e(),{once:!0})});return document.fonts?document.fonts.load(`400 200px ${_}`).catch(()=>{}).then(()=>document.fonts.ready).then(Z).then(J):Z().then(J),()=>{U=!0,cancelAnimationFrame(D),V.disconnect(),Q.disconnect(),X.removeEventListener("pointermove",G),X.removeEventListener("pointerleave",W)}},[]),(0,t.jsx)("canvas",{ref:e,className:"absolute inset-0 h-full w-full","aria-hidden":!0})}])},1347,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(775),o=e.i(56887);e.s(["default",0,function({className:i="",float:n}){let s=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=s.current,a=!1,i=()=>{},n=window.requestIdleCallback??(e=>window.setTimeout(e,200)),l=()=>new Promise(e=>n(()=>e(),{timeout:1e3})),c=!1,h=async()=>{if(c)return;c=!0;let[n,{SVGLoader:s},{RectAreaLightUniformsLib:h},{toCreasedNormals:d}]=await Promise.all([e.A(21442),e.A(80195),e.A(29113),e.A(54037)]);if(a||(await l(),a))return;h.init();let m=new n.WebGLRenderer({antialias:!0,alpha:!0,powerPreference:"high-performance"});m.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),m.setClearColor(0,0),m.toneMapping=n.AgXToneMapping,m.toneMappingExposure=.6,m.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",t.appendChild(m.domElement);let u=new n.Scene,f=new n.PerspectiveCamera(36,1,1,5e3),p=new n.PMREMGenerator(m),g=new n.Scene;for(let[e,t,a,r]of(g.background=new n.Color(132107),g.add(new n.Mesh(new n.CylinderGeometry(150,150,300,32,1,!0),new n.MeshBasicMaterial({color:"#293e38",side:n.BackSide}))),[[160,160,"#88dcc6",[150,120,120]],[120,120,"#5f9284",[-150,100,120]],[280,80,"#a2a2a2",[0,160,1]],[20,4e3,"#8de4cd",[180,20,0]],[20,4e3,"#8da59e",[-180,20,0]]])){let o=new n.Mesh(new n.PlaneGeometry(e,t),new n.MeshBasicMaterial({color:a,side:n.DoubleSide}));o.position.set(...r),o.lookAt(0,0,0),g.add(o)}let v=p.fromScene(g,.04);if(u.environment=v.texture,await l(),a)return m.dispose();for(let[e,t,a,r,o,i]of[[145,525,"#959595",13.68,[148,92,180],[-30,2,0]],[130,510,"#88dcc6",11.4,[-155,36,125],[26,-8,0]],[190,285,"#5f9284",.76,[-75,-105,115],[10,-12,0]],[280,225,"#a2a2a2",4.52,[0,155,42],[0,-12,0]],[72,3e3,"#8de4cd",10.34,[-165,18,-66],[-18,0,2]],[72,3e3,"#8da59e",10.34,[165,8,-58],[18,0,2]],[240,265,"#56887b",.38,[0,-132,72],[0,-5,0]],[165,265,"#83d9c3",5.17,[-112,-112,92],[-30,-12,4]],[155,255,"#92b7ac",4.52,[108,-116,76],[28,-10,2]],[175,490,"#959595",9.12,[112,62,-158],[10,2,0]],[150,375,"#5f9284",3.04,[-118,-34,-138],[-12,-4,0]],[260,225,"#a2a2a2",4.52,[0,138,-92],[0,-8,0]],[90,420,"#7a6cff",2.2,[-172,96,-40],[-10,0,0]],[90,420,"#4fd0ff",1.8,[172,-80,-30],[10,0,0]]]){let s=new n.RectAreaLight(a,r,e,t);s.position.set(...o),s.lookAt(...i),u.add(s)}u.add(new n.AmbientLight("#5f9284",.015));let x=new n.MeshPhysicalMaterial({color:"#4b796d",roughness:.12,metalness:.94,clearcoat:1,clearcoatRoughness:.16,specularIntensity:1,specularColor:"#959595",envMapIntensity:.29}),w=new n.MeshPhysicalMaterial({color:"#6c9c8f",roughness:.09,metalness:.9,clearcoat:1,clearcoatRoughness:.19,emissive:"#273f39",emissiveIntensity:.025,envMapIntensity:.26,iridescence:.7,iridescenceIOR:1.9,iridescenceThicknessRange:[260,720]});if(await l(),a)return m.dispose();let y=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.LOGO_VIEWBOX}">${o.LOGO_PATHS.map(e=>`<path d="${e}"/>`).join("")}</svg>`,b=new s().parse(y).paths.flatMap(e=>s.createShapes(e)),E=new n.Box2;for(let e of b)for(let t of e.getPoints(16))E.expandByPoint(t);let M=E.getSize(new n.Vector2),T=200/Math.max(M.x,M.y),_=1.45/T,A=new n.ExtrudeGeometry(b,{depth:34.5/T,bevelEnabled:!0,bevelThickness:2.4/1.45*_,bevelSize:_,bevelOffset:-.2*_,bevelSegments:8,curveSegments:16,steps:2});A.center(),A.scale(T,-T,T);let R=A.getAttribute("position");for(let e=0;e<R.count;e+=3)for(let t=0;t<3;t++){let a=R.getComponent(e+1,t);R.setComponent(e+1,t,R.getComponent(e+2,t)),R.setComponent(e+2,t,a)}if(await l(),a)return m.dispose();let L=d(A,Math.PI/6);A.dispose();let S=new n.Mesh(L,[x,w]);if(u.add(S),await m.compileAsync(u,f),a)return m.dispose();let j=window.matchMedia("(prefers-reduced-motion: reduce)").matches||(0,r.slowGL)(),P=performance.now(),N=0,C=!1,k=2*Math.PI,B=0,U=0,F=.6,I=0,D={x:0,y:0},q={x:0,y:0},z=P,O=e=>Math.max(-12,Math.min(12,e)),K=e=>{if("mouse"!==e.pointerType||j)return;let a=t.getBoundingClientRect(),r=(e.clientX-a.left)/a.width-.5;q={x:.6*((e.clientY-a.top)/a.height-.5),y:.8*r},F=O(F+.03*e.movementX),I=O(I+.03*e.movementY)},X=()=>{q={x:0,y:0}};t.addEventListener("pointermove",K),t.addEventListener("pointerleave",X);let G=e=>{let t=Math.min(.05,(e-z)/1e3);if(z=e,j)S.rotation.set(0,-.35,0);else{let a=1-Math.exp(-(1.2*t));F+=(.6-F)*a,I+=(0-I)*a,B+=F*t,U+=I*t,.6>Math.abs(I)&&(U+=(Math.round(U/k)*k-U)*(1-Math.exp(-(2.5*t))));let r=1-Math.exp(-(6*t));D={x:D.x+(q.x-D.x)*r,y:D.y+(q.y-D.y)*r},S.rotation.y=B+D.y,S.rotation.x=U+.08*Math.sin((e-P)/1e3*.5)+D.x}m.render(u,f),N=C&&!j?requestAnimationFrame(G):0},W=new IntersectionObserver(([e])=>{(C=e.isIntersecting)&&!N&&(N=requestAnimationFrame(G))}),H=new ResizeObserver(()=>{let e,a,r;e=Math.max(1,t.clientWidth),a=Math.max(1,t.clientHeight),m.setSize(e,a,!1),f.aspect=e/a,r=Math.tan(n.MathUtils.degToRad(18)),f.position.z=Math.max(290,290/f.aspect)/(2*r),f.updateProjectionMatrix(),N||G(performance.now())});W.observe(t),H.observe(t),i=()=>{cancelAnimationFrame(N),t.removeEventListener("pointermove",K),t.removeEventListener("pointerleave",X),W.disconnect(),H.disconnect(),L.dispose(),x.dispose(),w.dispose(),v.dispose(),p.dispose(),m.dispose(),m.domElement.remove()}},d=n(()=>void h(),{timeout:4e3}),m=new IntersectionObserver(([e])=>{e.isIntersecting&&(m.disconnect(),h())},{rootMargin:"100% 0px"});return m.observe(t),()=>{a=!0,(window.cancelIdleCallback??window.clearTimeout)(d),m.disconnect(),i()}},[]),(0,t.jsx)("div",{ref:s,"aria-hidden":!0,"data-part":!0,"data-float":n,className:`relative ${i}`})}])},27477,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({words:e,from:r=0}){let[o,i]=(0,a.useState)(0),[n,s]=(0,a.useState)(!1),[l,c]=(0,a.useState)(!0);return(0,a.useEffect)(()=>{let t;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let a=0,r=t=>{a=window.setTimeout(()=>{s(!0),c(!1),a=window.setTimeout(()=>{i(t=>(t+1)%e.length),s(!1),r(2600)},450)},t)},o=document.documentElement;return o.hasAttribute("data-loading")?(t=new MutationObserver(()=>{o.hasAttribute("data-loading")||(t?.disconnect(),r(2600))})).observe(o,{attributes:!0,attributeFilter:["data-loading"]}):r(2600),()=>{window.clearTimeout(a),t?.disconnect()}},[e.length]),(0,t.jsxs)("span",{className:"rot","data-intro":l||void 0,children:[(0,t.jsx)("span",{className:"sr-only",children:e.join(", ")}),(0,t.jsx)("span",{"aria-hidden":!0,className:"rot__slot","data-out":n||void 0,children:[...e[o]].map((e,a)=>(0,t.jsx)("span",{className:"rot__c",style:{"--i":l?r+a:a},children:" "===e?" ":e},`${o}-${a}`))})]})}])},30114,e=>{"use strict";e.i(47167),e.s(["BASE",0,"/kumykov"])},775,e=>{"use strict";let t=null;e.s(["slowGL",0,function(){if(null!==t)return t;let e=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});return t=!e,e?.getExtension("WEBGL_lose_context")?.loseContext(),t}])},85762,e=>{"use strict";var t=e.i(43476),a=e.i(71645);function r({children:e,start:o=0}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"sr-only",children:e}),(0,t.jsx)("span",{className:"wpop","aria-hidden":!0,children:e.split(" ").map((e,r)=>{let i=o+r;return(0,t.jsxs)(a.Fragment,{children:[r>0&&" ",(0,t.jsx)("span",{className:"wpop__w","data-side":i%2?"right":"left","data-shape":i%3?"dot":"square",style:{"--i":i},children:(0,t.jsx)("span",{className:"wpop__t",children:e})})]},r)})})]})}var o=e.i(64928),i=e.i(17658),n=e.i(18143),s=e.i(30114);let l=[{name:"Скиллекс",slug:"skillex",kind:"Сайт образовательной платформы",year:"2026",url:""},{name:"Мощонский и партнёры",slug:"mip",kind:"Сайт юридической компании",year:"2026",url:"https://marat3325.github.io/mip-site/",preview:`${s.BASE}/cases/mip-portfolio/01-hero.webp`},{name:"Проект 02",slug:"project-02",kind:"Кейс скоро появится",year:"2026",url:""},{name:"Проект 03",slug:"project-03",kind:"Кейс скоро появится",year:"2026",url:""}],c=Math.ceil(9/l.length)*l.length;function h(e){let t=Math.abs(e),a=e<0,r=t<=1?.5-1.07*t:-(.5700000000000001+(t-1)*.17),o=60*Math.pow(Math.min(t,1),.8);return{transform:`translateY(calc(var(--h) * ${(a?r-.5:.5-r).toFixed(4)})) rotateX(${(a?o:-o).toFixed(3)}deg)`,transformOrigin:a?"50% 100%":"50% 0%",fog:.5*(1-Math.exp(-.9*e*e)),hidden:t>3.5}}let d=(e,t)=>e+c*Math.round((t-e)/c);e.s(["default",0,function({at:e}){let s=(0,a.useRef)(null),m=(0,a.useRef)(null),u=(0,a.useRef)([]),f=e??0,[p,g]=(0,a.useState)((Math.round(f)%l.length+l.length)%l.length);(0,a.useEffect)(()=>{let t=s.current,a=m.current;if(void 0!==e||!t||!a)return;let r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=0,i=0,n=0,c=0,f=0,p=0,v=()=>{u.current.forEach((e,t)=>{if(!e)return;let a=h(d(t,c)-c);e.style.transform=a.transform,e.style.transformOrigin=a.transformOrigin,e.style.visibility=a.hidden?"hidden":"",e.style.setProperty("--fog",a.fog.toFixed(3))}),g((Math.round(c)%l.length+l.length)%l.length)},x=e=>{let t=Math.min(64,e-(p||e))/1e3;p=e;let a=1-Math.exp(-12*t);i+=(o-i)*a,n+=(i-n)*a,c+=(n-c)*a,Math.abs(o-c)+Math.abs(o-i)+Math.abs(o-n)<5e-4?(c=i=n=o,f=0):f=requestAnimationFrame(x),v()},w=()=>{let e=t.getBoundingClientRect(),s=e.height-a.offsetHeight,h=s>0?Math.min(1,Math.max(0,-e.top/s)):0,d=Math.min(l.length-1,Math.floor(h*l.length));if(d!==o){if(o=d,r)return c=i=n=o,v();f||(p=0,f=requestAnimationFrame(x))}};return w(),window.addEventListener("scroll",w,{passive:!0}),window.addEventListener("resize",w),()=>{cancelAnimationFrame(f),window.removeEventListener("scroll",w),window.removeEventListener("resize",w)}},[e]);let v=l[p];return(0,t.jsxs)("section",{ref:s,id:"projects",className:`cd${void 0!==e?" cd--still":""}`,style:{"--n":l.length},"aria-labelledby":"projects-title",children:[(0,t.jsx)("h2",{id:"projects-title",className:"sr-only",children:"Последние проекты"}),(0,t.jsx)("ul",{className:"sr-only",children:l.map(e=>(0,t.jsxs)("li",{children:[e.name," — ",e.kind.toLowerCase(),", ",e.year]},e.slug))}),(0,t.jsxs)("div",{ref:m,className:"cd__stage","data-stage":!0,children:[(0,t.jsx)("div",{className:"cd__drum","aria-hidden":!0,"data-float":"1",children:Array.from({length:c},(e,a)=>{let r=l[a%l.length],o=h(d(a,f)-f);return(0,t.jsxs)("div",{ref:e=>{u.current[a]=e},className:"cd__win",style:{transform:o.transform,transformOrigin:o.transformOrigin,visibility:o.hidden?"hidden":void 0,"--fog":o.fog.toFixed(3),"--k":Math.min(4,Math.round(Math.abs(d(a,f)-f)))},children:[(0,t.jsx)("div",{className:"cd__bar",children:(0,t.jsx)("span",{className:"cd__slug",children:r.slug})}),(0,t.jsx)("div",{className:`cd__screen${"preview"in r?" cd__screen--image":""}`,children:"preview"in r?(0,t.jsx)("img",{src:r.preview,alt:"",loading:"lazy",decoding:"async",draggable:!1}):(0,t.jsxs)("span",{children:["Скрин проекта · ",r.name]})})]},a)})}),(0,t.jsxs)("div",{className:"cd__label","data-float":"2",children:[(0,t.jsx)("h3",{className:"cd__name",children:(0,t.jsx)(r,{children:v.name})},v.slug),(0,t.jsx)("p",{className:"cd__desc",children:`${(0,n.nb)(v.kind)} \xb7 ${v.year}`}),(0,t.jsxs)("a",{href:v.url||void 0,target:"_blank",rel:"noopener noreferrer","aria-disabled":!v.url||void 0,className:`${o.CTA} cta--big cd__cta group`,children:[(0,t.jsxs)("span",{className:"roll z-[2] whitespace-nowrap",children:[(0,t.jsx)("span",{children:"Смотреть сайт"}),(0,t.jsx)("span",{"aria-hidden":!0,children:"Смотреть сайт"})]}),v.url&&(0,t.jsx)("span",{className:"sr-only",children:" (откроется в новой вкладке)"}),(0,t.jsx)("span",{"aria-hidden":!0,className:"cta-disc relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full",children:(0,t.jsx)("span",{className:"arrow-fly relative z-[1]",children:(0,t.jsx)(i.ArrowUpRight,{size:20})})})]})]})]})]})}],85762)},1696,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(64928),o=e.i(18143);let i=[{name:"Одностраничный сайт",body:"Одна страница под одну цель: продать услугу или собрать заявки.",price:"30 000 ₽",from:!0},{name:"Многостраничный сайт",body:"Несколько страниц, чтобы показать компанию целиком: услуги, о вас, контакты.",price:"40 000 ₽",from:!0},{name:"Интернет-магазин",body:"Каталог, корзина, оплата и доставка — магазин, который продаёт сам.",price:"45 000 ₽",from:!0}],n=e=>e>=1?1:1-Math.pow(2,-10*e);function s({on:e}){let r=(0,a.useRef)(null),[o,i]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=new ResizeObserver(([e])=>i([e.contentRect.width,e.contentRect.height]));return e.observe(r.current),()=>e.disconnect()},[]);let l=(0,a.useMemo)(()=>{if(!o)return null;let[e,t]=[o[0]-1,o[1]-1],a=Math.min(22,e/2,t/2),r=Math.PI*a/2,i=e-2*a,n=t-2*a,s=2*i+2*n+4*r,l=[i,i+r+n,2*i+2*r+n,2*i+3*r+2*n];return{w:o[0],h:o[1],r:a,len:r+18,loop:s,rest:l.map(e=>-(e-9)),lit:l.map((e,t)=>-((3===t?l[0]+s:l[t+1])-9))}},[o]),c=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{if(!l)return;let t=e?l.lit:l.rest,a=c.current;c.current={on:e,at:t},a&&a.on!==e&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&r.current.querySelectorAll("rect").forEach((e,r)=>{var o,i,s;let c,h=e.getAnimations().length>0?parseFloat(getComputedStyle(e).strokeDashoffset):a.at[r];e.getAnimations().forEach(e=>e.cancel()),e.animate((o=t[r],i=l.len,s=l.loop,c=o-h,Array.from({length:37},(e,t)=>{let a=t/36,r=n(a),o=n(Math.min(1,a+1e3/60/800))-r,l=36===t?0:Math.min(1.6*i,.8*Math.abs(c)*o),d=h+c*r;return{offset:a,strokeDasharray:`${i+l} ${s-i-l}`,strokeDashoffset:`${c<0?d+l:d}px`}})),{duration:800})})},[e,l]),(0,t.jsx)("svg",{ref:r,className:"pc__corners","aria-hidden":!0,children:l&&(e?l.lit:l.rest).map((e,a)=>(0,t.jsx)("rect",{x:"0.5",y:"0.5",width:l.w-1,height:l.h-1,rx:l.r,style:{strokeDasharray:`${l.len} ${l.loop-l.len}`,strokeDashoffset:`${e}px`}},a))})}function l({c:e,lit:i,n}){let c=(0,a.useRef)(null),[h,d]=(0,a.useState)(i);return(0,a.useEffect)(()=>{if(i||!window.matchMedia("(hover: none)").matches)return;let e=new IntersectionObserver(([e])=>d(e.isIntersecting),{rootMargin:"-35% 0px -35% 0px"});return e.observe(c.current),()=>e.disconnect()},[i]),(0,t.jsxs)("article",{ref:c,className:"pc","data-float":n+1,"data-lit":h||void 0,onPointerEnter:e=>"touch"!==e.pointerType&&!i&&d(!0),onPointerLeave:e=>"touch"!==e.pointerType&&!i&&d(!1),onFocus:()=>!i&&d(!0),onBlur:e=>!e.currentTarget.contains(e.relatedTarget)&&!i&&d(!1),children:[(0,t.jsx)(s,{on:h}),(0,t.jsxs)("div",{className:"pc__wall",children:[(0,t.jsx)("p",{className:"pc__hint","aria-hidden":!0,children:(0,t.jsx)("span",{children:"Наведите"})}),(0,t.jsxs)("p",{className:"pc__price",children:[(0,t.jsx)("span",{className:"pc__from",style:e.from?void 0:{visibility:"hidden"},children:"от"}),(0,t.jsx)("span",{className:"pc__sum",children:e.price})]}),(0,t.jsxs)("span",{className:"pc__lamp","aria-hidden":!0,children:[(0,t.jsx)("span",{className:"pc__panel"}),(0,t.jsx)("span",{className:"pc__beam"})]}),(0,t.jsxs)("div",{className:"pc__foot",children:[(0,t.jsx)("h3",{className:"pc__name",children:e.name}),(0,t.jsx)("p",{className:"pc__body",children:(0,o.nb)(e.body)}),(0,t.jsx)("div",{className:"pc__cta",children:(0,t.jsx)(r.default,{big:!0})})]})]})]})}e.s(["default",0,function({lit:e=!1}){return(0,t.jsxs)("section",{id:"pricing",className:"wrap pcs","aria-labelledby":"pricing-title",children:[(0,t.jsx)("h2",{id:"pricing-title",className:"sr-only",children:"Услуги и цены"}),i.map((a,r)=>(0,t.jsx)(l,{c:a,lit:e,n:r},a.name))]})}])},60667,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(30114);let o=[{name:"Мощонский и партнёры",image:"01-hero.webp",r:1.83},{name:"Факты и показатели",image:"02-facts.webp",r:1.25},{name:"Услуги",image:"03-services.webp",r:1.83},{name:"О компании",image:"04-about.webp",r:1.25},{name:"Управляющий партнёр",image:"05-partner.webp",r:1.83},{name:"Экосистема",image:"06-ecosystem.webp",r:1.25},{name:"Digestoroom",image:"07-podcast.webp",r:1.83},{name:"Награды",image:"08-awards.webp",r:1.25},{name:"Кейсы",image:"09-cases.webp",r:1.83},{name:"Контакты",image:"10-contacts.webp",r:1.25}];e.s(["default",0,function(){let e=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=e.current,a=t?.parentElement;if(!t||!a)return;let r=window.matchMedia("(prefers-reduced-motion: reduce)"),o=null,i=!1,n=()=>{if(r.matches){o?.cancel(),o=null;return}let e=t.getBoundingClientRect().width/2/48*1e3;if(e<=0)return;let a=o?.effect;if(o&&a){let t=a.getComputedTiming().progress??0;a.updateTiming({duration:e}),o.currentTime=t*e;return}o=t.animate([{transform:"translate3d(0, 0, 0)"},{transform:"translate3d(-50%, 0, 0)"}],{duration:e,iterations:1/0}),i||o.pause()},s=new IntersectionObserver(([e])=>{(i=e.isIntersecting)?o?.play():o?.pause()}),l=new ResizeObserver(n);return s.observe(a),l.observe(t),r.addEventListener("change",n),n(),()=>{o?.cancel(),s.disconnect(),l.disconnect(),r.removeEventListener("change",n)}},[]),(0,t.jsxs)("section",{id:"showreel",className:"reel","aria-labelledby":"reel-title","data-stage":!0,children:[(0,t.jsx)("h2",{id:"reel-title",className:"sr-only",children:"Шоурил: последние работы"}),(0,t.jsx)("div",{ref:e,className:"reel__track",children:[0,1].flatMap(e=>o.map((a,o)=>(0,t.jsxs)("div",{className:"reel__card reel__card--image","aria-hidden":1===e||void 0,style:{"--ar":a.r,"--n":o},children:[(0,t.jsx)("img",{className:"reel__image",src:r.BASE+"/cases/mip-portfolio/"+a.image,alt:"",loading:"lazy",decoding:"async",draggable:!1}),(0,t.jsx)("span",{className:"reel__caption",children:a.name})]},e+"-"+a.image)))})]})}])},18143,e=>{"use strict";e.s(["nb",0,function(e){return e.replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s+/g,"$1$2 ").replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s+/g,"$1$2 ").replace(/\s+—/g," —")}])}]);