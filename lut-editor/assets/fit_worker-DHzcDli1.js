(function(){"use strict";class N{__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,X.unregister(this),e}free(){const e=this.__destroy_into_raw();a.__wbg_luteditor_free(e,0)}begin_fit(e){const n=a.luteditor_begin_fit(this.__wbg_ptr,e);if(n[2])throw _(n[1]);return n[0]>>>0}cancel_fit(e){return a.luteditor_cancel_fit(this.__wbg_ptr,e)!==0}controls_json(){let e,n;try{const r=a.luteditor_controls_json(this.__wbg_ptr);return e=r[0],n=r[1],g(r[0],r[1])}finally{a.__wbindgen_free(e,n,1)}}export_cube(){let e,n;try{const i=a.luteditor_export_cube(this.__wbg_ptr);var r=i[0],s=i[1];if(i[3])throw r=0,s=0,_(i[2]);return e=r,n=s,g(r,s)}finally{a.__wbindgen_free(e,n,1)}}fit_batch(e,n){let r,s;try{const c=a.luteditor_fit_batch(this.__wbg_ptr,e,n);var i=c[0],o=c[1];if(c[3])throw i=0,o=0,_(c[2]);return r=i,s=o,g(i,o)}finally{a.__wbindgen_free(r,s,1)}}fit_gpu_candidates(e,n){const r=a.luteditor_fit_gpu_candidates(this.__wbg_ptr,e,n);if(r[3])throw _(r[2]);var s=P(r[0],r[1]).slice();return a.__wbindgen_free(r[0],r[1]*4,4),s}fit_gpu_results(e,n){let r,s;try{const c=+e,l=Y(n,a.__wbindgen_malloc),d=h,u=a.luteditor_fit_gpu_results(this.__wbg_ptr,c,l,d);var i=u[0],o=u[1];if(u[3])throw i=0,o=0,_(u[2]);return r=i,s=o,g(i,o)}finally{a.__wbindgen_free(r,s,1)}}fit_gpu_samples(e){const n=a.luteditor_fit_gpu_samples(this.__wbg_ptr,e);if(n[3])throw _(n[2]);var r=P(n[0],n[1]).slice();return a.__wbindgen_free(n[0],n[1]*4,4),r}fit_loss(){const e=a.luteditor_fit_loss(this.__wbg_ptr);return e[0]===0?void 0:e[1]}fit_prepare_batch(e,n){let r,s;try{const c=a.luteditor_fit_prepare_batch(this.__wbg_ptr,e,n);var i=c[0],o=c[1];if(c[3])throw i=0,o=0,_(c[2]);return r=i,s=o,g(i,o)}finally{a.__wbindgen_free(r,s,1)}}fit_verify_best_batch(e,n){let r,s;try{const c=a.luteditor_fit_verify_best_batch(this.__wbg_ptr,e,n);var i=c[0],o=c[1];if(c[3])throw i=0,o=0,_(c[2]);return r=i,s=o,g(i,o)}finally{a.__wbindgen_free(r,s,1)}}fit_verify_gpu_batch(e,n,r){let s,i;try{const l=a.luteditor_fit_verify_gpu_batch(this.__wbg_ptr,e,n,r);var o=l[0],c=l[1];if(l[3])throw o=0,c=0,_(l[2]);return s=o,i=c,g(o,c)}finally{a.__wbindgen_free(s,i,1)}}generation(){return a.luteditor_generation(this.__wbg_ptr)>>>0}load_cube(e){let n,r;try{const o=M(e,a.__wbindgen_malloc,a.__wbindgen_realloc),c=h,l=a.luteditor_load_cube(this.__wbg_ptr,o,c);var s=l[0],i=l[1];if(l[3])throw s=0,i=0,_(l[2]);return n=s,r=i,g(s,i)}finally{a.__wbindgen_free(n,r,1)}}constructor(){const e=a.luteditor_new();return this.__wbg_ptr=e,X.register(this,this.__wbg_ptr,this),this}publish_fit(e){const n=a.luteditor_publish_fit(this.__wbg_ptr,e);if(n[1])throw _(n[0])}render_json(){let e,n;try{const i=a.luteditor_render_json(this.__wbg_ptr);var r=i[0],s=i[1];if(i[3])throw r=0,s=0,_(i[2]);return e=r,n=s,g(r,s)}finally{a.__wbindgen_free(e,n,1)}}reset_controls(){a.luteditor_reset_controls(this.__wbg_ptr)}resolution_json(){let e,n;try{const r=a.luteditor_resolution_json(this.__wbg_ptr);return e=r[0],n=r[1],g(r[0],r[1])}finally{a.__wbindgen_free(e,n,1)}}set_codec(e,n,r,s){const i=+s;let o,c,l,d,u,v;try{o=M(e,a.__wbindgen_malloc,a.__wbindgen_realloc),c=h,l=M(n,a.__wbindgen_malloc,a.__wbindgen_realloc),d=h,u=M(r,a.__wbindgen_malloc,a.__wbindgen_realloc),v=h}catch(A){throw u&&a.__wbindgen_free(u,v*1,1),l&&a.__wbindgen_free(l,d*1,1),o&&a.__wbindgen_free(o,c*1,1),A}const y=a.luteditor_set_codec(this.__wbg_ptr,o,c,l,d,u,v,i);if(y[1])throw _(y[0])}set_control(e,n){const r=a.luteditor_set_control(this.__wbg_ptr,e,n);if(r[1])throw _(r[0])}set_controls(e,n){let r,s,i,o;try{r=ae(e,a.__wbindgen_malloc),s=h,i=Y(n,a.__wbindgen_malloc),o=h}catch(l){throw i&&a.__wbindgen_free(i,o*8,8),r&&a.__wbindgen_free(r,s*4,4),l}const c=a.luteditor_set_controls(this.__wbg_ptr,r,s,i,o);if(c[1])throw _(c[0])}set_resolution(e,n){let r,s;try{const c=+n,l=M(e,a.__wbindgen_malloc,a.__wbindgen_realloc),d=h,u=a.luteditor_set_resolution(this.__wbg_ptr,l,d,c);var i=u[0],o=u[1];if(u[3])throw i=0,o=0,_(u[2]);return r=i,s=o,g(i,o)}finally{a.__wbindgen_free(r,s,1)}}viewport_points(){const e=a.luteditor_viewport_points(this.__wbg_ptr);if(e[3])throw _(e[2]);var n=P(e[0],e[1]).slice();return a.__wbindgen_free(e[0],e[1]*4,4),n}}Symbol.dispose&&(N.prototype[Symbol.dispose]=N.prototype.free);function re(){return{__proto__:null,"./perceptual_grade_lut_editor_wasm_bg.js":{__proto__:null,__wbg___wbindgen_throw_4c88d8bf264fd984:function(e,n){throw new Error(g(e,n))},__wbindgen_generic_0000000000000001:function(e,n){return g(e,n)},__wbindgen_init_externref_table:function(){const e=a.__wbindgen_externrefs;e.set(0,void 0),e.set(1024,void 0),e.set(1025,null),e.set(1026,!0),e.set(1027,!1)}}}}const X=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(t=>a.__wbg_luteditor_free(t,1));function P(t,e){return t=t>>>0,ne().subarray(t/4,t/4+e)}let T=null;function ne(){return(T===null||T.byteLength===0)&&(T=new Float32Array(a.memory.buffer)),T}let S=null;function ie(){return(S===null||S.byteLength===0)&&(S=new Float64Array(a.memory.buffer)),S}function g(t,e){return t=t>>>0,ce(O().subarray(t,t+e))}let F=null;function se(){return(F===null||F.byteLength===0)&&(F=new Uint32Array(a.memory.buffer)),F}let E=null;function O(){return(E===null||E.byteLength===0)&&(E=new Uint8Array(a.memory.buffer)),E}function ae(t,e){const n=e(t.length*4,4)>>>0;return se().set(t,n/4),h=t.length,n}function Y(t,e){const n=e(t.length*8,8)>>>0;return ie().set(t,n/8),h=t.length,n}function M(t,e,n){if(n===void 0){const c=W.encode(t),l=e(c.length,1)>>>0;return O().subarray(l,l+c.length).set(c),h=c.length,l}let r=t.length,s=e(r,1)>>>0;const i=O();let o=0;for(;o<r;o++){const c=t.charCodeAt(o);if(c>127)break;i[s+o]=c}if(o!==r){o!==0&&(t=t.slice(o)),s=n(s,r,r=o+t.length*3,1)>>>0;const c=O().subarray(s+o,s+r),l=W.encodeInto(t,c);o+=l.written,s=n(s,r,o,1)>>>0}return h=o,s}function _(t){const e=a.__wbindgen_externrefs.get(t);return a.__externref_table_dealloc(t),e}let C=new TextDecoder("utf-8",{ignoreBOM:!0});C.decode();const oe=2146435072;let D=0;function ce(t){return D+=t.length,D>=oe&&(C=new TextDecoder("utf-8",{ignoreBOM:!0}),C.decode(),D=t.length),C.decode(t)}const W=new TextEncoder;"encodeInto"in W||(W.encodeInto=function(t,e){const n=W.encode(t);return e.set(n),{read:t.length,written:n.length}});let h=0,a;function le(t,e){return a=t.exports,T=null,S=null,F=null,E=null,a.__wbindgen_start(),a}async function fe(t,e){if(typeof Response=="function"&&t instanceof Response){if(!t.ok)throw new Error(`failed to fetch Wasm: ${t.status} ${t.statusText} fetching '${t.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(t,e)}catch(s){if(n(t.type)&&t.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",s);else throw s}const r=await t.arrayBuffer();return await WebAssembly.instantiate(r,e)}else{const r=await WebAssembly.instantiate(t,e);return r instanceof WebAssembly.Instance?{instance:r,module:t}:r}function n(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}let R;async function ue(t){return a!==void 0?a:(R===void 0&&(R=de(t),R.catch(()=>{R=void 0})),R)}async function de(t){t!==void 0&&(Object.getPrototypeOf(t)===Object.prototype?{module_or_path:t}=t:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),t===void 0&&(t=new URL(""+new URL("perceptual_grade_lut_editor_wasm_bg-D9AV2bxp.wasm",self.location.href).href,self.location.href));const e=re();(typeof t=="string"||typeof Request=="function"&&t instanceof Request||typeof URL=="function"&&t instanceof URL)&&(t=fetch(t));const{instance:n,module:r}=await fe(await t,e);return le(n)}const J=139,B=64,Q=8192,_e=`
struct Settings { rows: u32, groups: u32, padding0: u32, padding1: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> samples: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read> candidates: array<f32>;
@group(0) @binding(3) var<storage, read_write> losses: array<vec4<f32>>;
var<workgroup> partials: array<vec2<f32>, ${B}>;

const CAT = mat3x3<f32>(
  vec3<f32>(0.401288, -0.250268, -0.002079),
  vec3<f32>(0.650173, 1.204414, 0.048952),
  vec3<f32>(-0.051461, 0.045854, 0.953127));
const WHITE = vec3<f32>(0.9504559, 1.0, 1.0890578);
const FL = 0.466468345;
const GAMMA = 0.943019577;
const HK = 66.0;

fn row(base: u32, p: vec3<f32>) -> vec3<f32> {
  return vec3<f32>(
    candidates[base] * p.x + candidates[base + 1u] * p.y + candidates[base + 2u] * p.z,
    candidates[base + 3u] * p.x + candidates[base + 4u] * p.y + candidates[base + 5u] * p.z,
    candidates[base + 6u] * p.x + candidates[base + 7u] * p.y + candidates[base + 8u] * p.z);
}
fn response(x: f32, extended: bool) -> f32 {
  let p = pow(abs(FL * x), 0.42);
  if (extended && p > 27.13) { return sign(x) * 100.0 * (1.0 + p / 27.13); }
  return sign(x) * 400.0 * p / (27.13 + p);
}
fn response3(c: vec3<f32>, extended: bool) -> vec3<f32> {
  return vec3<f32>(response(c.x, extended), response(c.y, extended), response(c.z, extended));
}
fn normalizedCones(x: vec3<f32>) -> vec3<f32> {
  let d = x - x.y * WHITE;
  let r = CAT * d;
  let w = CAT * WHITE;
  return vec3<f32>(x.y) + r / w;
}
fn eccentricity(a: f32, b: f32) -> f32 {
  let radius = length(vec2<f32>(a, b));
  if (radius == 0.0) { return 1.0; }
  let c = a / radius; let s = b / radius;
  let c2 = c*c - s*s; let s2 = 2.0*c*s;
  let c3 = c2*c - s2*s; let s3 = s2*c + c2*s;
  let c4 = c2*c2 - s2*s2; let s4 = 2.0*c2*s2;
  return 1.0 - .0582*c - .0258*c2 - .1347*c3 + .0289*c4
    - .1475*s - .0308*s2 + .0385*s3 + .0096*s4;
}
fn chart(x: vec3<f32>) -> vec3<f32> {
  let aw = 3.05 * 10.4243112;
  let ach = (2.0*x.x + x.y + .05*x.z) / aw;
  let a = (x.x - x.y) + (x.z - x.y) / 11.0;
  let b = ((x.x - x.z) + (x.y - x.z)) / 9.0;
  let k = 1204.0 / aw * eccentricity(a, b);
  return vec3<f32>(100.0 * pow(abs(ach), GAMMA) * sign(ach), a*k, b*k);
}
fn chartToCones(v: vec3<f32>) -> vec3<f32> {
  let white_response = response(1.0, false);
  let neutral = white_response * pow(abs(v.x) / 100.0, 1.0 / GAMMA) * sign(v.x);
  let opponent = 3.05 * white_response / (1204.0 * eccentricity(v.y, v.z) * 1403.0);
  let q = vec3<f32>(451.0*v.y + 288.0*v.z, -891.0*v.y - 261.0*v.z, -220.0*v.y - 6300.0*v.z);
  let signed_value = vec3<f32>(neutral) + opponent * q;
  let u = abs(signed_value);
  let value = select(27.13*u/(vec3<f32>(400.0)-u), 27.13*(u/100.0-vec3<f32>(1.0)), u > vec3<f32>(200.0));
  return sign(signed_value) * pow(value, vec3<f32>(1.0 / 0.42)) / FL;
}
fn brightness(p: vec3<f32>) -> f32 { return sqrt(p.x*p.x + HK * length(p.yz)); }
fn harmonic(a: f32, b: f32) -> f32 { return 2.0*a*b / (a+b); }
fn rayGain(j: f32, chroma: f32, h: f32) -> f32 {
  if (h == 0.0) { return 1.0; }
  let axis = HK * chroma;
  return 2.0 * h * h / (length(vec2<f32>(axis, 2.0*j*h)) + axis);
}
fn preserve(p: vec3<f32>, ab: vec2<f32>) -> vec3<f32> {
  let old = length(p.yz); let next = length(ab);
  let gain = select(rayGain(p.x, next, brightness(p)), 1.0, old == next);
  return vec3<f32>(p.x, ab) * gain;
}
fn rational(t: f32, rate: f32, left: f32, right: f32) -> vec2<f32> {
  let cross = t * (1.0-t);
  let denominator = rate + (left + right - 2.0*rate)*cross;
  let value = (rate*t*t + left*cross) / denominator;
  let derivative = rate * (right*t*t + 2.0*rate*cross + left*(1.0-t)*(1.0-t)) / (denominator*denominator);
  return vec2<f32>(value, derivative);
}
fn log1p(x: f32) -> f32 {
  let y = 1.0 + x;
  if (y == 1.0) { return x; }
  return log(y) * (x / (y - 1.0));
}
fn tone(p: vec3<f32>, base: u32) -> vec3<f32> {
  let h = brightness(p); if (h == 0.0) { return p; }
  var i = 3u;
  for (var k = 0u; k < 4u; k++) {
    if (h < candidates[base+32u+k+1u]) { i = k; break; }
  }
  let source = candidates[base+32u+i];
  let width = candidates[base+33u+i]-source;
  let t = clamp((h-source)/width, 0.0, 1.0);
  let rate = candidates[base+37u+i];
  let curve = rational(t, rate, candidates[base+41u+i], candidates[base+42u+i]);
  var y = candidates[base+27u+i] + (candidates[base+28u+i]-candidates[base+27u+i])*curve.x;
  var derivative = rate*curve.y;
  if (h > candidates[base+36u]) {
    y = candidates[base+31u] + candidates[base+40u]*(h-candidates[base+36u]);
    derivative = candidates[base+40u];
  }
  let q = p * rayGain(p.x, length(p.yz), y);
  let follow = candidates[base + 46u];
  if (follow != 0.0) {
    let elasticity = h * derivative / y;
    let e = elasticity * elasticity;
    return preserve(q, q.yz * exp2(follow * (e-1.0)/(e+1.0)));
  }
  return q;
}
fn warp(p: vec3<f32>, base: u32) -> vec3<f32> {
  let chroma = length(p.yz); if (chroma == 0.0) { return p; }
  let hue = degrees(atan2(p.z, p.y));
  let sector = (hue - 30.0 - floor((hue - 30.0)/360.0)*360.0) / 60.0;
  let i = min(u32(floor(sector)), 5u); let k = (i + 1u) % 6u; let t = sector - f32(i);
  let li = base + 75u + i*5u; let ri = base + 75u + k*5u;
  let left_gain = candidates[base+69u+i]; let right_gain = candidates[base+69u+k];
  let midpoint = candidates[li+3u];
  let midpoint_gain = sqrt(left_gain*right_gain)*exp2(midpoint);
  var density: f32;
  if (t < 0.5) {
    density = mix(left_gain, midpoint_gain, 2.0*t);
  } else {
    density = mix(midpoint_gain, right_gain, 2.0*t-1.0);
  }
  let split = .5 + .005*candidates[li+4u];
  let gap = candidates[base+57u+i];
  let first = 2.0*gap/60.0*split; let last = 2.0*gap/60.0*(1.0-split);
  let middle = harmonic(first, last);
  var angleT: f32;
  if (t < 0.5) {
    angleT = split * rational(t*2.0, first, candidates[base+63u+i], middle).x;
  } else {
    angleT = split + (1.0-split) * rational(2.0*t-1.0, last, middle, candidates[base+63u+k]).x;
  }
  let angle = radians(candidates[li+2u] + gap*angleT - 60.0*t);
  let rotated = vec2<f32>(p.y*cos(angle)-p.z*sin(angle), p.y*sin(angle)+p.z*cos(angle));
  return preserve(p, rotated*density);
}
fn warpExposure(p: vec3<f32>, base: u32) -> vec3<f32> {
  let chroma = length(p.yz); if (chroma == 0.0) { return p; }
  let hue = degrees(atan2(p.z, p.y));
  let sector = (hue - 30.0 - floor((hue - 30.0)/360.0)*360.0) / 60.0;
  let i = min(u32(floor(sector)), 5u); let k = (i + 1u) % 6u; let t = sector - f32(i);
  let li = base + 75u + i*5u; let ri = base + 75u + k*5u;
  let exposure = 2.0*mix(candidates[li], candidates[ri], t);
  let protection = chroma / length(vec2<f32>(chroma, candidates[base+105u]*p.x));
  return p * exp2(protection*protection*exposure);
}
fn ucs(x: vec3<f32>) -> vec3<f32> {
  let c = chart(response3(normalizedCones(x), false));
  let radius = length(c.yz);
  let gain = select((2.4/.098)*log1p(.098*radius)/radius, 2.4, radius == 0.0);
  return vec3<f32>(1.7*c.x/(1.0+.007*abs(c.x)), c.y*gain, c.z*gain);
}
fn blackWeight(t: f32, q: f32) -> f32 {
  let k = 2.0/(1.0+q);
  if (t >= 0.0) {
    if (t < q) { return 1.0-k*t; }
    return (1.0-t)*(1.0-t)/(1.0-q*q);
  }
  let u = 1.0+t;
  return u*u*(1.0-(2.0+k)*t);
}
fn opponentScale(ab: vec2<f32>, inverseScale: bool) -> vec2<f32> {
  let aw = 3.05 * response(1.0, false);
  let e0 = 1.0 - .0582 - .0258 - .1347 + .0289;
  let ep0 = -.1475 - 2.0*.0308 + 3.0*.0385 + 4.0*.0096;
  let f0 = 1204.0/aw*e0;
  let cross0 = 1204.0/aw*ep0;
  let radius = length(ab);
  if (radius == 0.0) {
    if (inverseScale) {
      return vec2<f32>(ab.x/f0-cross0*ab.y/(f0*f0), ab.y/f0);
    }
    return vec2<f32>(f0*ab.x+cross0*ab.y, f0*ab.y);
  }
  let factor = 1204.0/aw*eccentricity(ab.x/radius, ab.y/radius);
  return select(ab*factor, ab/factor, inverseScale);
}
fn finite3(v: vec3<f32>) -> bool { return all(abs(v) <= vec3<f32>(3.402823466e38)); }
fn saturation(point: vec3<f32>, base: u32) -> vec3<f32> {
  let contrast = candidates[base+127u];
  let pivot = candidates[base+128u];
  let stops = candidates[base+136u];
  let old_chroma = length(point.yz);
  if (old_chroma == 0.0) { return point; }
  let radius = abs(point.x)*pivot;
  let ratio = min(old_chroma, radius)/max(old_chroma, radius);
  let blend = contrast*(1.0-ratio)+ratio;
  let gain = select(blend, 1.0/blend, old_chroma < radius)*exp2(stops);
  return vec3<f32>(point.x, point.yz*gain);
}
fn compression(point: vec3<f32>, base: u32) -> vec3<f32> {
  let strength = candidates[base+129u];
  let knee = candidates[base+130u];
  let slope = candidates[base+131u];
  let old_chroma = length(point.yz);
  if (old_chroma == 0.0) { return point; }
  let h = abs(point.x);
  let chroma = old_chroma;
  if (chroma <= knee*h || strength == 0.0) { return point; }
  let s = candidates[base+137u];
  var axis = 0.0;
  var start = 0.0;
  if (h > 0.0) {
    axis = select(h, 2.0*s-s*s/h, h < s);
    let offset = axis - slope*chroma;
    let rate = slope*knee;
    let k = 1.0-rate;
    var join = offset/k;
    if (offset < k*s) {
      let b = 2.0 - offset/s;
      join = (2.0*s/b)/(1.0 + sqrt(max(1.0-4.0*rate/(b*b), 0.0)));
    }
    start = min(knee*join, chroma);
  }
  let excess = chroma-start;
  let weight = strength*sqrt(excess/100.0);
  let ratio = 1.0/((1.0+weight)*(1.0+weight));
  let removed = excess*(1.0-ratio);
  let shifted = axis-slope*removed;
  let magnitude = select(shifted, s*s/(2.0*s-shifted), shifted < s);
  let j = select(magnitude*sign(point.x), point.x, h == 0.0 || slope == 0.0);
  let chroma_gain = ratio+(1.0-ratio)*start/chroma;
  return vec3<f32>(j, point.yz*chroma_gain);
}
fn apply(scene: vec3<f32>, base: u32) -> vec3<f32> {
  if (!finite3(scene)) { return scene; }
  let linear = row(base, scene);
  if (!finite3(linear)) { return linear; }
  let points = chart(response3(normalizedCones(linear), true));
  let toned = tone(warp(points, base), base);
  let t = clamp(toned.x / candidates[base+106u], -1.0, 1.0);
  let j = toned.x + candidates[base+108u] * blackWeight(t, candidates[base+107u]);
  var ab = toned.yz;
  let x = sqrt(abs(j));
  var response_ab = opponentScale(ab, true);
  var shift = vec2<f32>(0.0);
  var previous = vec2<f32>(0.0);
  for (var i = 0u; i < 5u; i++) {
    let lo = candidates[base+109u+i]; let hi = candidates[base+110u+i];
    let u = (x-lo)/(hi-lo);
    var mix_value = clamp(u, 0.0, 1.0);
    if (i == 0u) { mix_value = mix_value*mix_value*(3.0-2.0*mix_value); }
    if (i == 4u) { mix_value = max(u, 0.0); }
    let value = vec2<f32>(candidates[base+117u+i*2u], candidates[base+118u+i*2u]);
    shift += mix_value*(value-previous);
    previous = value;
  }
  response_ab = opponentScale(response_ab+shift, false);
  let stops = candidates[base+136u];
  let saturated = saturation(vec3<f32>(j, response_ab), base);
  let compressed = compression(saturated, base);
  let point = warpExposure(compressed, base);
  return row(base+9u, chartToCones(point));
}
@compute @workgroup_size(${B})
fn main(@builtin(global_invocation_id) id: vec3<u32>,
    @builtin(workgroup_id) group: vec3<u32>, @builtin(local_invocation_index) lane: u32) {
  let base = id.y*139u;
  var partial = vec2<f32>(0.0);
  if (id.x < settings.rows && candidates[base+138u] >= 0.5) {
    let sample_index = id.x + settings.padding0;
    let scene = samples[sample_index*2u].xyz;
    let target_value = samples[sample_index*2u+1u].xyz;
    let xyzd = apply(scene, base);
    if (finite3(xyzd)) {
      let value = ucs(xyzd);
      let d = value-target_value;
      let error = dot(d, d);
      if (abs(error) <= 3.402823466e38) { partial = vec2<f32>(error, 1.0); }
    }
  }
  partials[lane] = partial;
  workgroupBarrier();
  for (var stride = ${B/2}u; stride > 0u; stride /= 2u) {
    if (lane < stride) { partials[lane] += partials[lane + stride]; }
    workgroupBarrier();
  }
  if (lane == 0u) { losses[group.y*settings.groups+group.x] = vec4<f32>(partials[0], 0.0, 1.0); }
}
`;class H{constructor(e,n,r,s,i){this.device=e,this.layout=n,this.pipeline=r,this.samplesBuffer=s,this.sampleRows=i,e.lost.then(()=>{this.valid=!1})}valid=!0;static async create(e){if(e.length===0||e.length%8!==0||!e.every(Number.isFinite))return;const n=globalThis.navigator?.gpu;let r;try{const s=await n?.requestAdapter();if(!s)return;r=await s.requestDevice();const i=r.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:"uniform"}},{binding:1,visibility:4,buffer:{type:"read-only-storage"}},{binding:2,visibility:4,buffer:{type:"read-only-storage"}},{binding:3,visibility:4,buffer:{type:"storage"}}]}),o=r.createPipelineLayout({bindGroupLayouts:[i]}),c=r.createShaderModule({code:_e}),l=await r.createComputePipelineAsync({layout:o,compute:{module:c,entryPoint:"main"}}),d=r.createBuffer({size:e.byteLength,usage:136});return r.queue.writeBuffer(d,0,e),new H(r,i,l,d,e.length/8)}catch{r?.destroy();return}}destroy(){this.valid=!1,this.samplesBuffer.destroy(),this.device.destroy()}async score(e,n){if(!this.valid||this.sampleRows===0||e.length===0||e.length%J!==0||!e.every(Number.isFinite))throw new Error("Invalid GPU candidate batch");const r=this.sampleRows,s=e.length/J,i=new Float64Array(s),o=new Uint32Array(s);for(let l=0;l<r;l+=Q){const d=Math.min(Q,r-l),u=Math.ceil(d/B),v=await this.dispatch(this.pipeline,this.samplesBuffer,e,d,s,u*s,l);for(let y=0;y<s;y+=1){let A=0,w=0;for(let k=0;k<u;k+=1){const m=(y*u+k)*4;if(v[m+3]!==1)throw new Error("The WebGPU fit dispatch did not complete");A+=v[m],w+=v[m+1]}i[y]+=A,o[y]+=w}if(!n(s*(l+d)/r))throw new Error("WebGPU fit scoring was cancelled")}const c=new Float64Array(s);for(let l=0;l<s;l+=1)if(e[l*J+138]<.5)c[l]=1e30;else{if(o[l]!==r||!Number.isFinite(i[l])||i[l]<0)throw new Error("The WebGPU fit did not produce a finite loss for each sample");c[l]=i[l]/r}return c}async dispatch(e,n,r,s,i,o,c=0){const{device:l}=this,d=[],u=(w,k)=>{const m=l.createBuffer({size:w,usage:k});return d.push(m),m},v=Math.ceil(s/B),y=o*16;let A;try{const w=u(16,72),k=u(r.byteLength,136),m=u(y,132),G=u(y,9);l.queue.writeBuffer(k,0,r);const te=new ArrayBuffer(16),K=new DataView(te);K.setUint32(0,s,!0),K.setUint32(4,v,!0),K.setUint32(8,c,!0),l.queue.writeBuffer(w,0,te);const we=l.createBindGroup({layout:this.layout,entries:[{binding:0,resource:{buffer:w}},{binding:1,resource:{buffer:n}},{binding:2,resource:{buffer:k}},{binding:3,resource:{buffer:m}}]}),V=l.createCommandEncoder(),I=V.beginComputePass();if(I.setPipeline(e),I.setBindGroup(0,we),I.dispatchWorkgroups(v,i),I.end(),V.copyBufferToBuffer(m,0,G,0,y),l.queue.submit([V.finish()]),await G.mapAsync(1),A=G,!this.valid)throw new Error("The WebGPU Grade device was lost");return new Float32Array(G.getMappedRange().slice(0))}finally{A?.unmap();for(const w of d)w.destroy()}}}const Z=self,pe=250,z=8192,be=32,q=new MessageChannel,ee=[];q.port1.onmessage=()=>ee.shift()?.();const L=()=>new Promise(t=>{ee.push(t),q.port2.postMessage(0)});let f,p=null;function b(t,e,n){Z.postMessage({...e,id:t.id,revision:t.revision},n)}const U=()=>JSON.parse(f.controls_json()),ge=()=>JSON.parse(f.resolution_json());function $(t){b(t,{type:"controls",controls:U(),loss:f.fit_loss()??null})}function x(){p&&f.cancel_fit(p.token),p=null}function he(t){x();const e={token:f.begin_fit(pe),request:t,backend:"wasm"};p=e;let n;function r(s,i){const o=Math.round((s.phase_progress??0)*100);n?.phase===s.phase&&n.step===s.step&&n.percent===o&&n.backend===i||(n={phase:s.phase,step:s.step,percent:o,backend:i},b(t,{type:"progress",fit:s,backend:i}))}(async()=>{let s;try{let i=JSON.parse(f.fit_prepare_batch(e.token,z));for(;i.phase==="preparing";){if(r(i,"wasm"),await L(),p!==e)return;i=JSON.parse(f.fit_prepare_batch(e.token,z))}if("gpu"in navigator)try{if(r({...i,phase:"gpu_setup",phase_progress:null},"webgpu"),await L(),p!==e)return;const o=f.fit_gpu_samples(e.token);s=await H.create(o)}catch{}for(;p===e;){if(e.backend=s?"webgpu":"wasm",i.done){b(t,{type:"fit-ready"});return}if(r(i,e.backend),await L(),p!==e)return;if(s)try{if(i.phase==="gpu_verify"){i=JSON.parse(f.fit_verify_best_batch(e.token,z));continue}const o=f.fit_gpu_candidates(e.token,be);let c=new Float64Array(0);if(o.length){const l=i.phase_progress??0;if(c=await s.score(o,d=>p!==e?!1:(r({...i,phase_progress:l+d/i.phase_candidates},"webgpu"),!0)),p!==e)return;if(i.phase==="initial")do{if(i=JSON.parse(f.fit_verify_gpu_batch(e.token,c[0],z)),r(i,"webgpu"),i.phase_progress===1)break;if(await L(),p!==e)return}while(!0)}i=JSON.parse(f.fit_gpu_results(e.token,c))}catch{if(p!==e)return;s.destroy(),s=void 0,i=JSON.parse(f.fit_batch(e.token,z))}else i=JSON.parse(f.fit_batch(e.token,z))}}catch(i){if(p!==e)return;x(),b(t,{type:"error",operation:"fit",message:j(i)})}finally{s?.destroy()}})()}function ye(t){const e=Float32Array.from(f.viewport_points());b(t,{type:"rendered",viewport:e},[e.buffer])}function j(t){return t instanceof Error?t.message:String(t)}async function ve(t){try{switch(t.type){case"load":{x();const e=JSON.parse(f.load_cube(t.text));b(t,{type:"loaded",info:e,name:t.name,controls:U()});break}case"resolution":f.set_resolution(t.kind,t.size),t.kind==="working"&&x(),b(t,{type:"resolution",kind:t.kind,info:ge()});break;case"codec":x(),f.set_codec(t.side,t.codec.gamut,t.codec.transfer,t.codec.eiStops),$(t);break;case"edit":{x();try{f.set_controls(Uint32Array.from(t.edits,e=>e.index),Float64Array.from(t.edits,e=>e.value)),$(t)}catch(e){b(t,{type:"edit-rejected",controls:U(),loss:f.fit_loss()??null,message:j(e)})}break}case"reset":x(),f.reset_controls(),$(t);break;case"fit":he(t);break;case"publish-fit":{const e=p;if(!e||e.request.id!==t.fitId||e.request.revision!==t.revision)break;try{f.publish_fit(e.token),p=null,b(e.request,{type:"fitted",controls:U(),loss:f.fit_loss()??null,backend:e.backend})}catch(n){p=null,b(e.request,{type:"error",operation:"fit",message:j(n)})}break}case"cancel":{x(),b(t,{type:"cancelled"});break}case"render":ye(t);break;case"export":b(t,{type:"exported",contents:f.export_cube()});break}}catch(e){b(t,{type:"error",operation:t.type,message:j(e)})}}(async()=>{try{await ue(),f=new N,Z.onmessage=t=>{ve(t.data)},b({id:0,revision:0},{type:"ready",controls:U()})}catch(t){b({id:0,revision:0},{type:"error",operation:"init",message:j(t)})}})()})();
