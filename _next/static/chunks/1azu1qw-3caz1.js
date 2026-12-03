(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,73984,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({children:e,immediate:r=!1}){let o=(0,a.useRef)(null),i=function(e,t=!1){let[r,o]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{if(t)return void o(!0);let a=e.current;if(!a)return;let r=new IntersectionObserver(([e])=>{e.isIntersecting&&(o(!0),r.disconnect())},{rootMargin:"0px 0px -20% 0px"});return r.observe(a),()=>r.disconnect()},[e,t]),r}(o,r),s=0;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"sr-only",children:e}),(0,t.jsx)("span",{ref:o,"aria-hidden":!0,className:"chars","data-in":!!i||void 0,children:e.split(" ").map((e,r)=>(0,t.jsxs)(a.Fragment,{children:[r>0&&" ",(0,t.jsx)("span",{className:"chars__w",children:[...e].map(e=>(0,t.jsx)("span",{className:"chars__c",style:{"--i":s++},children:e},s))})]},r))})]})}],73984)},81749,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({className:e=""}){let[r,o]=(0,a.useState)(null);return(0,a.useEffect)(()=>{let e=()=>o(new Date().toLocaleTimeString("ru-RU",{hour12:!1}));e();let t=setInterval(e,1e3);return()=>clearInterval(t)},[]),(0,t.jsx)("time",{className:e,"data-part":!0,children:r??"--:--:--"})}])},67572,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({children:e}){let r=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=r.current,t=e.parentElement,a=a=>{"mouse"===a.pointerType&&function(e,t,a,r=e){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let o=r.getBoundingClientRect(),i=e=>Math.min(1,Math.max(0,e)),s=i((t-(o.left+o.width/2))/r.offsetWidth+.5),n=i((a-(o.top+o.height/2))/r.offsetHeight+.5);e.style.setProperty("--rx",`${(.5-n)*12}deg`),e.style.setProperty("--ry",`${(s-.5)*12}deg`)}(e,a.clientX,a.clientY,t)},o=()=>(function(e){for(let t of["--rx","--ry"])e.style.removeProperty(t)})(e);return t.addEventListener("pointermove",a),t.addEventListener("pointerleave",o),()=>{t.removeEventListener("pointermove",a),t.removeEventListener("pointerleave",o)}},[]),(0,t.jsx)("div",{ref:r,className:"hero-tilt absolute inset-0",children:e})}],67572)},16310,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(775);let o="KUMYKOV",i=`#version 300 es
precision highp float;
const vec2 verts[3] = vec2[3](vec2(-1.,-1.), vec2(3.,-1.), vec2(-1.,3.));
void main(){ gl_Position = vec4(verts[gl_VertexID], 0., 1.); }`,s=`vec2 hash2(vec2 p){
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

${s}float smin(float a, float b, float k){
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
}`;function l(e,t,a,r,o,i,s){i[0]=0,s[0]=-1e20,s[1]=1e20,o[0]=e[t];for(let n=1,l=0,c=0;n<r;n++){o[n]=e[t+n*a];let r=n*n;do{let e=i[l];c=(o[n]-o[e]+r-e*e)/(n-e)/2}while(c<=s[l]&&--l>-1)i[++l]=n,s[l]=c,s[l+1]=1e20}for(let n=0,l=0;n<r;n++){for(;s[l+1]<n;)l++;let r=i[l],c=n-r;e[t+n*a]=o[r]+c*c}}function c(e,t,a){let r=Math.max(t,a),o=new Float64Array(r),i=new Uint16Array(r),s=new Float64Array(r+1);for(let r=0;r<t;r++)l(e,r,t,a,o,i,s);for(let r=0;r<a;r++)l(e,r*t,1,t,o,i,s)}let h=e=>Math.min(1,Math.max(0,e)),d=(e,t,a)=>{let r=h((a-e)/(t-e));return r*r*(3-2*r)};e.s(["MERCURY",0,s,"VERT",0,i,"default",0,function(){let e=(0,a.useRef)(null);return(0,a.useEffect)(()=>{var t;let a=e.current;if(!a)return;let s=a.getContext("webgl2",{antialias:!1,alpha:!1});if(!s)return;let l=(e,t)=>{let a=s.createShader(e);return s.shaderSource(a,t.trim()),s.compileShader(a),s.getShaderParameter(a,s.COMPILE_STATUS)||console.error(s.getShaderInfoLog(a)),a},m=s.createProgram(),f=new URLSearchParams(window.location.search),u=f.has("t")?Number(f.get("t")):null;s.attachShader(m,l(s.VERTEX_SHADER,i)),s.attachShader(m,l(s.FRAGMENT_SHADER,n)),s.linkProgram(m),s.useProgram(m),s.bindVertexArray(s.createVertexArray());let p={sdf:s.getUniformLocation(m,"uSdf"),mask:s.getUniformLocation(m,"uMask"),settled:s.getUniformLocation(m,"uSettled"),res:s.getUniformLocation(m,"uRes"),time:s.getUniformLocation(m,"uTime"),front:s.getUniformLocation(m,"uFront"),headY:s.getUniformLocation(m,"uHeadY"),bow:s.getUniformLocation(m,"uBow"),k:s.getUniformLocation(m,"uK"),word:s.getUniformLocation(m,"uWord"),tilt:s.getUniformLocation(m,"uTilt"),caps:s.getUniformLocation(m,"uCaps"),ballCount:s.getUniformLocation(m,"uBallCount"),ballBox:s.getUniformLocation(m,"uBallBox"),flow:s.getUniformLocation(m,"uFlow"),glowAmt:s.getUniformLocation(m,"uGlowAmt"),disp:s.getUniformLocation(m,"uDisp"),chroma:s.getUniformLocation(m,"uChroma")};s.uniform1i(p.sdf,0),s.uniform1i(p.mask,1),s.uniform1i(p.caps,2),s.uniform1f(p.flow,1),s.uniform1f(p.glowAmt,.28),s.uniform1f(p.disp,1),s.uniform1f(p.chroma,.5);let v=e=>{let t=s.createTexture();return s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),t},g=v(0),x=v(1),w=v(2);s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.NEAREST);let y=new Float32Array(1280);s.texImage2D(s.TEXTURE_2D,0,s.RGBA32F,160,2,0,s.RGBA,s.FLOAT,y);let b=document.createElement("canvas"),E=b.getContext("2d"),M=document.createElement("canvas"),_=M.getContext("2d",{willReadFrequently:!0}),A=getComputedStyle(document.documentElement).getPropertyValue("--font-anton").trim()||"Anton",T=e=>`${e}px ${A}, sans-serif`,R={xL:-.5,xR:.5,yC:0,capH:.4},L={c:0,half:.2},S=1,j=()=>{let e=Math.min(window.devicePixelRatio||1,1.5)*S,t=Math.round(a.clientWidth*e),r=Math.round(a.clientHeight*e);t&&r&&(a.width=t,a.height=r,s.viewport(0,0,t,r),s.uniform2f(p.res,t,r),((e,t)=>{let a=e,r=t;b.width=a,b.height=r,E.textBaseline="middle";let i=e=>{E.font=T(e);let t=0;for(let e of o)t+=E.measureText(e).width;return t+-.026*e*(o.length-1)},n=.93*a/.78,l=200*n/i(200);for(let e=0;e<4;e++)l*=n/i(l);let h=e=>{E.font=T(e);let t=E.measureText(o);return{asc:t.actualBoundingBoxAscent,desc:t.actualBoundingBoxDescent}},d=h(l),m=d.asc+d.desc;m>.74*r&&(l*=.74*r/m,d=h(l));let f=i(l),u=document.createElement("canvas"),v=u.getContext("2d"),w=.35*l,y=.7*l;u.width=Math.ceil(f+2*w),u.height=Math.ceil(d.asc+d.desc+2*y),v.font=T(l),v.textBaseline="middle",v.textAlign="left",v.fillStyle="#fff";let A=-.026*l,S=[...o].map(e=>v.measureText(e).width),j=w,B=y+d.asc;for(let e=0;e<o.length;e++)v.fillText(o[e],j,B),j+=S[e]+A;let k=.78*u.width,N=u.height;{let e=v.measureText("K"),t=r/2-N/2+B-e.actualBoundingBoxAscent,a=r/2-N/2+B+e.actualBoundingBoxDescent;L.c=(r/2-(t+a)/2)/r,L.half=((a-t)/2-1.5)/r}E.clearRect(0,0,a,r),E.imageSmoothingEnabled=!0,E.imageSmoothingQuality="high",E.drawImage(u,a/2-k/2,r/2-N/2,k,N),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,x),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,b),a=Math.ceil(a/2),r=Math.ceil(r/2),M.width=a,M.height=r,_.imageSmoothingEnabled=!0,_.imageSmoothingQuality="high",_.drawImage(b,0,0,a,r);let C=_.getImageData(0,0,a,r).data,P=a*r,U=new Float64Array(P),F=new Float64Array(P),I=a,D=0,O=r,q=0;for(let e=0;e<P;e++){let t=C[4*e+3]/255;if(0===t){U[e]=1e20,F[e]=0;continue}let r=e%a,o=e/a|0;if(r<I&&(I=r),r>D&&(D=r),o<O&&(O=o),o>q&&(q=o),1===t)U[e]=0,F[e]=1e20;else{let a=.5-t;U[e]=a>0?a*a:0,F[e]=a<0?a*a:0}}c(U,a,r),c(F,a,r);let $=new Float32Array(P);for(let e=0;e<r;e++){let t=e*a,o=(r-1-e)*a;for(let e=0;e<a;e++)$[o+e]=(Math.sqrt(U[t+e])-Math.sqrt(F[t+e]))/r}s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,g),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage2D(s.TEXTURE_2D,0,s.R16F,a,r,0,s.RED,s.FLOAT,$),D>=I&&(R.xL=(I-a/2)/r,R.xR=(D+1-a/2)/r,R.yC=(r/2-(O+q+1)/2)/r,R.capH=(q+1-O)/r),s.uniform4f(p.word,R.xL,R.xR,R.yC,R.capH)})(t,r))},B=(t=0x1352834,()=>{let e=Math.imul((t=t+0x6d2b79f5|0)^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}),k=Array.from({length:34},()=>{let e=.2+.55*B();return{fx:2*B()-1,fy:2*B()-1,leave:e,spare:B(),r:.02+.028*B(),bend:(2*B()-1)*.35,phase:6.28*B()}}),N=()=>[R.xL+.06*R.capH,R.xR-.08*R.capH],C=e=>{let t=-(Math.cos(Math.PI*h((e-1.05)/2.2))-1)/2,[a,r]=N();return[a+(r-a)*t,L.c,t]},P=(e,t,a)=>{let r=e.fx*a*.47,o=.44*e.fy,i=Math.max(t,e.leave),s=r+.003*Math.sin(1.7*Math.min(t,e.leave)+e.phase),n=o+.003*Math.cos(1.3*Math.min(t,e.leave)+e.phase),[l,c]=C(e.leave-.35),d=Math.max(.2,Math.sqrt(2*Math.hypot(l-s,c-n)*(1+Math.abs(e.bend))/3.2)),m=e.leave+d,f=h((i-e.leave)/d),[u,p]=C(Math.min(i,m)-.35),v=(s+u)/2-(p-n)*e.bend,g=(n+p)/2+(u-s)*e.bend,x=f*f,w=2*(1-x)*(v-s)+2*x*(u-v),y=2*(1-x)*(g-n)+2*x*(p-g),b=Math.hypot(w,y)||1;return{x:(1-x)*(1-x)*s+2*(1-x)*x*v+x*x*u,y:(1-x)*(1-x)*n+2*(1-x)*x*g+x*x*p,k:f,ux:w/b,uy:y/b,speed:2*b*f/d,lagSpeed:2*b*h(f-.08/d)/d}},U=!1,F=window.matchMedia("(prefers-reduced-motion: reduce)").matches||(0,r.slowGL)(),I=performance.now(),D=0,O=!0,q=!1,$={x:0,y:0,tx:0,ty:0},K=0,z=a.closest("section")??document.body,X=e=>{if("mouse"!==e.pointerType||F)return;let t=z.getBoundingClientRect();$.tx=Math.max(-1,Math.min(1,(e.clientX-t.left)/t.width*2-1)),$.ty=Math.max(-1,Math.min(1,1-(e.clientY-t.top)/t.height*2))},G=()=>{$.tx=0,$.ty=0};z.addEventListener("pointermove",X),z.addEventListener("pointerleave",G);let W=0,H=0,Y=e=>{let t=K?e-K:0;t&&t<100&&"visible"===document.visibilityState&&(W+=t,90==++H&&(W/H>24&&S>.6&&(S=Math.max(.6,.75*S),j()),W=H=0));let r=u??(e-I)/1e3,o=1-Math.exp(-(Math.min(64,e-(K||e))/1e3*4.2));K=e,$.x+=($.tx-$.x)*o,$.y+=($.ty-$.y)*o,s.uniform2f(p.tilt,$.x,$.y),s.uniform1f(p.time,F?0:r),((e,t)=>{let a=R.capH/.48,r=d(1.05-.1,1.6,e),o=.9+-.78*r,i=0,n=1/0,l=1/0,c=-1/0,h=-1/0,m=(e,t,a,r,o,s,d,m)=>{if(a<=5e-4||i>=160)return;y.set([e,t,a,d],4*i),y.set([r,o,Math.max(s,2e-4),m],(160+i)*4),i++;let f=1+d;n=Math.min(n,e-a*f,r-s*f),c=Math.max(c,e+a*f,r+s*f),l=Math.min(l,t-a*f,o-s*f),h=Math.max(h,t+a*f,o+s*f)},f=.065*R.capH*d(.5,1.3,e)*(1-d(3.2,3.8,e));if(f*(1-r)>0){let t=null;for(let a=0;a<18;a++){let[o,i]=C(e-.03*a),s=f*(1-r)*Math.pow(1-a/18,.35)*(1+.14*Math.sin(1.1*a-10*e))*(0===a?1.12:1);t&&m(t[0],t[1],t[2],o,i,s,0,0),t=[o,i,s]}}if(f>0&&r>0){let[t,i]=C(e),s=null;for(let n=0;n<9;n++){let l=-1+2*n/8,c=f*(.62+.25*Math.sin(5.5*l-9*e+1.2))*(1-.35*l*l)*(.55+.45*r),h=.87*f*.65*(.55+.45*r)*1.02,u=i+l*Math.max(0,L.half*r-h),p=u-i,v=a*r*(.007*Math.sin(5.5*l-9*e)+.004*Math.sin(9*l+12.5*e)),g=t-o/a*p*p+v;if(s&&m(s[0],s[1],s[2],g,u,c,.02,n),s=[g,u,c],n%2==1){let t=a*d(.6,1,r)*(.018+.03*(.5+.5*Math.sin(3.1*l+6*e+1.7*n)));t>0&&m(g,u,.75*c,g-t,u+l*a*.003,.34*c,.04,2.3*n)}}}let u=d(0,.35,e);for(let a=0;a<34;a++){let r=k[a],o=P(r,e,t);if(o.k>=1)continue;let i=d(.9,2.8,o.lagSpeed),{x:s,y:n,ux:l,uy:c}=o,h=r.r*R.capH*u*(1-d(.9,1,o.k)),f=.035+(.035+.16*Math.exp(-(5*e)))*(1-d(r.leave,r.leave+.3,e)),p=.35+.2*(7.13*r.phase%1),v=3.7*r.phase%1>.45,g=h*(.15+1.3*i);m(s,n,h*(1-.15*i),s+l*g,n+c*g,h*(.85-.5*i),f,r.phase);let x=h*(.4+4*i);if(m(s+l*x,n+c*x,h*p,s+l*x,n+c*x,h*p,.05,r.phase+1),v){let e=h*(.6+2.2*i);m(s-l*e,n-c*e,.3*h*i,s-l*e,n-c*e,.3*h*i,0,0)}}s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,w),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texSubImage2D(s.TEXTURE_2D,0,0,0,160,2,s.RGBA,s.FLOAT,y),s.uniform1i(p.ballCount,i),s.uniform1f(p.k,a);let v=.15*a;s.uniform4f(p.ballBox,n-v,l-v,c+v,h+v);let g=-10,[x,b,E]=C(e);if(e>=1.05){let[e,t]=N();g=x-.004*a-(e-R.xL+.02*a)*(1-d(0,.15,E))+(R.xR-t+.1*a)*d(.85,1,E)}s.uniform1f(p.front,g),s.uniform1f(p.settled,d(3.8,4.1,e)),s.uniform1f(p.headY,b),s.uniform1f(p.bow,o)})(F?4.1:r-.25,a.width/a.height),s.drawArrays(s.TRIANGLES,0,3),(D=O&&!F?requestAnimationFrame(Y):0)||(K=0)},V=new ResizeObserver(()=>{j(),F&&q&&!U&&Y(performance.now())});V.observe(a);let J=new IntersectionObserver(([e])=>{(O=e.isIntersecting)&&q&&!D&&!U&&!F&&(D=requestAnimationFrame(Y))});J.observe(a);let Q=()=>{U||(j(),I=performance.now(),q=!0,D=requestAnimationFrame(Y))},Z=()=>new Promise(e=>{let t=document.documentElement.getAttribute("data-loading");if(null===t||"leaving"===t)return e();window.addEventListener("loader-leave",()=>e(),{once:!0})});return document.fonts?document.fonts.load(`400 200px ${A}`).catch(()=>{}).then(()=>document.fonts.ready).then(Z).then(Q):Z().then(Q),()=>{U=!0,cancelAnimationFrame(D),V.disconnect(),J.disconnect(),z.removeEventListener("pointermove",X),z.removeEventListener("pointerleave",G)}},[]),(0,t.jsx)("canvas",{ref:e,className:"absolute inset-0 h-full w-full","aria-hidden":!0})}])},1347,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(775),o=e.i(56887);e.s(["default",0,function({className:i="",float:s}){let n=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=n.current,a=!1,i=()=>{},s=window.requestIdleCallback??(e=>window.setTimeout(e,200)),l=()=>new Promise(e=>s(()=>e(),{timeout:1e3})),c=!1,h=async()=>{if(c)return;c=!0;let[s,{SVGLoader:n},{RectAreaLightUniformsLib:h},{toCreasedNormals:d}]=await Promise.all([e.A(21442),e.A(80195),e.A(29113),e.A(54037)]);if(a||(await l(),a))return;h.init();let m=new s.WebGLRenderer({antialias:!0,alpha:!0,powerPreference:"high-performance"});m.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),m.setClearColor(0,0),m.toneMapping=s.AgXToneMapping,m.toneMappingExposure=.6,m.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",t.appendChild(m.domElement);let f=new s.Scene,u=new s.PerspectiveCamera(36,1,1,5e3),p=new s.PMREMGenerator(m),v=new s.Scene;for(let[e,t,a,r]of(v.background=new s.Color(132107),v.add(new s.Mesh(new s.CylinderGeometry(150,150,300,32,1,!0),new s.MeshBasicMaterial({color:"#293e38",side:s.BackSide}))),[[160,160,"#88dcc6",[150,120,120]],[120,120,"#5f9284",[-150,100,120]],[280,80,"#a2a2a2",[0,160,1]],[20,4e3,"#8de4cd",[180,20,0]],[20,4e3,"#8da59e",[-180,20,0]]])){let o=new s.Mesh(new s.PlaneGeometry(e,t),new s.MeshBasicMaterial({color:a,side:s.DoubleSide}));o.position.set(...r),o.lookAt(0,0,0),v.add(o)}let g=p.fromScene(v,.04);if(f.environment=g.texture,await l(),a)return m.dispose();for(let[e,t,a,r,o,i]of[[145,525,"#959595",13.68,[148,92,180],[-30,2,0]],[130,510,"#88dcc6",11.4,[-155,36,125],[26,-8,0]],[190,285,"#5f9284",.76,[-75,-105,115],[10,-12,0]],[280,225,"#a2a2a2",4.52,[0,155,42],[0,-12,0]],[72,3e3,"#8de4cd",10.34,[-165,18,-66],[-18,0,2]],[72,3e3,"#8da59e",10.34,[165,8,-58],[18,0,2]],[240,265,"#56887b",.38,[0,-132,72],[0,-5,0]],[165,265,"#83d9c3",5.17,[-112,-112,92],[-30,-12,4]],[155,255,"#92b7ac",4.52,[108,-116,76],[28,-10,2]],[175,490,"#959595",9.12,[112,62,-158],[10,2,0]],[150,375,"#5f9284",3.04,[-118,-34,-138],[-12,-4,0]],[260,225,"#a2a2a2",4.52,[0,138,-92],[0,-8,0]],[90,420,"#7a6cff",2.2,[-172,96,-40],[-10,0,0]],[90,420,"#4fd0ff",1.8,[172,-80,-30],[10,0,0]]]){let n=new s.RectAreaLight(a,r,e,t);n.position.set(...o),n.lookAt(...i),f.add(n)}f.add(new s.AmbientLight("#5f9284",.015));let x=new s.MeshPhysicalMaterial({color:"#4b796d",roughness:.12,metalness:.94,clearcoat:1,clearcoatRoughness:.16,specularIntensity:1,specularColor:"#959595",envMapIntensity:.29}),w=new s.MeshPhysicalMaterial({color:"#6c9c8f",roughness:.09,metalness:.9,clearcoat:1,clearcoatRoughness:.19,emissive:"#273f39",emissiveIntensity:.025,envMapIntensity:.26,iridescence:.7,iridescenceIOR:1.9,iridescenceThicknessRange:[260,720]});if(await l(),a)return m.dispose();let y=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.LOGO_VIEWBOX}">${o.LOGO_PATHS.map(e=>`<path d="${e}"/>`).join("")}</svg>`,b=new n().parse(y).paths.flatMap(e=>n.createShapes(e)),E=new s.Box2;for(let e of b)for(let t of e.getPoints(16))E.expandByPoint(t);let M=E.getSize(new s.Vector2),_=200/Math.max(M.x,M.y),A=1.45/_,T=new s.ExtrudeGeometry(b,{depth:34.5/_,bevelEnabled:!0,bevelThickness:2.4/1.45*A,bevelSize:A,bevelOffset:-.2*A,bevelSegments:8,curveSegments:16,steps:2});T.center(),T.scale(_,-_,_);let R=T.getAttribute("position");for(let e=0;e<R.count;e+=3)for(let t=0;t<3;t++){let a=R.getComponent(e+1,t);R.setComponent(e+1,t,R.getComponent(e+2,t)),R.setComponent(e+2,t,a)}if(await l(),a)return m.dispose();let L=d(T,Math.PI/6);T.dispose();let S=new s.Mesh(L,[x,w]);if(f.add(S),await m.compileAsync(f,u),a)return m.dispose();let j=window.matchMedia("(prefers-reduced-motion: reduce)").matches||(0,r.slowGL)(),B=performance.now(),k=0,N=!1,C=2*Math.PI,P=0,U=0,F=.6,I=0,D={x:0,y:0},O={x:0,y:0},q=B,$=e=>Math.max(-12,Math.min(12,e)),K=e=>{if("mouse"!==e.pointerType||j)return;let a=t.getBoundingClientRect(),r=(e.clientX-a.left)/a.width-.5;O={x:.6*((e.clientY-a.top)/a.height-.5),y:.8*r},F=$(F+.03*e.movementX),I=$(I+.03*e.movementY)},z=()=>{O={x:0,y:0}};t.addEventListener("pointermove",K),t.addEventListener("pointerleave",z);let X=e=>{let t=Math.min(.05,(e-q)/1e3);if(q=e,j)S.rotation.set(0,-.35,0);else{let a=1-Math.exp(-(1.2*t));F+=(.6-F)*a,I+=(0-I)*a,P+=F*t,U+=I*t,.6>Math.abs(I)&&(U+=(Math.round(U/C)*C-U)*(1-Math.exp(-(2.5*t))));let r=1-Math.exp(-(6*t));D={x:D.x+(O.x-D.x)*r,y:D.y+(O.y-D.y)*r},S.rotation.y=P+D.y,S.rotation.x=U+.08*Math.sin((e-B)/1e3*.5)+D.x}m.render(f,u),k=N&&!j?requestAnimationFrame(X):0},G=new IntersectionObserver(([e])=>{(N=e.isIntersecting)&&!k&&(k=requestAnimationFrame(X))}),W=new ResizeObserver(()=>{let e,a,r;e=Math.max(1,t.clientWidth),a=Math.max(1,t.clientHeight),m.setSize(e,a,!1),u.aspect=e/a,r=Math.tan(s.MathUtils.degToRad(18)),u.position.z=Math.max(290,290/u.aspect)/(2*r),u.updateProjectionMatrix(),k||X(performance.now())});G.observe(t),W.observe(t),i=()=>{cancelAnimationFrame(k),t.removeEventListener("pointermove",K),t.removeEventListener("pointerleave",z),G.disconnect(),W.disconnect(),L.dispose(),x.dispose(),w.dispose(),g.dispose(),p.dispose(),m.dispose(),m.domElement.remove()}},d=s(()=>void h(),{timeout:4e3}),m=new IntersectionObserver(([e])=>{e.isIntersecting&&(m.disconnect(),h())},{rootMargin:"100% 0px"});return m.observe(t),()=>{a=!0,(window.cancelIdleCallback??window.clearTimeout)(d),m.disconnect(),i()}},[]),(0,t.jsx)("div",{ref:n,"aria-hidden":!0,"data-part":!0,"data-float":s,className:`relative ${i}`})}])},14269,10502,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({src:e,poster:r,className:o}){let i=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=i.current;if(!e)return;let t=window.matchMedia("(prefers-reduced-motion: reduce)"),a=!1,r=()=>{!a||t.matches||document.hidden?e.pause():e.play().catch(()=>{})},o=new IntersectionObserver(([e])=>{a=e.intersectionRatio>=.25,r()},{threshold:.25});return o.observe(e),t.addEventListener("change",r),document.addEventListener("visibilitychange",r),()=>{o.disconnect(),t.removeEventListener("change",r),document.removeEventListener("visibilitychange",r),e.pause()}},[e]),(0,t.jsx)("video",{ref:i,className:o,src:e,poster:r,preload:"none",muted:!0,loop:!0,playsInline:!0})}],14269),e.s(["PROJECTS",0,[{slug:"mip",name:"Мощонский и партнёры",kind:"Сайт юридической компании",year:"2026",description:"Сайт юридической компании. Услуги, команда, проекты и материалы о банкротстве.",liveUrl:"https://marat3325.github.io/mip-site/",previewVideo:{src:"interactive-header/showcase.mp4",poster:"interactive-header/showcase.webp",ratio:959/454},frames:[["01-hero","Главный экран",1.67],["02-facts","Факты в цифрах"],["03-services","Услуги",1.67],["04-about","О компании"],["05-partner","Об управляющем партнёре"],["06-ecosystem","Экосистема",1.43],["07-podcast","Подкаст"],["08-awards","Награды"],["09-cases","Кейсы",1.67],["10-contacts","Контакты"]]},{slug:"interactive-header",name:"Интерактивный хедер",kind:"Старый вариант навигации для KUMYKOV",year:"2026",description:"Старый вариант навигации для KUMYKOV.",previewVideo:{src:"interactive-header/recording.mp4",poster:"interactive-header/recording.webp",ratio:2.624},frames:[["01-menu","Раскрытое меню",1.7]]},{slug:"skillex",name:"SkillX",kind:"Сайт образовательной платформы",year:"2026",description:"Сайт онлайн-школы. От знакомства с преподавателями и курсами до выбора формата обучения.",frames:[["01-hero","Главный экран",1280/900],["02-banner","Баннер о форматах"],["03-offer","Преимущества платформы"],["04-courses","Курсы и преподаватели",1.42],["05-progress","Обратная связь"],["06-skills","Навыки для профессии",1.42],["07-formats","Форматы обучения"],["08-metrics","Показатели платформы",1.54],["09-reviews","Отзывы студентов"],["10-start","Начало обучения"],["11-footer","Футер"]]}]],10502)},27477,e=>{"use strict";var t=e.i(43476),a=e.i(71645);e.s(["default",0,function({words:e,from:r=0}){let[o,i]=(0,a.useState)(0),[s,n]=(0,a.useState)(!1),[l,c]=(0,a.useState)(!0);return(0,a.useEffect)(()=>{let t;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let a=0,r=t=>{a=window.setTimeout(()=>{n(!0),c(!1),a=window.setTimeout(()=>{i(t=>(t+1)%e.length),n(!1),r(2600)},450)},t)},o=document.documentElement;return o.hasAttribute("data-loading")?(t=new MutationObserver(()=>{o.hasAttribute("data-loading")||(t?.disconnect(),r(2600))})).observe(o,{attributes:!0,attributeFilter:["data-loading"]}):r(2600),()=>{window.clearTimeout(a),t?.disconnect()}},[e.length]),(0,t.jsxs)("span",{className:"rot","data-intro":l||void 0,children:[(0,t.jsx)("span",{className:"sr-only",children:e.join(", ")}),(0,t.jsx)("span",{"aria-hidden":!0,className:"rot__slot","data-out":s||void 0,children:[...e[o]].map((e,a)=>(0,t.jsx)("span",{className:"rot__c",style:{"--i":l?r+a:a},children:" "===e?" ":e},`${o}-${a}`))})]})}])},30114,e=>{"use strict";e.i(47167),e.s(["BASE",0,"/kumykov"])},775,e=>{"use strict";let t=null;e.s(["slowGL",0,function(){if(null!==t)return t;let e=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});return t=!e,e?.getExtension("WEBGL_lose_context")?.loseContext(),t}])},85762,e=>{"use strict";var t=e.i(43476),a=e.i(71645);function r({children:e,start:o=0}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"sr-only",children:e}),(0,t.jsx)("span",{className:"wpop","aria-hidden":!0,children:e.split(" ").map((e,r)=>{let i=o+r;return(0,t.jsxs)(a.Fragment,{children:[r>0&&" ",(0,t.jsx)("span",{className:"wpop__w","data-side":i%2?"right":"left","data-shape":i%3?"dot":"square",style:{"--i":i},children:(0,t.jsx)("span",{className:"wpop__t",children:e})})]},r)})})]})}var o=e.i(14269),i=e.i(64928),s=e.i(17658),n=e.i(18143),l=e.i(30114);let c=e.i(10502).PROJECTS.map(({slug:e,name:t,kind:a,year:r,frames:o,previewVideo:i})=>({name:t,slug:e,kind:a,year:r,url:`${l.BASE}/work/${e}/`,preview:i?`${l.BASE}/cases/${i.poster}`:`${l.BASE}/cases/${e}/${o[0][0]}.webp`,ratio:i?.ratio??o[0][2],video:i,action:"interactive-header"===e?"Открыть демо":"Смотреть кейс"})),h=Math.ceil(9/c.length)*c.length;function d(e){let t=Math.abs(e),a=e<0,r=t<=1?.5-1.07*t:-(.5700000000000001+(t-1)*.17),o=60*Math.pow(Math.min(t,1),.8);return{transform:`translateY(calc(var(--h) * ${(a?r-.5:.5-r).toFixed(4)})) rotateX(${(a?o:-o).toFixed(3)}deg)`,transformOrigin:a?"50% 100%":"50% 0%",fog:.5*(1-Math.exp(-.9*e*e)),hidden:t>3.5}}let m=(e,t)=>e+h*Math.round((t-e)/h),f=e=>(Math.round(e)%h+h)%h;function u(e){if(e.defaultPrevented||0!==e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=document.documentElement;if(t.hasAttribute("data-case-opening"))return;let a=()=>{t.removeAttribute("data-case-opening"),window.removeEventListener("pageshow",a)};t.setAttribute("data-case-opening",""),window.addEventListener("pageshow",a,{once:!0}),window.setTimeout(a,5e3)}e.s(["default",0,function({at:e}){let p=(0,a.useRef)(null),v=(0,a.useRef)(null),g=(0,a.useRef)([]),x=e??0,[w,y]=(0,a.useState)(f(x));(0,a.useEffect)(()=>{let t=p.current,a=v.current;if(void 0!==e||!t||!a)return;let r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=0,i=0,s=0,n=0,l=0,h=0,u=()=>{g.current.forEach((e,t)=>{if(!e)return;let a=d(m(t,n)-n);e.style.transform=a.transform,e.style.transformOrigin=a.transformOrigin,e.style.visibility=a.hidden?"hidden":"",e.style.setProperty("--fog",a.fog.toFixed(3))}),y(f(n))},x=e=>{let t=Math.min(64,e-(h||e))/1e3;h=e;let a=1-Math.exp(-12*t);i+=(o-i)*a,s+=(i-s)*a,n+=(s-n)*a,Math.abs(o-n)+Math.abs(o-i)+Math.abs(o-s)<5e-4?(n=i=s=o,l=0):l=requestAnimationFrame(x),u()},w=()=>{let e=t.getBoundingClientRect(),d=e.height-a.offsetHeight,m=d>0?Math.min(1,Math.max(0,-e.top/d)):0,f=Math.min(c.length-1,Math.floor(m*c.length));if(f!==o){if(o=f,r)return n=i=s=o,u();l||(h=0,l=requestAnimationFrame(x))}};return w(),window.addEventListener("scroll",w,{passive:!0}),window.addEventListener("resize",w),()=>{cancelAnimationFrame(l),window.removeEventListener("scroll",w),window.removeEventListener("resize",w)}},[e]);let b=c[w%c.length];return(0,t.jsxs)("section",{ref:p,id:"projects",className:`cd${void 0!==e?" cd--still":""}`,style:{"--n":c.length},"aria-labelledby":"projects-title",children:[(0,t.jsx)("h2",{id:"projects-title",className:"sr-only",children:"Последние проекты"}),(0,t.jsx)("ul",{className:"sr-only",children:c.map(e=>(0,t.jsxs)("li",{children:[e.name," — ",e.kind.toLowerCase(),", ",e.year]},e.slug))}),(0,t.jsxs)("div",{ref:v,className:"cd__stage","data-stage":!0,children:[(0,t.jsx)("div",{className:"cd__drum","aria-hidden":!0,"data-float":"1",children:Array.from({length:h},(a,r)=>{let i=c[r%c.length],s=d(m(r,x)-x),n=void 0===e&&r===w?i.video:void 0;return(0,t.jsx)("div",{ref:e=>{g.current[r]=e},className:"cd__win",style:{transform:s.transform,transformOrigin:s.transformOrigin,visibility:s.hidden?"hidden":void 0,"--fog":s.fog.toFixed(3),"--k":Math.min(4,Math.round(Math.abs(m(r,x)-x)))},children:(0,t.jsxs)("div",{className:"cd__frame",style:{"--media-ratio":i.ratio},children:[(0,t.jsx)("div",{className:"cd__bar",children:(0,t.jsx)("span",{className:"cd__slug",children:i.slug})}),(0,t.jsx)("div",{className:"cd__screen",children:n?(0,t.jsx)(o.default,{src:`${l.BASE}/cases/${n.src}`,poster:i.preview}):(0,t.jsx)("img",{src:i.preview,alt:"",loading:"lazy",decoding:"async",draggable:!1})})]})},r)})}),(0,t.jsxs)("div",{className:"cd__label","data-float":"2",children:[(0,t.jsx)("h3",{className:"cd__name",children:(0,t.jsx)(r,{children:b.name})},b.slug),(0,t.jsx)("p",{className:"cd__desc",children:"interactive-header"===b.slug?(0,n.nb)(b.kind):`${(0,n.nb)(b.kind)} \xb7 ${b.year}`}),(0,t.jsxs)("a",{href:b.url,onClick:u,className:`${i.CTA} cta--big cd__cta group`,children:[(0,t.jsxs)("span",{className:"roll z-[2] whitespace-nowrap",children:[(0,t.jsx)("span",{children:b.action}),(0,t.jsx)("span",{"aria-hidden":!0,children:b.action})]}),(0,t.jsx)("span",{"aria-hidden":!0,className:"cta-disc relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full",children:(0,t.jsx)("span",{className:"arrow-fly relative z-[1]",children:(0,t.jsx)(s.ArrowUpRight,{size:20})})})]})]})]})]})}],85762)},1696,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(64928),o=e.i(18143);let i=[{name:"Одностраничный сайт",body:"Одна страница под одну цель: продать услугу или собрать заявки.",price:"30 000 ₽",from:!0},{name:"Многостраничный сайт",body:"Несколько страниц, чтобы показать компанию целиком: услуги, о вас, контакты.",price:"40 000 ₽",from:!0},{name:"Интернет-магазин",body:"Каталог, корзина, оплата и доставка — магазин, который продаёт сам.",price:"45 000 ₽",from:!0}],s=e=>e>=1?1:1-Math.pow(2,-10*e);function n({on:e}){let r=(0,a.useRef)(null),[o,i]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=new ResizeObserver(([e])=>i([e.contentRect.width,e.contentRect.height]));return e.observe(r.current),()=>e.disconnect()},[]);let l=(0,a.useMemo)(()=>{if(!o)return null;let[e,t]=[o[0]-1,o[1]-1],a=Math.min(22,e/2,t/2),r=Math.PI*a/2,i=e-2*a,s=t-2*a,n=2*i+2*s+4*r,l=[i,i+r+s,2*i+2*r+s,2*i+3*r+2*s];return{w:o[0],h:o[1],r:a,len:r+18,loop:n,rest:l.map(e=>-(e-9)),lit:l.map((e,t)=>-((3===t?l[0]+n:l[t+1])-9))}},[o]),c=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{if(!l)return;let t=e?l.lit:l.rest,a=c.current;c.current={on:e,at:t},a&&a.on!==e&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&r.current.querySelectorAll("rect").forEach((e,r)=>{var o,i,n;let c,h=e.getAnimations().length>0?parseFloat(getComputedStyle(e).strokeDashoffset):a.at[r];e.getAnimations().forEach(e=>e.cancel()),e.animate((o=t[r],i=l.len,n=l.loop,c=o-h,Array.from({length:37},(e,t)=>{let a=t/36,r=s(a),o=s(Math.min(1,a+1e3/60/800))-r,l=36===t?0:Math.min(1.6*i,.8*Math.abs(c)*o),d=h+c*r;return{offset:a,strokeDasharray:`${i+l} ${n-i-l}`,strokeDashoffset:`${c<0?d+l:d}px`}})),{duration:800})})},[e,l]),(0,t.jsx)("svg",{ref:r,className:"pc__corners","aria-hidden":!0,children:l&&(e?l.lit:l.rest).map((e,a)=>(0,t.jsx)("rect",{x:"0.5",y:"0.5",width:l.w-1,height:l.h-1,rx:l.r,style:{strokeDasharray:`${l.len} ${l.loop-l.len}`,strokeDashoffset:`${e}px`}},a))})}function l({c:e,lit:i,n:s}){let c=(0,a.useRef)(null),[h,d]=(0,a.useState)(i);return(0,a.useEffect)(()=>{if(i||!window.matchMedia("(hover: none)").matches)return;let e=new IntersectionObserver(([e])=>d(e.isIntersecting),{rootMargin:"-35% 0px -35% 0px"});return e.observe(c.current),()=>e.disconnect()},[i]),(0,t.jsxs)("article",{ref:c,className:"pc","data-float":s+1,"data-lit":h||void 0,onPointerEnter:e=>"touch"!==e.pointerType&&!i&&d(!0),onPointerLeave:e=>"touch"!==e.pointerType&&!i&&d(!1),onFocus:()=>!i&&d(!0),onBlur:e=>!e.currentTarget.contains(e.relatedTarget)&&!i&&d(!1),children:[(0,t.jsx)(n,{on:h}),(0,t.jsxs)("div",{className:"pc__wall",children:[(0,t.jsx)("p",{className:"pc__hint","aria-hidden":!0,children:(0,t.jsx)("span",{children:"Наведите"})}),(0,t.jsxs)("p",{className:"pc__price",children:[(0,t.jsx)("span",{className:"pc__from",style:e.from?void 0:{visibility:"hidden"},children:"от"}),(0,t.jsx)("span",{className:"pc__sum",children:e.price})]}),(0,t.jsxs)("span",{className:"pc__lamp","aria-hidden":!0,children:[(0,t.jsx)("span",{className:"pc__panel"}),(0,t.jsx)("span",{className:"pc__beam"})]}),(0,t.jsxs)("div",{className:"pc__foot",children:[(0,t.jsx)("h3",{className:"pc__name",children:e.name}),(0,t.jsx)("p",{className:"pc__body",children:(0,o.nb)(e.body)}),(0,t.jsx)("div",{className:"pc__cta",children:(0,t.jsx)(r.default,{big:!0})})]})]})]})}e.s(["default",0,function({lit:e=!1}){return(0,t.jsxs)("section",{id:"pricing",className:"wrap pcs","aria-labelledby":"pricing-title",children:[(0,t.jsx)("h2",{id:"pricing-title",className:"sr-only",children:"Услуги и цены"}),i.map((a,r)=>(0,t.jsx)(l,{c:a,lit:e,n:r},a.name))]})}])},60667,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(30114),o=e.i(14269);let i=e.i(10502).PROJECTS.map(({slug:e,name:t,frames:a,previewVideo:o})=>a.flatMap(([a,i,s],n)=>{if(!s)return[];let l=0===n?o:void 0;return[{image:`${r.BASE}/cases/${e}/${a}.webp`,name:0===n?t:`${t} \xb7 ${i}`,ratio:l?.ratio??s,video:l}]})),s=Array.from({length:Math.max(...i.map(e=>e.length))},(e,t)=>i.flatMap(e=>e.slice(t,t+1))).flat();e.s(["default",0,function(){let e=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=e.current,a=t?.parentElement;if(!t||!a)return;let r=window.matchMedia("(prefers-reduced-motion: reduce)"),o=null,i=!1,s=()=>{if(r.matches){o?.cancel(),o=null;return}let e=t.getBoundingClientRect().width/2/48*1e3;if(e<=0)return;let a=o?.effect;if(o&&a){let t=a.getComputedTiming().progress??0;a.updateTiming({duration:e}),o.currentTime=t*e;return}o=t.animate([{transform:"translate3d(0, 0, 0)"},{transform:"translate3d(-50%, 0, 0)"}],{duration:e,iterations:1/0}),i||o.pause()},n=new IntersectionObserver(([e])=>{(i=e.isIntersecting)?o?.play():o?.pause()}),l=new ResizeObserver(s);return n.observe(a),l.observe(t),r.addEventListener("change",s),s(),()=>{o?.cancel(),n.disconnect(),l.disconnect(),r.removeEventListener("change",s)}},[]),(0,t.jsxs)("section",{id:"showreel",className:"reel","aria-labelledby":"reel-title","data-stage":!0,children:[(0,t.jsx)("h2",{id:"reel-title",className:"sr-only",children:"Шоурил: последние работы"}),(0,t.jsx)("div",{ref:e,className:"reel__track",children:[0,1].flatMap(e=>s.map((a,i)=>(0,t.jsxs)("div",{className:`reel__card reel__card--image${a.video?" reel__card--video":""}`,"aria-hidden":1===e||void 0,style:{"--ar":a.ratio,"--n":i},children:[a.video?(0,t.jsx)(o.default,{className:"reel__image",src:`${r.BASE}/cases/${a.video.src}`,poster:`${r.BASE}/cases/${a.video.poster}`}):(0,t.jsx)("img",{className:"reel__image",src:a.image,alt:"",loading:"lazy",decoding:"async",draggable:!1}),(0,t.jsx)("span",{className:"reel__caption",children:a.name})]},e+"-"+a.image)))})]})}])},18143,e=>{"use strict";e.s(["nb",0,function(e){return e.replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s+/g,"$1$2 ").replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s+/g,"$1$2 ").replace(/\s+—/g," —")}])}]);