(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,94366,e=>{"use strict";var t=e.i(43476);function a(e){if(e.defaultPrevented||0!==e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=document.documentElement;if(t.hasAttribute("data-case-opening"))return;let a=()=>{t.removeAttribute("data-case-opening"),window.removeEventListener("pageshow",a)};t.setAttribute("data-case-opening",""),window.addEventListener("pageshow",a,{once:!0}),window.setTimeout(a,5e3)}e.s(["default",0,function(e){return(0,t.jsx)("a",{...e,onClick:a})}])},73984,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({children:e,immediate:r=!1}){let i=(0,a.useRef)(null),o=function(e,t=!1){let[r,i]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{if(t)return void i(!0);let a=e.current;if(!a)return;let r=new IntersectionObserver(([e])=>{e.isIntersecting&&(i(!0),r.disconnect())},{rootMargin:"0px 0px -20% 0px"});return r.observe(a),()=>r.disconnect()},[e,t]),r}(i,r),n=0;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"sr-only",children:e}),(0,t.jsx)("span",{ref:i,"aria-hidden":!0,className:"chars","data-in":!!o||void 0,children:e.split(" ").map((e,r)=>(0,t.jsxs)(a.Fragment,{children:[r>0&&" ",(0,t.jsx)("span",{className:"chars__w",children:[...e].map(e=>(0,t.jsx)("span",{className:"chars__c",style:{"--i":n++},children:e},n))})]},r))})]})}],73984)},81749,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({className:e=""}){let[r,i]=(0,a.useState)(null);return(0,a.useEffect)(()=>{let e=()=>i(new Date().toLocaleTimeString("ru-RU",{hour12:!1}));e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[]),(0,t.jsx)("time",{className:e,"data-part":!0,children:r??"--:--:--"})}])},67572,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({children:e}){let r=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=r.current,t=e.parentElement,a=a=>{"mouse"===a.pointerType&&function(e,t,a,r=e){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=r.getBoundingClientRect(),o=e=>Math.min(1,Math.max(0,e)),n=o((t-(i.left+i.width/2))/r.offsetWidth+.5),s=o((a-(i.top+i.height/2))/r.offsetHeight+.5);e.style.setProperty("--rx",`${(.5-s)*12}deg`),e.style.setProperty("--ry",`${(n-.5)*12}deg`)}(e,a.clientX,a.clientY,t)},i=()=>(function(e){for(let t of["--rx","--ry"])e.style.removeProperty(t)})(e);return t.addEventListener("pointermove",a),t.addEventListener("pointerleave",i),()=>{t.removeEventListener("pointermove",a),t.removeEventListener("pointerleave",i)}},[]),(0,t.jsx)("div",{ref:r,className:"hero-tilt absolute inset-0",children:e})}],67572)},16310,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let r="KUMYKOV",i=`#version 300 es
precision highp float;
const vec2 verts[3] = vec2[3](vec2(-1.,-1.), vec2(3.,-1.), vec2(-1.,3.));
void main(){ gl_Position = vec4(verts[gl_VertexID], 0., 1.); }`,o=`vec2 hash2(vec2 p){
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

`,n=`#version 300 es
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

${o}float smin(float a, float b, float k){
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
}`;function s(e,t,a,r,i,o,n){o[0]=0,n[0]=-1e20,n[1]=1e20,i[0]=e[t];for(let s=1,l=0,c=0;s<r;s++){i[s]=e[t+s*a];let r=s*s;do{let e=o[l];c=(i[s]-i[e]+r-e*e)/(s-e)/2}while(c<=n[l]&&--l>-1)o[++l]=s,n[l]=c,n[l+1]=1e20}for(let s=0,l=0;s<r;s++){for(;n[l+1]<s;)l++;let r=o[l],c=s-r;e[t+s*a]=i[r]+c*c}}function l(e,t,a){let r=Math.max(t,a),i=new Float64Array(r),o=new Uint16Array(r),n=new Float64Array(r+1);for(let r=0;r<t;r++)s(e,r,t,a,i,o,n);for(let r=0;r<a;r++)s(e,r*t,1,t,i,o,n)}let c=e=>Math.min(1,Math.max(0,e)),d=(e,t,a)=>{let r=c((a-e)/(t-e));return r*r*(3-2*r)};e.s(["MERCURY",0,o,"VERT",0,i,"default",0,function(){let e=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=e.current;if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let a=0,o=()=>{},s=()=>{let e=t.getContext("webgl2",{antialias:!1,alpha:!1,failIfMajorPerformanceCaveat:!0});if(!e)return;let s=e.getExtension("WEBGL_debug_renderer_info"),h=s?String(e.getParameter(s.UNMASKED_RENDERER_WEBGL)):"";if(/SwiftShader|llvmpipe|WARP|Basic Render Driver/i.test(h))return;let m=e.createProgram(),u=e.createShader(e.VERTEX_SHADER),f=e.createShader(e.FRAGMENT_SHADER);if(!m||!u||!f)return;let p=e.getExtension("KHR_parallel_shader_compile");e.shaderSource(u,i),e.shaderSource(f,n),e.compileShader(u),e.compileShader(f),e.attachShader(m,u),e.attachShader(m,f),e.linkProgram(m);let v=()=>{};o=()=>{v(),e.deleteShader(u),e.deleteShader(f),e.deleteProgram(m)};let g=()=>{if(!e.isContextLost()){var i;let o,n,s,h,u,f,x,w,b,y,E,_,A,M,R,T,L,S,j,B,N,P,C,k,U,F,I,O,q,D,$,K,z,X,H,G,W,Y,V,J,Q,Z,ee,et,ea;if(p&&!e.getProgramParameter(m,p.COMPLETION_STATUS_KHR)){a=requestAnimationFrame(g);return}e.getProgramParameter(m,e.LINK_STATUS)&&(n=(o=new URLSearchParams(window.location.search)).has("t")?Number(o.get("t")):null,e.useProgram(m),s=e.createVertexArray(),e.bindVertexArray(s),h={sdf:e.getUniformLocation(m,"uSdf"),mask:e.getUniformLocation(m,"uMask"),settled:e.getUniformLocation(m,"uSettled"),res:e.getUniformLocation(m,"uRes"),time:e.getUniformLocation(m,"uTime"),front:e.getUniformLocation(m,"uFront"),headY:e.getUniformLocation(m,"uHeadY"),bow:e.getUniformLocation(m,"uBow"),k:e.getUniformLocation(m,"uK"),word:e.getUniformLocation(m,"uWord"),tilt:e.getUniformLocation(m,"uTilt"),caps:e.getUniformLocation(m,"uCaps"),ballCount:e.getUniformLocation(m,"uBallCount"),ballBox:e.getUniformLocation(m,"uBallBox"),flow:e.getUniformLocation(m,"uFlow"),glowAmt:e.getUniformLocation(m,"uGlowAmt"),disp:e.getUniformLocation(m,"uDisp"),chroma:e.getUniformLocation(m,"uChroma")},e.uniform1i(h.sdf,0),e.uniform1i(h.mask,1),e.uniform1i(h.caps,2),e.uniform1f(h.flow,1),e.uniform1f(h.glowAmt,.28),e.uniform1f(h.disp,1),e.uniform1f(h.chroma,.5),f=(u=t=>{let a=e.createTexture();return e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),a})(0),x=u(1),w=u(2),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),b=new Float32Array(1280),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,160,2,0,e.RGBA,e.FLOAT,b),E=(y=document.createElement("canvas")).getContext("2d"),A=(_=document.createElement("canvas")).getContext("2d",{willReadFrequently:!0}),M=getComputedStyle(document.documentElement).getPropertyValue("--font-anton").trim()||"Anton",R=e=>`${e}px ${M}, sans-serif`,T={xL:-.5,xR:.5,yC:0,capH:.4},L={c:0,half:.2},S=1,j=0,B=0,N=()=>{let a=Math.min(window.devicePixelRatio||1,1.5)*S,i=Math.round(t.clientWidth*a),o=Math.round(t.clientHeight*a);i&&o&&(i!==j||o!==B)&&(j=i,B=o,t.width=i,t.height=o,e.viewport(0,0,i,o),e.uniform2f(h.res,i,o),((a,i)=>{let o=a,n=i;y.width=o,y.height=n,E.textBaseline="middle";let s=e=>{E.font=R(e);let t=0;for(let e of r)t+=E.measureText(e).width;return t+-.026*e*(r.length-1)},c=.93*o/.78,d=200*c/s(200);for(let e=0;e<4;e++)d*=c/s(d);let m=e=>{E.font=R(e);let t=E.measureText(r);return{asc:t.actualBoundingBoxAscent,desc:t.actualBoundingBoxDescent}},u=m(d),p=u.asc+u.desc;p>.74*n&&(d*=.74*n/p,u=m(d));let v=s(d),g=document.createElement("canvas"),w=g.getContext("2d"),b=.35*d,M=.7*d;g.width=Math.ceil(v+2*b),g.height=Math.ceil(u.asc+u.desc+2*M),w.font=R(d),w.textBaseline="middle",w.textAlign="left",w.fillStyle="#fff";let S=-.026*d,j=[...r].map(e=>w.measureText(e).width),B=b,N=M+u.asc;for(let e=0;e<r.length;e++)w.fillText(r[e],B,N),B+=j[e]+S;let P=.78*g.width,C=g.height;{let e=w.measureText("K"),t=n/2-C/2+N-e.actualBoundingBoxAscent,a=n/2-C/2+N+e.actualBoundingBoxDescent;L.c=(n/2-(t+a)/2)/n,L.half=((a-t)/2-1.5)/n}E.clearRect(0,0,o,n),E.imageSmoothingEnabled=!0,E.imageSmoothingQuality="high",E.drawImage(g,o/2-P/2,n/2-C/2,P,C),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,x),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,y),o=Math.ceil(o/2),n=Math.ceil(n/2),_.width=o,_.height=n,A.imageSmoothingEnabled=!0,A.imageSmoothingQuality="high",A.drawImage(y,0,0,o,n);let k=A.getImageData(0,0,o,n).data,U=o*n,F=new Float64Array(U),I=new Float64Array(U),O=o,q=0,D=n,$=0;for(let e=0;e<U;e++){let t=k[4*e+3]/255;if(0===t){F[e]=1e20,I[e]=0;continue}let a=e%o,r=e/o|0;if(a<O&&(O=a),a>q&&(q=a),r<D&&(D=r),r>$&&($=r),1===t)F[e]=0,I[e]=1e20;else{let a=.5-t;F[e]=a>0?a*a:0,I[e]=a<0?a*a:0}}l(F,o,n),l(I,o,n);let K=new Float32Array(U);for(let e=0;e<n;e++){let t=e*o,a=(n-1-e)*o;for(let e=0;e<o;e++)K[a+e]=(Math.sqrt(F[t+e])-Math.sqrt(I[t+e]))/n}if(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,f),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.R16F,o,n,0,e.RED,e.FLOAT,K),q>=O){T.xL=(O-o/2)/n,T.xR=(q+1-o/2)/n,T.yC=(n/2-(D+$+1)/2)/n,T.capH=($+1-D)/n;let e=t.parentElement;e?.style.setProperty("--hero-ink-top",`${D/n*t.clientHeight}px`),e?.style.setProperty("--hero-ink-bottom",`${(n-$-1)/n*t.clientHeight}px`)}e.uniform4f(h.word,T.xL,T.xR,T.yC,T.capH)})(i,o))},i=0x1352834,P=()=>{let e=Math.imul((i=i+0x6d2b79f5|0)^i>>>15,1|i);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000},C=Array.from({length:34},()=>{let e=.2+.55*P();return{fx:2*P()-1,fy:2*P()-1,leave:e,spare:P(),r:.02+.028*P(),bend:(2*P()-1)*.35,phase:6.28*P()}}),k=()=>[T.xL+.06*T.capH,T.xR-.08*T.capH],U=e=>{let t=-(Math.cos(Math.PI*c((e-1.05)/2.2))-1)/2,[a,r]=k();return[a+(r-a)*t,L.c,t]},F=(e,t,a)=>{let r=e.fx*a*.47,i=.44*e.fy,o=Math.max(t,e.leave),n=r+.003*Math.sin(1.7*Math.min(t,e.leave)+e.phase),s=i+.003*Math.cos(1.3*Math.min(t,e.leave)+e.phase),[l,d]=U(e.leave-.35),h=Math.max(.2,Math.sqrt(2*Math.hypot(l-n,d-s)*(1+Math.abs(e.bend))/3.2)),m=e.leave+h,u=c((o-e.leave)/h),[f,p]=U(Math.min(o,m)-.35),v=(n+f)/2-(p-s)*e.bend,g=(s+p)/2+(f-n)*e.bend,x=u*u,w=2*(1-x)*(v-n)+2*x*(f-v),b=2*(1-x)*(g-s)+2*x*(p-g),y=Math.hypot(w,b)||1;return{x:(1-x)*(1-x)*n+2*(1-x)*x*v+x*x*f,y:(1-x)*(1-x)*s+2*(1-x)*x*g+x*x*p,k:u,ux:w/y,uy:b/y,speed:2*y*u/h,lagSpeed:2*y*c(u-.08/h)/h}},I=!1,O=performance.now(),q=0,D=!0,$=!1,K={x:0,y:0,tx:0,ty:0},z=0,X=t.closest("section")??document.body,H=e=>{if("mouse"!==e.pointerType)return;let t=X.getBoundingClientRect();K.tx=Math.max(-1,Math.min(1,(e.clientX-t.left)/t.width*2-1)),K.ty=Math.max(-1,Math.min(1,1-(e.clientY-t.top)/t.height*2))},G=()=>{K.tx=0,K.ty=0},X.addEventListener("pointermove",H),X.addEventListener("pointerleave",G),W=0,Y=0,V=a=>{let r=z?a-z:0;r&&r<100&&"visible"===document.visibilityState&&(W+=r,90==++Y&&(W/Y>24&&S>.6&&(S=Math.max(.6,.75*S),N()),W=Y=0));let i=n??(a-O)/1e3,o=1-Math.exp(-(Math.min(64,a-(z||a))/1e3*4.2));z=a,K.x+=(K.tx-K.x)*o,K.y+=(K.ty-K.y)*o,e.uniform2f(h.tilt,K.x,K.y),e.uniform1f(h.time,i),((t,a)=>{let r=T.capH/.48,i=d(1.05-.1,1.6,t),o=.9+-.78*i,n=0,s=1/0,l=1/0,c=-1/0,m=-1/0,u=(e,t,a,r,i,o,d,h)=>{if(a<=5e-4||n>=160)return;b.set([e,t,a,d],4*n),b.set([r,i,Math.max(o,2e-4),h],(160+n)*4),n++;let u=1+d;s=Math.min(s,e-a*u,r-o*u),c=Math.max(c,e+a*u,r+o*u),l=Math.min(l,t-a*u,i-o*u),m=Math.max(m,t+a*u,i+o*u)},f=.065*T.capH*d(.5,1.3,t)*(1-d(3.2,3.8,t));if(f*(1-i)>0){let e=null;for(let a=0;a<18;a++){let[r,o]=U(t-.03*a),n=f*(1-i)*Math.pow(1-a/18,.35)*(1+.14*Math.sin(1.1*a-10*t))*(0===a?1.12:1);e&&u(e[0],e[1],e[2],r,o,n,0,0),e=[r,o,n]}}if(f>0&&i>0){let[e,a]=U(t),n=null;for(let s=0;s<9;s++){let l=-1+2*s/8,c=f*(.62+.25*Math.sin(5.5*l-9*t+1.2))*(1-.35*l*l)*(.55+.45*i),h=.87*f*.65*(.55+.45*i)*1.02,m=a+l*Math.max(0,L.half*i-h),p=m-a,v=r*i*(.007*Math.sin(5.5*l-9*t)+.004*Math.sin(9*l+12.5*t)),g=e-o/r*p*p+v;if(n&&u(n[0],n[1],n[2],g,m,c,.02,s),n=[g,m,c],s%2==1){let e=r*d(.6,1,i)*(.018+.03*(.5+.5*Math.sin(3.1*l+6*t+1.7*s)));e>0&&u(g,m,.75*c,g-e,m+l*r*.003,.34*c,.04,2.3*s)}}}let p=d(0,.35,t);for(let e=0;e<34;e++){let r=C[e],i=F(r,t,a);if(i.k>=1)continue;let o=d(.9,2.8,i.lagSpeed),{x:n,y:s,ux:l,uy:c}=i,h=r.r*T.capH*p*(1-d(.9,1,i.k)),m=.035+(.035+.16*Math.exp(-(5*t)))*(1-d(r.leave,r.leave+.3,t)),f=.35+.2*(7.13*r.phase%1),v=3.7*r.phase%1>.45,g=h*(.15+1.3*o);u(n,s,h*(1-.15*o),n+l*g,s+c*g,h*(.85-.5*o),m,r.phase);let x=h*(.4+4*o);if(u(n+l*x,s+c*x,h*f,n+l*x,s+c*x,h*f,.05,r.phase+1),v){let e=h*(.6+2.2*o);u(n-l*e,s-c*e,.3*h*o,n-l*e,s-c*e,.3*h*o,0,0)}}e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,w),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texSubImage2D(e.TEXTURE_2D,0,0,0,160,2,e.RGBA,e.FLOAT,b),e.uniform1i(h.ballCount,n),e.uniform1f(h.k,r);let v=.15*r;e.uniform4f(h.ballBox,s-v,l-v,c+v,m+v);let g=-10,[x,y,E]=U(t);if(t>=1.05){let[e,t]=k();g=x-.004*r-(e-T.xL+.02*r)*(1-d(0,.15,E))+(T.xR-t+.1*r)*d(.85,1,E)}e.uniform1f(h.front,g),e.uniform1f(h.settled,d(3.8,4.1,t)),e.uniform1f(h.headY,y),e.uniform1f(h.bow,o)})(i-.25,t.width/t.height),e.drawArrays(e.TRIANGLES,0,3),t.hasAttribute("data-drawn")||t.setAttribute("data-drawn",""),(q=D&&!document.hidden?requestAnimationFrame(V):0)||(z=0)},(J=new ResizeObserver(N)).observe(t),(Q=new IntersectionObserver(([e])=>{(D=e.isIntersecting)&&$&&!q&&!I&&!document.hidden&&(q=requestAnimationFrame(V))})).observe(t),Z=()=>{D&&$&&!q&&!document.hidden&&(q=requestAnimationFrame(V))},ee=()=>{I=!0,cancelAnimationFrame(q),t.removeAttribute("data-drawn")},document.addEventListener("visibilitychange",Z),t.addEventListener("webglcontextlost",ee),et=()=>{I||(N(),O=performance.now()-4350*!document.documentElement.hasAttribute("data-loading"),$=!0,q=requestAnimationFrame(V))},ea=()=>new Promise(e=>{let t=document.documentElement.getAttribute("data-loading");if(null===t||"leaving"===t)return e();window.addEventListener("loader-leave",()=>e(),{once:!0})}),document.fonts?document.fonts.load(`400 200px ${M}`).catch(()=>{}).then(ea).then(et):ea().then(et),v=()=>{for(let a of(I=!0,cancelAnimationFrame(q),J.disconnect(),Q.disconnect(),document.removeEventListener("visibilitychange",Z),t.removeEventListener("webglcontextlost",ee),X.removeEventListener("pointermove",H),X.removeEventListener("pointerleave",G),t.removeAttribute("data-drawn"),e.deleteVertexArray(s),[f,x,w]))e.deleteTexture(a)})}};a=requestAnimationFrame(g)};return a=requestAnimationFrame(()=>{a=requestAnimationFrame(s)}),()=>{cancelAnimationFrame(a),o()}},[]),(0,t.jsx)("canvas",{ref:e,className:"absolute inset-0 h-full w-full","aria-hidden":!0})}])},1347,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let r=null;var i=e.i(30114),o=e.i(56887);let n="(max-width: 767.98px), (pointer: coarse)";e.s(["default",0,function({className:s="",float:l,mobilePoster:c=!1}){let d=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=d.current;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||c&&window.matchMedia(n).matches)return;let a=!1,i=()=>{},s=window.requestIdleCallback??(e=>window.setTimeout(e,200)),l=()=>new Promise(e=>s(()=>e(),{timeout:1e3})),h=!1,m=async()=>{if(h||function(){if(null!==r)return r;let e=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});return r=!e,e?.getExtension("WEBGL_lose_context")?.loseContext(),r}())return;h=!0;let[n,{SVGLoader:s},{RectAreaLightUniformsLib:c},{toCreasedNormals:d}]=await Promise.all([e.A(21442),e.A(80195),e.A(29113),e.A(54037)]);if(a||(await l(),a))return;c.init();let m=new n.WebGLRenderer({antialias:!0,alpha:!0,powerPreference:"high-performance"});m.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),m.setClearColor(0,0),m.toneMapping=n.AgXToneMapping,m.toneMappingExposure=.6,m.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";let u=new n.Scene,f=new n.PerspectiveCamera(36,1,1,5e3),p=new n.PMREMGenerator(m),v=new n.Scene;for(let[e,t,a,r]of(v.background=new n.Color(132107),v.add(new n.Mesh(new n.CylinderGeometry(150,150,300,32,1,!0),new n.MeshBasicMaterial({color:"#293e38",side:n.BackSide}))),[[160,160,"#88dcc6",[150,120,120]],[120,120,"#5f9284",[-150,100,120]],[280,80,"#a2a2a2",[0,160,1]],[20,4e3,"#8de4cd",[180,20,0]],[20,4e3,"#8da59e",[-180,20,0]]])){let i=new n.Mesh(new n.PlaneGeometry(e,t),new n.MeshBasicMaterial({color:a,side:n.DoubleSide}));i.position.set(...r),i.lookAt(0,0,0),v.add(i)}let g=p.fromScene(v,.04);if(u.environment=g.texture,await l(),a)return m.dispose();for(let[e,t,a,r,i,o]of[[145,525,"#959595",13.68,[148,92,180],[-30,2,0]],[130,510,"#88dcc6",11.4,[-155,36,125],[26,-8,0]],[190,285,"#5f9284",.76,[-75,-105,115],[10,-12,0]],[280,225,"#a2a2a2",4.52,[0,155,42],[0,-12,0]],[72,3e3,"#8de4cd",10.34,[-165,18,-66],[-18,0,2]],[72,3e3,"#8da59e",10.34,[165,8,-58],[18,0,2]],[240,265,"#56887b",.38,[0,-132,72],[0,-5,0]],[165,265,"#83d9c3",5.17,[-112,-112,92],[-30,-12,4]],[155,255,"#92b7ac",4.52,[108,-116,76],[28,-10,2]],[175,490,"#959595",9.12,[112,62,-158],[10,2,0]],[150,375,"#5f9284",3.04,[-118,-34,-138],[-12,-4,0]],[260,225,"#a2a2a2",4.52,[0,138,-92],[0,-8,0]],[90,420,"#7a6cff",2.2,[-172,96,-40],[-10,0,0]],[90,420,"#4fd0ff",1.8,[172,-80,-30],[10,0,0]]]){let s=new n.RectAreaLight(a,r,e,t);s.position.set(...i),s.lookAt(...o),u.add(s)}u.add(new n.AmbientLight("#5f9284",.015));let x=new n.MeshPhysicalMaterial({color:"#4b796d",roughness:.12,metalness:.94,clearcoat:1,clearcoatRoughness:.16,specularIntensity:1,specularColor:"#959595",envMapIntensity:.29}),w=new n.MeshPhysicalMaterial({color:"#6c9c8f",roughness:.09,metalness:.9,clearcoat:1,clearcoatRoughness:.19,emissive:"#273f39",emissiveIntensity:.025,envMapIntensity:.26,iridescence:.7,iridescenceIOR:1.9,iridescenceThicknessRange:[260,720]});if(await l(),a)return m.dispose();let b=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.LOGO_VIEWBOX}">${o.LOGO_PATHS.map(e=>`<path d="${e}"/>`).join("")}</svg>`,y=new s().parse(b).paths.flatMap(e=>s.createShapes(e)),E=new n.Box2;for(let e of y)for(let t of e.getPoints(16))E.expandByPoint(t);let _=E.getSize(new n.Vector2),A=200/Math.max(_.x,_.y),M=1.45/A,R=new n.ExtrudeGeometry(y,{depth:34.5/A,bevelEnabled:!0,bevelThickness:2.4/1.45*M,bevelSize:M,bevelOffset:-.2*M,bevelSegments:8,curveSegments:16,steps:2});R.center(),R.scale(A,-A,A);let T=R.getAttribute("position");for(let e=0;e<T.count;e+=3)for(let t=0;t<3;t++){let a=T.getComponent(e+1,t);T.setComponent(e+1,t,T.getComponent(e+2,t)),T.setComponent(e+2,t,a)}if(await l(),a)return m.dispose();let L=d(R,Math.PI/6);R.dispose();let S=new n.Mesh(L,[x,w]);if(u.add(S),await m.compileAsync(u,f),a)return m.dispose();let j=window.matchMedia("(prefers-reduced-motion: reduce)").matches,B=performance.now(),N=0,P=!1,C=2*Math.PI,k=0,U=0,F=.6,I=0,O={x:0,y:0},q={x:0,y:0},D=B,$=e=>Math.max(-12,Math.min(12,e)),K=e=>{if("mouse"!==e.pointerType||j)return;let a=t.getBoundingClientRect(),r=(e.clientX-a.left)/a.width-.5;q={x:.6*((e.clientY-a.top)/a.height-.5),y:.8*r},F=$(F+.03*e.movementX),I=$(I+.03*e.movementY)},z=()=>{q={x:0,y:0}};t.addEventListener("pointermove",K),t.addEventListener("pointerleave",z);let X=e=>{let a=Math.min(.05,(e-D)/1e3);if(D=e,j)S.rotation.set(0,-.35,0);else{let t=1-Math.exp(-(1.2*a));F+=(.6-F)*t,I+=(0-I)*t,k+=F*a,U+=I*a,.6>Math.abs(I)&&(U+=(Math.round(U/C)*C-U)*(1-Math.exp(-(2.5*a))));let r=1-Math.exp(-(6*a));O={x:O.x+(q.x-O.x)*r,y:O.y+(q.y-O.y)*r},S.rotation.y=k+O.y,S.rotation.x=U+.08*Math.sin((e-B)/1e3*.5)+O.x}m.render(u,f),m.domElement.isConnected||(t.appendChild(m.domElement),t.setAttribute("data-rendered","")),N=P&&!j?requestAnimationFrame(X):0},H=new IntersectionObserver(([e])=>{(P=e.isIntersecting)&&!N&&(N=requestAnimationFrame(X))}),G=new ResizeObserver(()=>{let e,a,r;e=Math.max(1,t.clientWidth),a=Math.max(1,t.clientHeight),m.setSize(e,a,!1),f.aspect=e/a,r=Math.tan(n.MathUtils.degToRad(18)),f.position.z=Math.max(290,290/f.aspect)/(2*r),f.updateProjectionMatrix(),N||X(performance.now())});H.observe(t),G.observe(t),i=()=>{cancelAnimationFrame(N),t.removeEventListener("pointermove",K),t.removeEventListener("pointerleave",z),H.disconnect(),G.disconnect(),L.dispose(),x.dispose(),w.dispose(),g.dispose(),p.dispose(),m.dispose(),m.domElement.remove(),t.removeAttribute("data-rendered")}},u=new IntersectionObserver(([e])=>{e.isIntersecting&&(u.disconnect(),m().catch(()=>{}))},{rootMargin:"100% 0px"});return u.observe(t),()=>{a=!0,u.disconnect(),i()}},[c]),(0,t.jsxs)("div",{ref:d,"aria-hidden":!0,"data-part":!0,"data-float":l,className:`relative ${s}${c?" foot__logo--mobile-poster":""}`,children:[(0,t.jsx)("svg",{className:"foot__logo-poster",viewBox:o.LOGO_VIEWBOX,fill:"currentColor",children:o.LOGO_PATHS.map(e=>(0,t.jsx)("path",{d:e},e))}),c&&(0,t.jsxs)("picture",{children:[(0,t.jsx)("source",{media:n,srcSet:`${i.BASE}/media/case-footer.webp`}),(0,t.jsx)("img",{className:"foot__logo-mobile",alt:"",width:420,height:420,loading:"lazy",decoding:"async"})]})]})}],1347)},14269,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({src:e,poster:r,className:i,reel:o=!1}){let n=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=n.current;if(!e)return;let t=window.matchMedia("(prefers-reduced-motion: reduce)"),a=!1,r="complete"===document.readyState,i=o?.45:.25,s=window.scrollY>=80,l=0,c=()=>{e.paused&&e.play().catch(()=>{})},d=()=>{window.clearTimeout(l),l=0,e.paused||e.pause()},h=()=>{!r||!a||o&&!s||t.matches||document.hidden?d():o?!l&&e.paused&&(l=window.setTimeout(()=>{l=0;let{top:t,bottom:a,height:r}=e.getBoundingClientRect(),o=Math.min(a,window.innerHeight)-Math.max(t,0);r>0&&o>=r*i&&c()},350)):c()},m=()=>{let e=window.scrollY>=80;e!==s&&(s=e,h())},u=new IntersectionObserver(([e])=>{a=e.intersectionRatio>=i,h()},{threshold:i}),f=()=>{r=!0,h()};return r||window.addEventListener("load",f,{once:!0}),o&&window.addEventListener("scroll",m,{passive:!0}),u.observe(e),t.addEventListener("change",h),document.addEventListener("visibilitychange",h),()=>{u.disconnect(),window.removeEventListener("load",f),o&&window.removeEventListener("scroll",m),t.removeEventListener("change",h),document.removeEventListener("visibilitychange",h),d()}},[o,e]),(0,t.jsx)("video",{ref:n,className:i,src:e,poster:r,preload:"none",muted:!0,loop:!0,playsInline:!0})}])},27477,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({words:e,from:r=0}){let[i,o]=(0,a.useState)(0),[n,s]=(0,a.useState)(!1),[l,c]=(0,a.useState)(!0);return(0,a.useEffect)(()=>{let t;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let a=0,r=t=>{a=window.setTimeout(()=>{s(!0),c(!1),a=window.setTimeout(()=>{o(t=>(t+1)%e.length),s(!1),r(2600)},450)},t)},i=document.documentElement;return i.hasAttribute("data-loading")?(t=new MutationObserver(()=>{i.hasAttribute("data-loading")||(t?.disconnect(),r(2600))})).observe(i,{attributes:!0,attributeFilter:["data-loading"]}):r(2600),()=>{window.clearTimeout(a),t?.disconnect()}},[e.length]),(0,t.jsxs)("span",{className:"rot","data-intro":l||void 0,children:[(0,t.jsx)("span",{className:"sr-only",children:e.join(", ")}),(0,t.jsx)("span",{"aria-hidden":!0,className:"rot__slot","data-out":n||void 0,children:[...e[i]].map((e,a)=>(0,t.jsx)("span",{className:"rot__c",style:{"--i":l?r+a:a},children:" "===e?" ":e},`${i}-${a}`))})]})}])},16995,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({children:e,start:r=0}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"sr-only",children:e}),(0,t.jsx)("span",{className:"wpop","aria-hidden":!0,children:e.split(" ").map((e,i)=>{let o=r+i;return(0,t.jsxs)(a.Fragment,{children:[i>0&&" ",(0,t.jsx)("span",{className:"wpop__w","data-side":o%2?"right":"left","data-shape":o%3?"dot":"square",style:{"--i":o},children:(0,t.jsx)("span",{className:"wpop__t",children:e})})]},i)})})]})}])},30114,e=>{"use strict";e.i(47167),e.s(["BASE",0,"/kumykov"])},10502,e=>{"use strict";e.s(["PROJECTS",0,[{slug:"mip",name:"Мощонский и партнёры",kind:"Сайт юридической компании",year:"2026",description:"Сайт юридической компании. Услуги, команда, проекты и материалы о банкротстве.",liveUrl:"https://ruarbitr.ru/",previewVideo:{src:"interactive-header/showcase.mp4",poster:"interactive-header/showcase.webp",ratio:959/454},frames:[["01-hero","Главный экран",1.67],["02-facts","Факты в цифрах"],["03-services","Услуги",1.67],["04-about","О компании"],["05-partner","Об управляющем партнёре"],["06-ecosystem","Экосистема",1.43],["07-podcast","Подкаст"],["08-awards","Награды"],["09-cases","Кейсы",1.67],["10-contacts","Контакты"]]},{slug:"interactive-header",name:"Интерактивный хедер",kind:"Старый вариант навигации для KUMYKOV",year:"2026",description:"Старый вариант навигации для KUMYKOV.",previewVideo:{src:"interactive-header/recording.mp4",poster:"interactive-header/recording.webp",ratio:2.624},frames:[["01-menu","Раскрытое меню",1.7],["02-compact","Компактный хедер"]]},{slug:"skillex",name:"Скиллекс",kind:"Сайт образовательной платформы",year:"2026",description:"Сайт онлайн-школы. От знакомства с преподавателями и курсами до выбора формата обучения.",frames:[["01-hero","Главный экран",1280/900],["02-banner","Баннер о форматах"],["03-offer","Преимущества платформы"],["04-courses","Курсы и преподаватели",1.42],["05-progress","Обратная связь"],["06-skills","Навыки для профессии",1.42],["07-formats","Форматы обучения"],["08-metrics","Показатели платформы",1.54],["09-reviews","Отзывы студентов"],["10-start","Начало обучения"],["11-footer","Футер"]]}]])},85762,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(94366),i=e.i(16995),o=e.i(14269),n=e.i(64928),s=e.i(17658),l=e.i(18143),c=e.i(30114);let d=e.i(10502).PROJECTS.map(({slug:e,name:t,kind:a,year:r,frames:i,previewVideo:o})=>({name:t,slug:e,kind:a,year:r,url:`${c.BASE}/work/${e}/`,preview:o?`${c.BASE}/cases/${o.poster}`:`${c.BASE}/cases/${e}/${i[0][0]}.webp`,ratio:o?.ratio??i[0][2],video:o})),h=Math.ceil(9/d.length)*d.length;function m(e){let t=Math.abs(e),a=e<0,r=t<=1?.5-1.07*t:-(.5700000000000001+(t-1)*.17),i=60*Math.pow(Math.min(t,1),.8);return{transform:`translateY(calc(var(--h) * ${(a?r-.5:.5-r).toFixed(4)})) rotateX(${(a?i:-i).toFixed(3)}deg)`,transformOrigin:a?"50% 100%":"50% 0%",fog:.5*(1-Math.exp(-.9*e*e)),hidden:t>3.5}}let u=(e,t)=>e+h*Math.round((t-e)/h),f=e=>(Math.round(e)%h+h)%h;e.s(["default",0,function({at:e}){let p=(0,a.useRef)(null),v=(0,a.useRef)(null),g=(0,a.useRef)([]),x=e??0,[w,b]=(0,a.useState)(f(x));(0,a.useEffect)(()=>{let t=p.current,a=v.current;if(void 0!==e||!t||!a)return;let r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=0,o=0,n=0,s=0,l=0,c=0,h=0,x=()=>{g.current.forEach((e,t)=>{if(!e)return;let a=m(u(t,s)-s);e.style.transform=a.transform,e.style.transformOrigin=a.transformOrigin,e.style.visibility=a.hidden?"hidden":"",e.style.setProperty("--fog",a.fog.toFixed(3))}),b(f(s))},w=e=>{let t=Math.min(64,e-(c||e))/1e3;c=e;let a=1-Math.exp(-12*t);o+=(i-o)*a,n+=(o-n)*a,s+=(n-s)*a,Math.abs(i-s)+Math.abs(i-o)+Math.abs(i-n)<5e-4?(s=o=n=i,l=0):l=requestAnimationFrame(w),x()},y=()=>{let e=t.getBoundingClientRect(),m=e.height-a.offsetHeight,u=m>0?Math.min(1,Math.max(0,(h-e.top)/m)):0,f=Math.min(d.length-1,Math.floor(u*d.length));if(f!==i){if(i=f,r)return s=o=n=i,x();l||(c=0,l=requestAnimationFrame(w))}},E=()=>{h=parseFloat(getComputedStyle(a).top)||0,y()},_=new ResizeObserver(E);return _.observe(a),E(),window.addEventListener("scroll",y,{passive:!0}),window.addEventListener("resize",E),()=>{cancelAnimationFrame(l),_.disconnect(),window.removeEventListener("scroll",y),window.removeEventListener("resize",E)}},[e]);let y=d[w%d.length];return(0,t.jsxs)("section",{id:"projects","aria-labelledby":"projects-title",children:[(0,t.jsx)("h2",{id:"projects-title",className:"cd__title wrap md:sr-only",children:(0,t.jsx)(i.default,{children:"Последние проекты"})}),(0,t.jsxs)("div",{ref:p,className:`cd${void 0!==e?" cd--still":""}`,style:{"--n":d.length},children:[(0,t.jsx)("ul",{className:"sr-only",children:d.map(e=>(0,t.jsxs)("li",{children:[e.name," — ",e.kind.toLowerCase(),", ",e.year]},e.slug))}),(0,t.jsxs)("div",{ref:v,className:"cd__stage","data-stage":!0,children:[(0,t.jsx)("div",{className:"cd__drum","data-float":"1",children:Array.from({length:h},(a,i)=>{let n=d[i%d.length],s=m(u(i,x)-x),l=void 0===e&&i===w?n.video:void 0;return(0,t.jsx)("div",{ref:e=>{g.current[i]=e},className:"cd__win",style:{transform:s.transform,transformOrigin:s.transformOrigin,visibility:s.hidden?"hidden":void 0,"--fog":s.fog.toFixed(3),"--k":Math.min(4,Math.round(Math.abs(u(i,x)-x)))},children:(0,t.jsxs)(r.default,{className:"cd__frame",href:n.url,"aria-label":`Смотреть кейс \xab${n.name}\xbb`,"aria-hidden":i!==w||void 0,tabIndex:i===w?0:-1,style:{"--media-ratio":n.ratio},children:[(0,t.jsx)("div",{className:"cd__bar",children:(0,t.jsx)("span",{className:"cd__slug",children:"skillex"===n.slug?n.name:n.slug})}),(0,t.jsx)("div",{className:"cd__screen",children:l?(0,t.jsx)(o.default,{src:`${c.BASE}/cases/${l.src}`,poster:n.preview}):(0,t.jsx)("img",{src:n.preview,alt:"",loading:"lazy",decoding:"async",draggable:!1})})]})},i)})}),(0,t.jsxs)("div",{className:"cd__label","data-float":"2",children:[(0,t.jsxs)("div",{className:"cd__copy",children:[(0,t.jsx)("h3",{className:"cd__name",children:(0,t.jsx)(i.default,{children:y.name})},y.slug),(0,t.jsx)("p",{className:"cd__desc",children:`${(0,l.nb)(y.kind)} \xb7 ${y.year}`})]}),(0,t.jsxs)(r.default,{href:y.url,className:`${n.CTA} cta--big cd__cta group`,children:[(0,t.jsxs)("span",{className:"roll z-[2] whitespace-nowrap",children:[(0,t.jsx)("span",{children:"Смотреть кейс"}),(0,t.jsx)("span",{"aria-hidden":!0,children:"Смотреть кейс"})]}),(0,t.jsx)("span",{"aria-hidden":!0,className:"cta-disc relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full",children:(0,t.jsx)("span",{className:"arrow-fly relative z-[1]",children:(0,t.jsx)(s.ArrowUpRight,{size:20})})})]})]})]})]})]})}])},1696,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(64928),i=e.i(30114),o=e.i(18143);let n=[{name:"Одностраничный сайт",body:"Одна страница под одну цель: продать услугу или собрать заявки.",price:"30 000 ₽",from:!0},{name:"Многостраничный сайт",body:"Несколько страниц, чтобы показать компанию целиком: услуги, о вас, контакты.",price:"40 000 ₽",from:!0},{name:"Интернет-магазин",body:"Каталог, корзина, оплата и доставка — магазин, который продаёт сам.",price:"45 000 ₽",from:!0}],s=e=>e>=1?1:1-Math.pow(2,-10*e);function l({on:e}){let r=(0,a.useRef)(null),[i,o]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=new ResizeObserver(([e])=>o([e.contentRect.width,e.contentRect.height]));return e.observe(r.current),()=>e.disconnect()},[]);let n=(0,a.useMemo)(()=>{if(!i)return null;let[e,t]=[i[0]-1,i[1]-1],a=Math.min(22,e/2,t/2),r=Math.PI*a/2,o=e-2*a,n=t-2*a,s=2*o+2*n+4*r,l=[o,o+r+n,2*o+2*r+n,2*o+3*r+2*n];return{w:i[0],h:i[1],r:a,len:r+18,loop:s,rest:l.map(e=>-(e-9)),lit:l.map((e,t)=>-((3===t?l[0]+s:l[t+1])-9))}},[i]),c=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{if(!n)return;let t=e?n.lit:n.rest,a=c.current;c.current={on:e,at:t},a&&a.on!==e&&!window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches&&r.current.querySelectorAll("rect").forEach((e,r)=>{var i,o,l;let c,d=e.getAnimations().length>0?parseFloat(getComputedStyle(e).strokeDashoffset):a.at[r];e.getAnimations().forEach(e=>e.cancel()),e.animate((i=t[r],o=n.len,l=n.loop,c=i-d,Array.from({length:37},(e,t)=>{let a=t/36,r=s(a),i=s(Math.min(1,a+1e3/60/800))-r,n=36===t?0:Math.min(1.6*o,.8*Math.abs(c)*i),h=d+c*r;return{offset:a,strokeDasharray:`${o+n} ${l-o-n}`,strokeDashoffset:`${c<0?h+n:h}px`}})),{duration:800})})},[e,n]),(0,t.jsx)("svg",{ref:r,className:"pc__corners","aria-hidden":!0,children:n&&(e?n.lit:n.rest).map((e,a)=>(0,t.jsx)("rect",{x:"0.5",y:"0.5",width:n.w-1,height:n.h-1,rx:n.r,style:{strokeDasharray:`${n.len} ${n.loop-n.len}`,strokeDashoffset:`${e}px`}},a))})}function c({c:e,lit:i,n}){let s=(0,a.useRef)(null),[d,h]=(0,a.useState)(i);return(0,a.useEffect)(()=>{if(i||!window.matchMedia("(hover: none)").matches)return;let e=new IntersectionObserver(([e])=>h(e.isIntersecting),{rootMargin:"-35% 0px -35% 0px"}),t=s.current?.querySelector(".pc__lamp");return t&&e.observe(t),()=>e.disconnect()},[i]),(0,t.jsxs)("article",{ref:s,className:"pc","data-float":n+1,"data-lit":d||void 0,onPointerEnter:e=>"touch"!==e.pointerType&&!i&&h(!0),onPointerLeave:e=>"touch"!==e.pointerType&&!i&&h(!1),onFocus:()=>!i&&h(!0),onBlur:e=>!e.currentTarget.contains(e.relatedTarget)&&!i&&h(!1),children:[(0,t.jsx)(l,{on:d}),(0,t.jsxs)("div",{className:"pc__wall",children:[(0,t.jsx)("p",{className:"pc__hint","aria-hidden":!0,children:(0,t.jsx)("span",{children:"Наведите"})}),(0,t.jsxs)("p",{className:"pc__price",children:[(0,t.jsx)("span",{className:"pc__from",style:e.from?void 0:{visibility:"hidden"},children:"от"}),(0,t.jsx)("span",{className:"pc__sum",children:e.price})]}),(0,t.jsxs)("span",{className:"pc__lamp","aria-hidden":!0,children:[(0,t.jsx)("span",{className:"pc__panel"}),(0,t.jsx)("span",{className:"pc__beam"})]}),(0,t.jsxs)("div",{className:"pc__foot",children:[(0,t.jsx)("h3",{className:"pc__name",children:e.name}),(0,t.jsx)("p",{className:"pc__body",children:(0,o.nb)(e.body)}),(0,t.jsx)("div",{className:"pc__cta",children:(0,t.jsx)(r.default,{big:!0})})]})]})]})}e.s(["default",0,function({lit:e=!1}){return(0,t.jsxs)("section",{id:"pricing",className:"wrap pcs","aria-labelledby":"pricing-title",style:{"--price-beam-image":`url("${i.BASE}/media/price-beam.webp")`},children:[(0,t.jsx)("h2",{id:"pricing-title",className:"sr-only",children:"Услуги и цены"}),n.map((a,r)=>(0,t.jsx)(c,{c:a,lit:e,n:r},a.name))]})}])},60667,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(30114),i=e.i(14269);let o=e.i(10502).PROJECTS.map(({slug:e,name:t,frames:a,previewVideo:i})=>a.flatMap(([a,o,n],s)=>{if(!n)return[];let l=0===s?i:void 0;return[{image:`${r.BASE}/cases/${e}/${a}.webp`,name:0===s?t:`${t} \xb7 ${o}`,ratio:l?.ratio??n,video:l}]})),n=Array.from({length:Math.max(...o.map(e=>e.length))},(e,t)=>o.flatMap(e=>e.slice(t,t+1))).flat();e.s(["default",0,function(){let e=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=e.current,a=t?.parentElement;if(!t||!a)return;let r=window.matchMedia("(prefers-reduced-motion: reduce)"),i=null,o=!1,n=()=>{if(r.matches){i?.cancel(),i=null;return}let e=t.getBoundingClientRect().width/2/48*1e3;if(e<=0)return;let a=i?.effect;if(i&&a){let t=a.getComputedTiming().progress??0;a.updateTiming({duration:e}),i.currentTime=t*e;return}i=t.animate([{transform:"translate3d(0, 0, 0)"},{transform:"translate3d(-50%, 0, 0)"}],{duration:e,iterations:1/0}),o||i.pause()},s=new IntersectionObserver(([e])=>{(o=e.isIntersecting)?i?.play():i?.pause()}),l=new ResizeObserver(n);return s.observe(a),l.observe(t),r.addEventListener("change",n),n(),()=>{i?.cancel(),s.disconnect(),l.disconnect(),r.removeEventListener("change",n)}},[]),(0,t.jsxs)("section",{id:"showreel",className:"reel","aria-labelledby":"reel-title","data-stage":!0,children:[(0,t.jsx)("h2",{id:"reel-title",className:"sr-only",children:"Шоурил: последние работы"}),(0,t.jsx)("div",{ref:e,className:"reel__track",children:[0,1].flatMap(e=>n.map((a,o)=>(0,t.jsxs)("div",{className:`reel__card reel__card--image${a.video?" reel__card--video":""}`,"aria-hidden":1===e||void 0,style:{"--ar":a.ratio,"--n":o},children:[a.video?(0,t.jsx)(i.default,{className:"reel__image",reel:!0,src:`${r.BASE}/cases/${a.video.src}`,poster:`${r.BASE}/cases/${a.video.poster}`}):(0,t.jsx)("img",{className:"reel__image",src:a.image,alt:"",loading:"lazy",decoding:"async",draggable:!1}),(0,t.jsx)("span",{className:"reel__caption",children:a.name})]},e+"-"+a.image)))})]})}])},18143,e=>{"use strict";e.s(["nb",0,function(e){return e.replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s+/g,"$1$2 ").replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s+/g,"$1$2 ").replace(/\s+—/g," —")}])}]);