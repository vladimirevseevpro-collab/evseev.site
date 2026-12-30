import{A as e,C as t,F as n,K as r,g as i,it as a,q as o,r as s,rt as c,s as l,w as u}from"./three.module-C14-Kzjs.js";import{n as d}from"./quality-BzcFn9n0.js";import{i as ee,n as te,t as f}from"./trails-CpU1l4yA.js";var p=`
uniform vec2 uRes;
uniform float uOffset;
uniform float uTop;
uniform float uTime;
uniform float uDark;
`,m=`
vec4 place(vec2 p) {
  return vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
}
`,h=`
float grain(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
}
vec4 ink(vec3 c, float a) {
  a = clamp(a + grain(gl_FragCoord.xy) / 255.0 * step(0.002, a), 0.0, 1.0);
  return vec4(c * a, a * (1.0 - uDark * 0.3));
}
`,ne=`
${p}
attribute vec4 aBox;   // x0, x1, y, half height
attribute vec4 aState; // mode, since, end of fill, seed
attribute vec3 aColor;
varying vec2 vP;
varying vec4 vBox;
varying vec4 vState;
varying vec3 vColor;
${m}
void main() {
  float pad = aBox.w * 4.0;
  vec2 p = vec2(mix(aBox.x - pad, aBox.y + pad, position.x), (position.y * 2.0 - 1.0) * pad);
  vP = p;
  vBox = aBox;
  vState = aState;
  vColor = aColor;
  gl_Position = place(vec2(p.x + uOffset, p.y + aBox.z + uTop));
}
`,re=`
${p}
uniform float uFront;
varying vec2 vP;
varying vec4 vBox;
varying vec4 vState;
varying vec3 vColor;
${h}
void main() {
  float x0 = vBox.x, x1 = vBox.y, h = vBox.w;
  float mode = vState.x;
  // the ribbon thins a little towards its release
  float along = clamp((vP.x - x0) / max(x1 - x0, 1.0), 0.0, 1.0);
  float r = h * (1.0 - 0.28 * along);
  float d = length(vec2(vP.x - clamp(vP.x, x0, x1), vP.y)) - r;
  float body = 1.0 - smoothstep(-r * 0.55, r * 0.35, d);
  float rim = exp(-pow((d + r * 0.18) / (r * 0.3), 2.0));

  // waiting to be played: a faint wash, fading once the playhead has passed
  float passed = smoothstep(uFront - 70.0, uFront, vP.x);
  float a = body * (0.2 - 0.08 * along) * mix(0.3, 1.0, passed);
  vec3 col = vColor;

  if (mode > 0.5) {
    float age = uTime - vState.y;
    float end = mode < 1.5 ? clamp(uFront, x0, x1) : vState.z;
    float life = mode < 1.5 ? smoothstep(0.0, 0.09, age) : exp(-age * (mode < 2.5 ? 6.0 : 2.6));
    float filled = 1.0 - smoothstep(end - 1.0, end + r * 0.7, vP.x);
    float flow = sin(vP.x * 0.055 - uTime * 4.2 + vState.w * 6.3) * sin(vP.x * 0.021 - uTime * 1.7);
    float near = exp(-max(end - vP.x, 0.0) / 90.0);
    float core = exp(-pow(vP.y / (r * 0.36), 2.0)) * body;
    float light = (body * (0.36 + 0.11 * flow + 0.2 * near) + core * 0.1 + rim * 0.06) * filled * life;
    a = a + light * (1.0 - a);
    // a paler vein down the middle makes it read as light rather than a stroke
    col = mix(col, vec3(1.0, 0.9, 0.74), core * (0.16 + 0.34 * near) * filled * life);
    if (mode < 1.5) {
      vec2 q = vec2(vP.x - end, vP.y);
      float pulse = 0.86 + 0.14 * sin(uTime * 7.0 + vState.w * 6.3);
      float halo = exp(-dot(q, q) / (h * h * 5.0 * pulse)) * 0.5;
      float bead = 1.0 - smoothstep(h * 0.55, h * 0.8, length(q * vec2(1.35, 0.85)));
      float front = max(halo, bead * 0.9) * life;
      col = mix(col, vec3(1.0, 0.95, 0.86), 0.8 * exp(-dot(q, q) / (h * h * 0.16)));
      a = a + front * (1.0 - a);
    }
  }
  gl_FragColor = ink(col, a);
}
`,ie=`
${p}
attribute vec4 aBox;   // centre x, key width, height, intensity
attribute vec4 aState; // struck at, released at (or -1), seed, -
attribute vec3 aColor;
varying vec2 vP;
varying vec4 vBox;
varying vec4 vState;
varying vec3 vColor;
${m}
void main() {
  vec2 p = vec2((position.x - 0.5) * aBox.y * 6.0, position.y * aBox.z);
  vP = p;
  vBox = aBox;
  vState = aState;
  vColor = aColor;
  gl_Position = place(vec2(aBox.x + p.x, uRes.y - p.y));
}
`,ae=`
${p}
varying vec2 vP;
varying vec4 vBox;
varying vec4 vState;
varying vec3 vColor;
${h}
void main() {
  float age = uTime - vState.x;
  float grow = 1.0 - pow(1.0 - clamp(age / 0.17, 0.0, 1.0), 3.0);
  float env = mix(1.0, 0.66, smoothstep(0.1, 0.8, age));
  env *= 0.95 + 0.05 * sin(uTime * 2.8 + vState.z * 6.3);
  if (vState.y >= 0.0) env *= exp(-max(uTime - vState.y, 0.0) * 7.0);
  float v = vP.y / max(vBox.z * (0.35 + 0.65 * grow), 1.0);
  if (v >= 1.0) discard;
  float u = vP.x / (vBox.y * 0.5);
  float spread = 1.05 + v * 1.1;
  float band = exp(-pow(abs(u) / spread, 2.6) * 1.4);
  float rise = pow(1.0 - v, 1.7);
  float wisp = 0.86 + 0.14 * sin(vP.y * 0.075 - uTime * 3.4 + u * 2.1 + vState.z * 9.0) * sin(u * 3.3 + uTime * 0.9);
  float core = exp(-u * u * 3.0) * pow(1.0 - v, 2.6);
  // a low pool of light where the column leaves the keyboard
  float pool = exp(-vP.y / 11.0) * exp(-u * u / 4.2);
  float a = (band * rise * wisp * 0.56 + core * 0.2 + pool * 0.34) * vBox.w * env;
  vec3 col = mix(vColor, vec3(1.0, 0.82, 0.55), core * 0.45);
  gl_FragColor = ink(col, a);
}
`,oe=`
${p}
attribute vec4 aOrigin; // x, y, 1 when in score space, notehead size
attribute vec4 aHit;    // struck at, velocity, seed, -
attribute vec3 aColor;
varying vec2 vP;
varying vec4 vOrigin;
varying vec4 vHit;
varying vec3 vColor;
${m}
void main() {
  float reach = aOrigin.w * (2.4 + 3.4 * aHit.y) + 8.0;
  vec2 p = (position.xy * 2.0 - 1.0) * reach;
  vP = p;
  vOrigin = aOrigin;
  vHit = aHit;
  vColor = aColor;
  float alive = step(uTime - aHit.x, 1.0);
  gl_Position = place(aOrigin.xy + vec2(uOffset, uTop) * aOrigin.z + p * alive);
}
`,se=`
${p}
varying vec2 vP;
varying vec4 vOrigin;
varying vec4 vHit;
varying vec3 vColor;
${h}
void main() {
  float v = vHit.y, s = vOrigin.w;
  float k = (uTime - vHit.x) / (0.42 + 0.34 * v);
  if (k < 0.0 || k >= 1.0) discard;
  float out3 = 1.0 - pow(1.0 - k, 3.0);
  float dist = length(vP);
  float radius = mix(s * 0.6, s * (1.2 + 3.4 * v), out3);
  float thick = mix(s * (0.05 + 0.13 * v), 0.6, out3);
  float off = dist - radius;
  float ring = 1.0 - smoothstep(thick * 0.5, thick * 0.5 + 1.1, abs(off));
  // light trails inwards from the wave front, like a wash drying
  float wake = off < 0.0 ? exp(off / (s * (0.5 + 0.8 * v))) : exp(-off * off / 14.0);
  float fade = pow(1.0 - k, 1.7);
  float flash = exp(-dist * dist / (s * s * (1.2 + 3.0 * v))) * pow(1.0 - k, 3.0);
  float a = (ring * (0.14 + 0.34 * v) + wake * (0.05 + 0.3 * v * v)) * fade + flash * (0.14 + 0.44 * v);
  // warm hands bloom towards gold, cool ones towards sky: mixing across turns muddy
  vec3 bloom = vColor.r > vColor.b ? vec3(0.97, 0.7, 0.28) : vec3(0.45, 0.74, 0.98);
  vec3 col = mix(vColor, bloom, clamp(flash * v * 1.4 + (1.0 - ring) * 0.25, 0.0, 0.75));
  gl_FragColor = ink(col, a);
}
`,ce=`
${p}
attribute vec4 aSeed;   // angle, speed, size, rank
attribute vec4 aOrigin; // x, y, 1 when in score space, notehead size
attribute vec4 aHit;    // struck at, velocity, seed, -
attribute vec3 aColor;
varying vec2 vQ;
varying float vAlpha;
varying vec3 vColor;
${m}
void main() {
  float v = aHit.y, s = aOrigin.w;
  float age = uTime - aHit.x - aSeed.z * 0.03;
  float k = age / ((0.4 + 0.45 * v) * (0.65 + 0.5 * aSeed.y));
  // soft notes release only a few motes
  float shown = step(aSeed.w, 0.1 + 0.9 * v * v) * step(0.0, age) * step(k, 1.0);
  float angle = aSeed.x + aHit.z;
  vec2 dir = vec2(cos(angle), sin(angle));
  float speed = s * (7.0 + 24.0 * v) * (0.35 + aSeed.y);
  float travel = (1.0 - exp(-4.2 * max(age, 0.0))) / 4.2;
  vec2 vel = dir * speed * exp(-4.2 * max(age, 0.0)) + vec2(0.0, -s * 0.9 + 130.0 * age);
  vec2 centre = aOrigin.xy + vec2(uOffset, uTop) * aOrigin.z + dir * (s * (0.7 + 0.9 * v) + speed * travel)
    + vec2(0.0, -s * 0.9 * age + 65.0 * age * age);
  vec2 axis = normalize(vel + vec2(0.0001, 0.0));
  float rad = max(0.9, s * 0.1 * (0.3 + aSeed.z * aSeed.z * 1.3) * (0.65 + 0.55 * v)) * (1.0 - 0.45 * clamp(k, 0.0, 1.0));
  float stretch = 1.0 + clamp(length(vel) / 260.0, 0.0, 1.1);
  vec2 q = position.xy * 2.0 - 1.0;
  vQ = q;
  vAlpha = pow(1.0 - clamp(k, 0.0, 1.0), 1.4) * (0.45 + 0.45 * v);
  vColor = aSeed.z > 0.72 ? vec3(0.9, 0.62, 0.16) : aColor;
  gl_Position = place(centre + (axis * q.x * stretch + vec2(-axis.y, axis.x) * q.y) * rad * 1.35 * shown);
}
`,le=`
${p}
varying vec2 vQ;
varying float vAlpha;
varying vec3 vColor;
${h}
void main() {
  float a = (1.0 - smoothstep(0.5, 1.0, length(vQ))) * vAlpha;
  gl_FragColor = ink(vColor, a);
}
`,ue=`
${p}
uniform vec3 uLine; // playhead x, top, height
varying vec2 vP;
${m}
void main() {
  vP = vec2((position.x - 0.5) * 110.0, position.y);
  gl_Position = place(vec2(uLine.x + vP.x, uLine.y + position.y * uLine.z));
}
`,de=`
${p}
uniform float uLevel;
uniform vec3 uColor;
varying vec2 vP;
${h}
void main() {
  float tall = pow(max(sin(vP.y * 3.14159), 0.0), 0.8);
  float a = exp(-vP.x * vP.x / (260.0 + 360.0 * uLevel)) * tall * uLevel * 0.2;
  gl_FragColor = ink(uColor, a);
}
`,fe=160,g=24,_=32,v=26,y=240;function b(e,n){let r=new u;r.setAttribute(`position`,new l(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),r.setIndex([0,1,2,0,2,3]);let a={};for(let[o,s]of Object.entries(n))a[o]=new t(new Float32Array(e*s),s).setUsage(i),r.setAttribute(o,a[o]);return r.instanceCount=e,{geometry:r,data:a}}function x(e,t){let n=getComputedStyle(document.documentElement).getPropertyValue(e).trim(),r=/^#([0-9a-f]{6})$/i.exec(n);if(!r)return t;let i=[0,2,4].map(e=>parseInt(r[1].slice(e,e+2),16)/255),a=.3*i[0]+.59*i[1]+.11*i[2];return i.map(e=>Math.max(0,Math.min(1,a+(e-a)*1.55+.04)))}function pe({stage:t,keysRoot:i,wake:l=()=>{}}){let u=document.createElement(`canvas`);u.className=`glow`,u.setAttribute(`aria-hidden`,`true`);let p=u.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!p)return null;let m=new s({canvas:u,context:p,alpha:!0,premultipliedAlpha:!0});m.setClearColor(0,0);let h={uRes:{value:new c(1,1)},uOffset:{value:0},uTop:{value:0},uTime:{value:0},uDark:{value:0},uFront:{value:0},uLine:{value:new a},uLevel:{value:0},uColor:{value:new a}},pe=(e,t)=>new o({uniforms:h,vertexShader:e,fragmentShader:t,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}),S=b(fe,{aBox:4,aState:4,aColor:3}),C=b(g,{aBox:4,aState:4,aColor:3}),w=b(_,{aOrigin:4,aHit:4,aColor:3}),T=b(832,{aSeed:4,aOrigin:4,aHit:4,aColor:3});for(let e=0;e<832;e++){let t=e%v;T.data.aSeed.setXYZW(e,(t+Math.random()*.8)/v*Math.PI*2*5,Math.random(),Math.random(),t*11%v/v)}let E=new r,me=new n,D=(t,n,r)=>{let i=new e(t,pe(n,r));return i.frustumCulled=!1,i.renderOrder=E.children.length,i.visible=!1,E.add(i),i},O=D(b(1,{}).geometry,ue,de),k=D(C.geometry,ie,ae),A=D(S.geometry,ne,re),he=D(w.geometry,oe,se),ge=D(T.geometry,ce,le),j={rh:[.88,.45,.3],lh:[.25,.45,.65]},_e=matchMedia(`(prefers-color-scheme: dark)`);function ve(){j={rh:x(`--accent`,j.rh),lh:x(`--lh`,j.lh)};let e=x(`--gold`,[.79,.54,.18]);h.uColor.value.set(...j.rh.map((t,n)=>(t+e[n])/2)),h.uDark.value=+!!_e.matches,G&&Ce(L),R=W=!0,G&&!J&&Q(),l()}let M=[],N=0,P=new Map,F=new Map,I=[],L=NaN,R=!0,z=Array.from({length:g},()=>({pitch:-1,struck:0,released:-1})),B=0,V=0,H=0,U=0,W=!0,G=!1,K=!1,ye=NaN,be=NaN,q=!0,J=!1,Y=0,X=0,xe=0,Se=d.version;function Z(){let e=t.querySelector(`#scroller`),n=t.querySelector(`#playhead`);Y=t.clientWidth,X=t.clientHeight,h.uRes.value.set(Math.max(1,Y),Math.max(1,X)),h.uTop.value=e?.offsetTop??0,xe=e?.offsetHeight??X/2,h.uLine.value.set(n?.offsetLeft??0,n?.offsetTop??0,n?.offsetHeight??X),m.setPixelRatio(d.ratio),m.setSize(Math.max(1,Y),Math.max(1,X),!1),R=W=!0,G&&!J&&Q()}function Ce(e){L=e,R=!1,ee(M,N,e-y,e+Y+y,I);let t=Math.min(fe,I.length),{aBox:n,aState:r,aColor:i}=S.data;for(let e=0;e<t;e++){let t=M[I[e]],a=F.get(t.id);n.setXYZW(e,t.x0,t.x1,t.y,Math.max(3,t.size*.3)),r.setXYZW(e,a?.mode??0,a?.since??0,a?.end??0,t.x0*.013%1),i.setXYZ(e,...j[t.hand])}n.needsUpdate=r.needsUpdate=i.needsUpdate=!0,S.geometry.instanceCount=t,A.visible=t>0}function we(e){for(let[t,n]of e){if(!P.has(t))continue;let e=F.get(t);if(!e)F.set(t,{mode:1,since:V,end:n.progressX});else if(e.mode===1){e.end=n.progressX;continue}else e.mode=1,e.since=V,e.end=n.progressX;R=!0}for(let[t,n]of F)if(n.mode===1){if(e.has(t))continue;let r=P.get(t);n.mode=f(r.x0,r.x1,n.end)?3:2,n.end=n.mode===3?r.x1:Math.max(r.x0,Math.min(r.x1,n.end)),n.since=V,R=!0}else V-n.since>2&&(F.delete(t),R=!0)}function Q(){m.render(E,me)}function Te(e){if(!q||J)return;Se!==d.version&&(Se=d.version,Z());let t=Math.max(0,Math.min(100,e.dt));V+=t/1e3;let n=e.playheadX-e.offsetX;h.uTime.value=V,h.uOffset.value=e.offsetX,h.uFront.value=n,h.uLine.value.x=e.playheadX;let r=te(e.streak),i=Math.abs(r-U)>.004;i?U+=(r-U)*(1-Math.exp(-t/1100)):U=r,h.uLevel.value=U,we(e.held);let a=-e.offsetX;(R||!(Math.abs(a-L)<y*.6))&&(Ce(a),W=!0);let o=!1,s=!1;for(let e=0;e<g;e++){let t=z[e];t.pitch<0||(t.released>=0&&V-t.released>.6?(t.pitch=-1,C.data.aBox.setW(e,0),C.data.aBox.needsUpdate=!0,W=!0):o=s=!0)}let c=!1;for(let e of F.values())(e.mode===1||V-e.since<1.6)&&(c=!0);let l=V<H;he.visible=ge.visible=l,k.visible=s,O.visible=U>.004;let u=o||l||c||i,ee=e.offsetX!==ye||n!==be;ye=e.offsetX,be=n;let f=A.visible||k.visible||l||O.visible;(f?W||u||K||ee:G)&&(Q(),G=f),K=u,W=!1}function Ee(e){if(!q||J)return;let t=Math.max(.05,Math.min(1,e.velocity)),n=j[e.hand],r=z.findIndex(t=>t.pitch===e.pitch);r<0&&(r=z.findIndex(e=>e.pitch<0)),r<0&&(r=0);let i=z[r];i.pitch=e.pitch,i.struck=V,i.released=e.held?-1:V+.12;let a=Math.max(70,X-(h.uTop.value+xe*.5));C.data.aBox.setXYZW(r,e.keyX,e.keyWidth,a*(.3+.7*t),.25+.75*t),C.data.aState.setXYZW(r,V,i.released,e.pitch*.137%1,0),C.data.aColor.setXYZ(r,...n),C.data.aBox.needsUpdate=C.data.aState.needsUpdate=C.data.aColor.needsUpdate=!0;let o=+!e.fixed,s=Math.random()*6.28;w.data.aOrigin.setXYZW(B,e.x,e.y,o,e.size),w.data.aHit.setXYZW(B,V,t,s,0),w.data.aColor.setXYZ(B,...n);for(let r=B*v,i=r+v;r<i;r++)T.data.aOrigin.setXYZW(r,e.x,e.y,o,e.size),T.data.aHit.setXYZW(r,V,t,s,0),T.data.aColor.setXYZ(r,...n);for(let e of[w.data.aOrigin,w.data.aHit,w.data.aColor])e.needsUpdate=!0;T.data.aOrigin.needsUpdate=T.data.aHit.needsUpdate=T.data.aColor.needsUpdate=!0,B=(B+1)%_,H=V+1,W=!0}function De(e){for(let t=0;t<g;t++){let n=z[t];n.pitch!==e||n.released>=0||(n.released=Math.max(V,n.struck+.14),C.data.aState.setY(t,n.released),C.data.aState.needsUpdate=!0,W=!0)}}function Oe(){F.clear();for(let e=0;e<g;e++)z[e].pitch=-1,C.data.aBox.setW(e,0);C.data.aBox.needsUpdate=!0,R=W=!0}function $(){Oe(),H=0,U=0;for(let e=0;e<_;e++)w.data.aHit.setX(e,-10);for(let e=0;e<832;e++)T.data.aHit.setX(e,-10);w.data.aHit.needsUpdate=T.data.aHit.needsUpdate=!0}function ke(e){$(),S.geometry.dispose(),S.geometry.instanceCount=I.length=0,A.visible=!1,M=e,P.clear(),N=0;for(let e of M)P.set(e.id,e),N=Math.max(N,e.x1-e.x0);L=NaN,Z()}u.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),J=!0,G=!1,u.style.visibility=`hidden`,$()}),u.addEventListener(`webglcontextrestored`,()=>{J=!1,u.style.visibility=``,Z(),l()});let Ae=new ResizeObserver(()=>{Z(),l()});Ae.observe(t),Ae.observe(i),_e.addEventListener(`change`,ve),t.prepend(u),ve(),Z();let je=E.children.map(e=>[e,e.visible]);for(let[e]of je)e.visible=!0;S.geometry.instanceCount=1,Q(),S.geometry.instanceCount=0;for(let[e,t]of je)e.visible=t;return m.clear(),{canvas:u,get enabled(){return q&&!J},set enabled(e){q!==e&&(q=e,u.hidden=!e,$(),G=!1,e&&Z())},get busy(){if(!q||J)return!1;if(V<H||z.some(e=>e.pitch>=0))return!0;for(let e of F.values())if(e.mode===1||V-e.since<1.6)return!0;return W||K},setScore:ke,frame:Te,strike:Ee,release:De,clear:Oe,resize:Z,probe(){return{offset:h.uOffset.value,top:h.uTop.value,ratio:d.ratio,hits:V<H,keys:z.filter(e=>e.pitch>=0).map(e=>({pitch:e.pitch,held:e.released<0})),trails:Array.from({length:S.geometry.instanceCount},(e,t)=>{let n=M[I[t]];return{id:n.id,x:n.x0+h.uOffset.value,mode:F.get(n.id)?.mode??0}})}}}}export{pe as createGlow};