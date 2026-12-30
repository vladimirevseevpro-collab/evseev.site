import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,J as l,K as u,L as d,O as f,P as p,Q as m,R as h,S as g,T as _,V as v,Y as y,_ as b,at as x,b as ee,c as S,d as C,f as w,g as T,it as E,j as D,k as O,l as k,nt as A,o as j,ot as te,p as M,q as ne,rt as N,s as P,t as F,tt as re,u as ie,x as ae,z as oe}from"./three.module-C14-Kzjs.js";import{t as se}from"./quality-BzcFn9n0.js";import{r as ce}from"./xray-Yx5d62Am.js";import{d as le,f as ue,l as I,u as L}from"./grips-DcavwmvF.js";import{t as R}from"./takes-bDSxAPkO.js";var z=6.3*L,B=(ue(21)-.5)*L,V=(ue(108)+.5)*L,de=6.6,fe=12,pe=.55,H=225;function me(e){let t=ue(e)*L,n=L/2-pe,r=I*z-1.6,i=r=>{let i=e+r;return i<21||i>108||!le(i)?n:r*(ue(i)*L-t)-de-.9},[a,o]=[i(-1),i(1)],s=new l,c=1.6;s.moveTo(-n+c,0),s.lineTo(n-c,0),s.quadraticCurveTo(n,0,n,c),s.lineTo(n,r),s.lineTo(o,r),s.lineTo(o,z),s.lineTo(-a,z),s.lineTo(-a,r),s.lineTo(-n,r),s.lineTo(-n,c),s.quadraticCurveTo(-n,0,-n+c,0);let u=.9;return new b(s,{depth:20-2*u,bevelEnabled:!0,bevelSize:u,bevelThickness:u,bevelOffset:-.9,bevelSegments:3,curveSegments:4}).translate(t,0,-19.1)}function U(e){let t=ue(e)*L,n=I*z,r=[[de,-6],[de,0],[5.5,9.2],[5.1,10.8],[4.2,11.7],[2.6,fe],[0,12.1]],i=[...r,...r.slice(0,-1).reverse().map(([e,t])=>[-e,t])],a=[[0,.05],[.3,.3],[2.2,.72],[3.6,.9],[5.4,.98],[8,1],[z-n,1]],o=[];for(let[e,r]of a)for(let[a,s]of i)o.push(t+a*(r<.98?.96:1),n+e,s>0?s*r:s);let s=i.length,c=[];for(let e=0;e+1<a.length;e++)for(let t=0;t+1<s;t++){let n=e*s+t;c.push(n,n+s,n+1,n+1,n+s,n+s+1)}for(let e=1;e+1<s;e++)c.push(0,e,e+1);let l=new S;return l.setAttribute(`position`,new P(new Float32Array(o),3)),l.setIndex(c),l.computeVertexNormals(),l.toNonIndexed()}function he(e){let t=e.reduce((e,{g:t})=>e+t.getAttribute(`position`).count,0),[n,r,i]=[new Float32Array(t*3),new Float32Array(t*3),new Float32Array(t)],a=0;for(let t of e){let e=t.g.getAttribute(`position`).count;n.set(t.g.getAttribute(`position`).array,a*3),r.set(t.g.getAttribute(`normal`).array,a*3),i.fill(t.key,a,a+e),a+=e,t.g.dispose()}let o=new S;return o.setAttribute(`position`,new P(n,3)),o.setAttribute(`normal`,new P(r,3)),o.setAttribute(`key`,new P(i,1)),o}var W=88;function ge(e){let t=document.createElement(`canvas`);t.width=1024,t.height=160;let n=t.getContext(`2d`);n.font=`500 92px "Literata Variable", Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#fff`,n.letterSpacing=`10px`,n.fillText(`KLAVIHAND`,512,84);let r=new k(t);return r.colorSpace=s,r.anisotropy=e,r}function _e(e,n){let r=new ee,i=Array.from({length:W},()=>new x),a={value:new C(1,.7,.4)},o={keyStates:{value:i},keyGlow:a},s=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float key;
uniform vec4 keyStates[${W}];
varying vec3 vKey;
varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 keyState = keyStates[int(key + 0.5)];
transformed.z -= keyState.x * (1.0 - transformed.y / ${H.toFixed(1)});
vKey = vec3(transformed.xy, key);
vGlow = keyState.y;`)},c=t=>{let n=new p({color:t?723466:0xf1eadb,roughness:t?.24:.3,envMap:e,envMapIntensity:t?.9:.22});return n.onBeforeCompile=e=>{s(e),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vKey;
varying float vGlow;
uniform vec3 keyGlow;
float grain(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }
float fibre(vec2 p) {
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(grain(p), grain(p + vec2(1, 0)), f.x), mix(grain(p + vec2(0, 1)), grain(p + 1.0), f.x), f.y);
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  // ${t?`Ebony: pale pores along the key.`:`Ivory: fine fibres along the key, no two keys alike.`}
  vec2 p = vKey.xy * vec2(${t?`2.6, 0.10`:`1.5, 0.05`}) + vKey.z * 17.0;
  float f = fibre(p) * 0.6 + fibre(p * 2.3) * 0.4;
  float seen = 1.0 - smoothstep(0.6, 2.2, fwidth(vKey.x) * 1.5);
  diffuseColor.rgb *= 1.0 + (f - 0.5) * ${t?`0.7`:`0.10`} * seen;
  ${t?``:`diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0, 0.985, 0.95), grain(vKey.zz * 3.0));`}
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += keyGlow * vGlow * ${t?`0.10`:`0.16`} * smoothstep(${(z*.3).toFixed(1)}, ${z.toFixed(1)}, vKey.y);`)},n.customProgramCacheKey=()=>`clip-key`+t,n},l=Array.from({length:W},(e,t)=>21+t);for(let e of[!1,!0]){let n=new t(he(l.filter(t=>le(t)===e).map(t=>({g:(e?U:me)(t),key:t-21}))),c(e));n.castShadow=e,n.receiveShadow=!0,n.frustumCulled=!1,r.add(n)}let u=new p({color:328966,roughness:.16,envMap:e,envMapIntensity:.8}),d=new ee;r.add(d);let f=(e,n,i,a=u,o=r)=>{let s=new t(new j(e[1]-e[0],n[1]-n[0],i[1]-i[0]),a);return s.position.set((e[0]+e[1])/2,(n[0]+n[1])/2,(i[0]+i[1])/2),s.receiveShadow=!0,o.add(s),s};f([B-62,V+62],[-34,-3],[-46,-9]);let m=new p({color:197379,roughness:.9});f([B-62,V+62],[-34,400],[-62,-46],m);for(let e of[B-62,V+2])f([e,e+62-2],[-34,z+4],[-46,16]),f([e,e+62-2],[z+4,400],[-46,118],u,d);f([B-62,V+62],[z+26,400],[104,118],u,d),f([B,V],[z-1,z+5],[-20,16],new p({color:5900818,roughness:1}));let h={image:{value:null},matrix:{value:new O},strength:{value:0}},g=new p({color:328966,roughness:.14,envMap:e,envMapIntensity:.6}),_={value:ge(n)};g.onBeforeCompile=e=>{Object.assign(e.uniforms,{mirrorImage:h.image,mirrorMatrix:h.matrix,mirrorStrength:h.strength,plate:_}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 mirrorMatrix;
varying vec4 vMirror;
varying vec2 vBoard;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMirror = mirrorMatrix * modelMatrix * vec4(position, 1.0);
vBoard = position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D mirrorImage;
uniform sampler2D plate;
uniform float mirrorStrength;
varying vec4 vMirror;
varying vec2 vBoard;
float gold;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  // Gold leaf in the middle of the board.
  vec2 at = (vBoard - vec2(0.0, 22.0)) / vec2(210.0, 32.8) + 0.5;
  gold = all(greaterThan(at, vec2(0.0))) && all(lessThan(at, vec2(1.0))) ? texture2D(plate, at).a : 0.0;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.60, 0.27), gold);
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.42, gold);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  float turned = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  vec3 seen = texture2D(mirrorImage, vMirror.xy / vMirror.w).rgb;
  totalEmissiveRadiance += min(seen, vec3(4.0)) * mirrorStrength * mix(0.10, 0.75, turned * turned * turned) * (1.0 - gold);
}`)};let v=new t(new oe(V-B,105),g);return v.rotation.x=Math.PI/2,v.position.set((B+V)/2,z+4,65.5),d.add(v),f([B,V],[z+4.2,z+26],[13,118],u,d),f([B-62,V+62],[z+5,230],[-46,9],m),{group:r,states:i,glow:a,mirror:h,face:v,back:d}}var ve=(B+V)/2,G={transparent:!0,depthWrite:!1,blending:2},ye=700,be=420,K=46,xe=7,Se=new E(0,-1,0);function Ce(){let e=new ee,i=R(7),a={value:0},o={value:new C(1,.9,.75)},s={value:new C(.2,.4,1)},c={value:new C(1,.4,.2)},l={value:1e3},u=new w(.03,1,1,48,1,!0).translate(0,-.5,0),d=e=>new ne({...G,side:2,uniforms:{colour:e,time:a,power:{value:0}},vertexShader:`
varying float down; varying vec3 vN; varying vec3 vE; varying vec3 vW;
void main() {
  down = -position.y;
  vec4 e = modelViewMatrix * vec4(position, 1.0);
  vE = e.xyz; vN = normalMatrix * normal; vW = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * e;
}`,fragmentShader:`
uniform vec3 colour; uniform float power; uniform float time;
varying float down; varying vec3 vN; varying vec3 vE; varying vec3 vW;
void main() {
  float side = abs(dot(normalize(vN), normalize(vE)));
  // Slow clouds drifting through.
  vec3 p = vW * 0.0042 + vec3(time * 0.05, 0.0, -time * 0.03);
  float cloud = 0.72 + 0.28 * sin(p.x * 2.1 + sin(p.z * 3.7 + p.y)) * sin(p.y * 2.9 + sin(p.x * 1.7 - time * 0.11));
  float close = smoothstep(120.0, 700.0, -vE.z); // no wall of light before the lens
  gl_FragColor = vec4(colour * power * pow(side, 2.4) * cloud * close * exp(-down * 1.7) * smoothstep(1.0, 0.72, down), 1.0);
}`}),f=new t(u,d(o)),p=Array.from({length:xe},(e,n)=>{let r=new t(u,d(n%2?c:s)),a=n<3?0:n%2?1:-1;return{mesh:r,from:a?new E(ve+a*(1900+n%3*160),n>4?900:60,1350+n%3*80):new E(ve+(n-1)*900,1850,1450),turn:i()*6.28,speed:.17+i()*.14}});for(let t of[f,...p.map(e=>e.mesh)])t.frustumCulled=!1,t.matrixAutoUpdate=!1,e.add(t);let m=new v,h=(e,t,n,r,i)=>{let a=n.clone().sub(t),o=a.length()*i;m.setFromUnitVectors(Se,a.normalize()),e.matrix.compose(t,m,new E(r*i,o,r*i))},g=new _(new oe(1,1),new ne({...G,uniforms:{rim:s,kick:c,time:a,power:{value:1}},vertexShader:`
attribute vec4 lamp; varying vec2 at; varying vec4 vLamp;
void main() {
  at = uv * 2.0 - 1.0; vLamp = lamp;
  vec4 e = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  e.xy += position.xy * lamp.x;
  gl_Position = projectionMatrix * e;
}`,fragmentShader:`
uniform vec3 rim; uniform vec3 kick; uniform float time; uniform float power;
varying vec2 at; varying vec4 vLamp;
void main() {
  float r = length(at);
  float breath = 0.72 + 0.28 * sin(time * vLamp.w + vLamp.z * 6.28);
  gl_FragColor = vec4(mix(rim, kick, vLamp.y) * (smoothstep(1.0, 0.55, r)) * power * breath, 1.0);
}`}),K),y=new Float32Array(184);for(let e=0;e<K;e++){let t=e<K*.6,n=t?-.95+1.9*i():.95+i()*4.4,r=2300+i()*900;g.setMatrixAt(e,new O().setPosition(ve+Math.sin(n)*r,Math.cos(n)*r,t?-250+i()*1500:-420+i()*700)),y.set([t?60+i()*60:34+i()*30,+(i()<.4),i(),.4+i()*.7],e*4)}g.geometry.setAttribute(`lamp`,new r(y,4)),g.frustumCulled=!1,e.add(g);let b={value:new E},x={value:new E},D=new Float32Array(be*3).map(()=>i()),k=new n(new S().setAttribute(`position`,new P(D,3)),new ne({...G,uniforms:{time:a,middle:b,colour:o,pixels:l},vertexShader:`
uniform float time; uniform vec3 middle; uniform float pixels; varying float seen;
void main() {
  vec3 p = position * vec3(1100.0, 700.0, 520.0);
  p += vec3(time * 6.0, time * 3.0, -time * 4.0) + 26.0 * sin(time * 0.21 + position.zxy * 40.0);
  p = mod(p - middle + vec3(550.0, 350.0, 40.0), vec3(1100.0, 700.0, 520.0)) + middle - vec3(550.0, 350.0, 40.0);
  vec4 e = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * e;
  float size = (0.7 + position.x) * 0.85 * projectionMatrix[1][1] * 0.5 * pixels / -e.z;
  gl_PointSize = clamp(size, 1.0, 9.0);
  vec3 d = p - middle; d.xy /= vec2(330.0, 260.0);
  seen = exp(-dot(d.xy, d.xy)) * min(1.0, size) * smoothstep(60.0, 220.0, -e.z) * (0.5 + 0.5 * sin(time * 1.3 + position.y * 90.0));
}`,fragmentShader:`
uniform vec3 colour; varying float seen;
void main() {
  vec2 d = gl_PointCoord * 2.0 - 1.0;
  gl_FragColor = vec4(colour * seen * 0.55 * smoothstep(1.0, 0.1, length(d)), 1.0);
}`}));k.frustumCulled=!1,e.add(k);let A=new P(new Float32Array(ye*4).fill(-1e3),4).setUsage(T),j=new P(new Float32Array(ye*4),4).setUsage(T),te=new S;te.setAttribute(`position`,new P(new Float32Array(ye*3),3)),te.setAttribute(`start`,A),te.setAttribute(`trait`,j);let M=new n(te,new ne({...G,uniforms:{time:a,pixels:l,lampColour:o,kick:c},vertexShader:`
attribute vec4 start; attribute vec4 trait; // place and birth; way, and force
uniform float time; uniform float pixels; varying float seen; varying float hot;
void main() {
  float life = 1.1 + 1.3 * fract(trait.x * 7.3 + trait.w);
  float age = (time - start.w) / life;
  vec3 p = start.xyz;
  float s = age * life;
  float slow = (1.0 - exp(-s * 1.8)) / 1.8;
  p += vec3(trait.xy * 70.0, (90.0 + 170.0 * trait.z) * (0.5 + trait.w)) * slow;
  p.xy += 11.0 * vec2(sin(s * 3.1 + trait.x * 20.0), cos(s * 2.7 + trait.y * 20.0)) * min(1.0, s);
  p.y += 14.0 * s;
  vec4 e = viewMatrix * vec4(p, 1.0);
  gl_Position = age > 0.0 && age < 1.0 ? projectionMatrix * e : vec4(2.0, 2.0, 2.0, 1.0);
  float size = 2.1 * (1.0 - age * 0.6) * projectionMatrix[1][1] * 0.5 * pixels / max(-e.z, 1.0);
  gl_PointSize = clamp(size, 1.2, 26.0);
  hot = 1.0 - age;
  seen = min(1.0, size) * hot * hot * smoothstep(0.0, 0.04, age) * (0.6 + 0.4 * sin(time * 23.0 + trait.x * 60.0));
}`,fragmentShader:`
uniform vec3 lampColour; uniform vec3 kick; varying float seen; varying float hot;
void main() {
  float r = length(gl_PointCoord * 2.0 - 1.0);
  gl_FragColor = vec4(mix(kick * 1.4, lampColour * 2.2, hot) * seen * 3.4 * smoothstep(1.0, 0.0, r), 1.0);
}`}));M.frustumCulled=!1,e.add(M);let N=0,F=new r(new Float32Array(88),1).setUsage(T),re=new oe(1,1).translate(0,.5,0).rotateX(Math.PI/2);re.setAttribute(`bright`,F);let ie=new _(re,new ne({...G,uniforms:{kick:c,lampColour:o},vertexShader:`
attribute float bright; varying float vBright; varying vec2 at;
void main() {
  vBright = bright; at = vec2(uv.x * 2.0 - 1.0, uv.y);
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}`,fragmentShader:`
uniform vec3 kick; uniform vec3 lampColour; varying float vBright; varying vec2 at;
void main() {
  float core = exp(-at.x * at.x * 26.0);
  float haze = exp(-at.x * at.x * 4.5) - 0.011;
  float up = exp(-at.y * (3.4 - 1.6 * min(vBright, 1.0))) * smoothstep(1.0, 0.7, at.y);
  gl_FragColor = vec4((lampColour * core * 0.9 + kick * haze * 0.55) * up * vBright, 1.0);
}`}),88);for(let e=0;e<88;e++){let t=le(21+e)?44:58;ie.setMatrixAt(e,new O().makeScale(t,1,100).setPosition(ue(21+e)*L,z+3.4,15))}return ie.frustumCulled=!1,e.add(ie),{group:e,lampColour:o,rim:s,kick:c,middle:b,pixels:l,columnsMesh:ie,spark(e,t,n,r){let i=Math.round(3+r*r*13);for(let o=0;o<i;o++){let i=Math.random()*6.28,o=Math.sqrt(Math.random());A.setXYZW(N,e+Math.cos(i)*o*8,t+Math.sin(i)*o*5,n,a.value+Math.random()*.05),j.setXYZW(N,Math.cos(i)*o,Math.sin(i)*o*.6,Math.random(),r),N=(N+1)%ye}A.needsUpdate=j.needsUpdate=!0},columns(e){for(let t=0;t<88;t++)F.setX(t,e(t));F.needsUpdate=!0},step(e,t,n,r,i){a.value=e,x.value.copy(t),h(f,t,n,250,1.12),f.material.uniforms.power.value=.34*i*(.75+.5*r);for(let{mesh:t,from:a,turn:o,speed:s}of p){let c=e*s+o,l=new E(n.x+Math.sin(c)*900+(a.x-ve)*.25,-300+Math.cos(c*.7)*500,-500);h(t,a,l,190,1),t.material.uniforms.power.value=i*(.16+.55*r)}g.material.uniforms.power.value=1.5+2.6*r},dispose(){for(let e of[f,...p.map(e=>e.mesh),g,k,M,ie])e.geometry.dispose(),e.material.dispose()}}}var we=[{lamp:0xffdfb8,rim:4158719,kick:0xff7a35},{lamp:0xffe6d2,rim:0xff3d86,kick:4875263},{lamp:0xfff0d8,rim:1620168,kick:0xffa02e},{lamp:0xe6ecff,rim:3112447,kick:8076543},{lamp:0xffd8b0,rim:0xff4a22,kick:3101439},{lamp:0xf2e6ff,rim:0xa23cff,kick:1614040}],Te=1e3,Ee=e=>ue(e)*L,De=(e,t,n)=>Math.max(t,Math.min(n,e));function Oe(e){let t=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],n=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17],r=Array(12).fill(0);for(let t of e)for(let e of t.notes)r[e.pitch%12]+=Math.min(e.duration,2e3);let i=(e,t)=>{let n=e=>e.reduce((e,t)=>e+t,0)/12,[i,a]=[n(r),n(e)],[o,s,c]=[0,0,0];for(let n=0;n<12;n++){let l=r[(n+t)%12]-i,u=e[n]-a;o+=l*u,s+=l*l,c+=u*u}return o/Math.sqrt(s*c||1)},a=e=>Math.max(...r.map((t,n)=>i(e,n)));return a(n)>a(t)}function ke(e,t,n){let r={lh:{n:0,lo:1/0,hi:-1/0},rh:{n:0,lo:1/0,hi:-1/0}},i=0;for(let a of e)if(!(a.t<t)){if(a.t>=n)break;for(let e of a.notes){if(e.tied)continue;let t=r[e.staff>=2?`lh`:`rh`];t.n++,t.lo=Math.min(t.lo,Ee(e.pitch)),t.hi=Math.max(t.hi,Ee(e.pitch)),i+=(e.velocity??.6)**2}}let a=Math.max(.2,(n-t)/Te);return{...r,energy:i/a,span:Math.max(r.lh.hi,r.rh.hi)-Math.min(r.lh.lo,r.rh.lo)}}var Ae=.72,q=32e3;function je(e,{tall:t=!1,calm:n=!1,seed:r=1,foot:i=!1}={}){let{events:a}=e;if(!a.length)return[];let o=R(r),s=e.duration+3e3,c=[];for(let t=a[0].t;t<e.duration;t+=2e3)c.push(ke(a,t,t+2e3).energy);c.sort((e,t)=>e-t);let l=e=>De(c.filter(t=>t<e).length/Math.max(1,c.length),0,1),u=e.measures.filter(e=>e>a[0].t),d=(e,t)=>u.find(n=>n>=e&&n<=t)??a.find(n=>n.t>=e&&n.t<=t)?.t??t,f=Oe(a)?[3,4,5]:[0,1,2],p=Math.floor(o()*3),m=0,h=0,g=q/2,_=[],v=Math.min(-2e3,a[0].t-2e3),y=Math.max(a[0].t,a[a.length-1].t-6500);for(;v<s;){let r=_.at(-1),c=l(ke(a,v,v+4e3).energy),u=(n?9:7.8-3.9*c)*Te*(.85+o()*.3),b=d(v+u,v+u*1.5);r||(b=d(a[0].t+4200,a[0].t+7500));let x=b>=y||s-b<5e3;x&&(b=s);let ee=t=>e.pedals?.filter(e=>e.onT>v-60&&e.onT<t-400&&(e.depth??1)>.6).length??0,S=d(v+2e3,v+3800),C=i&&!n&&!x&&!!r&&g>q&&c>Ae&&ee(S)>1;C&&(b=S),g=C?0:g+b-v;let w=ke(a,v,b),T=w.lh.n>0&&w.rh.n>0,E=w.lh.n>w.rh.n*1.3?`lh`:w.rh.n>0?`rh`:`lh`,D=e=>e.hi-e.lo>420,O;if(!r||x)O=`crane`;else if(C)O=`pedal`;else{let e={crane:v>y-14e3?0:c>.85?.5:.1,wide:c>.6?1.3:.7,sky:.9,pov:t?.6:.8,front:1.2,profile:t?1.5:1.3,close:1.6,macro:c<.75?.9:.3,slider:T&&!n?.6:0,pedal:0};D(w[E===`lh`?`lh`:`rh`])&&(e.close=e.macro=0),t&&w.span>700&&(e.pov=e.sky=e.wide=.15);let i=[`crane`,`wide`,`sky`].includes(r.kind);for(let t of Object.keys(e))t===r.kind?e[t]=0:_.at(-2)?.kind===t&&(e[t]*=.35),i&&[`crane`,`wide`,`sky`,`pov`].includes(t)&&(e[t]*=.15);let a=Object.entries(e),s=o()*a.reduce((e,[,t])=>e+t,0);O=a.find(([,e])=>(s-=e)<0)?.[0]??`front`}let k=[`close`,`macro`,`profile`].includes(O),A=k?E:`both`;k&&T&&r?.subject===A&&!D(w[A===`lh`?`rh`:`lh`])&&(A=A===`lh`?`rh`:`lh`),!k&&!T&&(A=E),m+=b-v,r&&m>26e3&&!x&&(p=(p+1+Math.floor(o()*2))%3,m=0),h+=b-v;let j=!n&&!x&&!!r&&h>38e3&&c>.4&&(O===`close`||O===`sky`&&!t);j&&(h=0),_.push({from:v,to:b,kind:O,subject:A,side:k?A===`lh`?-1:1:o()<.5?-1:1,way:o()<.5?-1:1,xray:j,mood:f[p]}),v=b}return _}function Me(e){let t=5e3,n={lh:[],rh:[]};for(let t of e){let e={lh:[],rh:[]};for(let n of t.notes)e[n.staff>=2?`lh`:`rh`].push(Ee(n.pitch));for(let r of[`lh`,`rh`])e[r].length&&n[r].push({t:t.t,x:(Math.min(...e[r])+Math.max(...e[r]))/2})}return(e,r)=>{let i=n[e];if(!i.length)return null;let a=0,o=i.length;for(;a<o;){let e=a+o>>1;i[e].t<r-t?a=e+1:o=e}let s=0,c=0,l=0;for(let e=a;e<i.length&&i[e].t<r+t;e++){let n=Math.abs(i[e].t-r),a=(1-n/t)**2/(1+(n/750)**4);s+=i[e].x*a,l+=i[e].x**2*a,c+=a}return c<1e-9?{x:i[Math.min(a,i.length-1)].x,spread:0}:{x:s/c,spread:Math.sqrt(Math.max(0,l/c-(s/c)**2))}}}var J=Math.PI/180,Ne=e=>e*e*(3-2*e),Y=(e,t,n)=>e+(t-e)*n;function X(e,t,n,r){let i={x:881,spread:0},[a,o]=[n.lh??n.rh??i,n.rh??n.lh??i],[s,c]=[a.x,o.x],{side:l,way:u}=e,d=u>0?t:1-t,f=Math.abs(c-s)+250+1.3*Math.max(0,a.spread+o.spread-60),p=(s+c)/2;e.subject===`lh`&&(p=s),e.subject===`rh`&&(p=c),e.subject!==`both`&&(f=250+1.5*Math.max(0,(e.subject===`lh`?a:o).spread-40));let m=35,h=30,g=0,_=40,v=30,y=1,b=1.06,x=0;switch(e.kind){case`crane`:{let n=Ne(e.from<0?1-t:t);g=l*Y(46,72,n),_=Y(30,13,n),b=Y(.95,1.7,n),h=Y(30,95,n),y=.7;break}case`wide`:g=l*Y(112,96,d),_=Y(9,15,d),b=1.25,y=.8,h=70;break;case`sky`:g=Y(-14,14,d),_=79,b=Y(1.16,1.02,t),y=.5;break;case`pov`:g=Y(-10,10,d),_=Y(52,46,t),b=Y(1.12,1,t),y=.8;break;case`front`:g=180-l*Y(8,30,d),_=Y(50,44,t),b=Y(1.1,.98,t),h=34;break;case`profile`:g=l*Y(84,68,d),_=Y(13,19,d),v=24,h=38,y=1.3,b=Y(1.12,1,t);break;case`close`:g=l*Y(48,26,d),_=Y(34,42,d),v=25,y=1.2,b=Y(1.08,.92,t);break;case`macro`:g=l*Y(128,108,d),_=Y(26,32,d),v=20,f=165,m=62,h=20,y=1.5;break;case`slider`:p=Y(s,c,Ne(d)),f=300,g=Y(-24,24,d),_=36,v=28}let ee=Math.abs(Math.sin(g*J)),S=f*Math.abs(Math.cos(g*J))+230*ee,C=150+90*Math.sin(_*J);r<1&&(v*=1.35,b*=e.subject===`both`?.92:.84,e.kind===`sky`&&(x=l*Y(80,62,d)),e.kind===`pov`&&(x=l*Y(24,34,d)));let w=Math.tan(v*J/2),[T,E]=[Math.abs(Math.sin(x*J)),Math.cos(x*J)],D=b*Math.max((S*E+C*T)/(2*w*r),(S*T+C*E)/(2*w)),O=Math.cos(_*J)*D;return{eye:[p+Math.sin(g*J)*O,m-Math.cos(g*J)*O,h+Math.sin(_*J)*D],at:[p,m,h],fov:v,blur:y,roll:x}}function Pe(e,t,n){let r=Ne(t),i=n<1,a=i?42:25,o=i?40:6,s=(e,t)=>e.map((e,n)=>Y(e,t[n],r));return e.way>0?{eye:s([690,70,175],[580,130,135]),at:[0,172,72+o],fov:a,blur:.7,roll:0}:{eye:s([480,-350,215],[420,-250,170]),at:[0,175,66+o],fov:a,blur:.5,roll:0}}var Fe=-725,Z=(B+V)/2,Q=(V-B)/2+62,Ie=285,Le=-105,Re=44,ze=232,Be=640,Ve=.66;function He(e){let t=new l;return t.moveTo(-Q,e),t.lineTo(-Q,2080),t.bezierCurveTo(-Q,2480,-560,2660,-330,2660),t.bezierCurveTo(-60,2660,10,2440,60,2160),t.bezierCurveTo(140,1690,Q,1700,Q,1010),t.lineTo(Q,e),t.closePath(),t}function Ue(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=r.clone().sub(a).normalize(),c=o.clone().sub(r).normalize(),l=new N(s.y+c.y,-s.x-c.x).normalize(),u=Math.max(.5,Math.cos(s.angleTo(c)/2));return r.clone().addScaledVector(l,t/u)})}var We=e=>{let t=e.getPoints(26);return t.filter((e,n)=>e.distanceTo(t[(n+1)%t.length])>.5)},Ge=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=[e[i],e[a]];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r},Ke=e=>e*e*(3-2*e),qe=(e,t,n)=>e+(t-e)*n;function Je(e,t){let n=Math.max(0,Math.min(1,(1.15-t)/.6)),r=e*.72+Ke(e)*.28,i=qe(-.42,-1.36,r),a=qe(5e3,2350,r)*(1+.62*n),o=qe(760,620,r),s=[Z+qe(0,0,r),qe(900,20,r),qe(-60,-150,r)];return{eye:[s[0]+Math.cos(i)*a,s[1]+Math.sin(i)*a,s[2]+o],at:s,fov:30,blur:.35,roll:0}}function Ye(n,r,i){let o=new u;o.background=new C(65794);let s=new ee;s.position.x=Z,o.add(s);let c=[],f=(e,t,n=0,i=1)=>{let a=new p({color:e,roughness:t,metalness:n,envMap:r,envMapIntensity:i});return c.push(a),a},S=(e,n,r=s,i=!0)=>{c.push(e);let a=new t(e,n);return a.castShadow=i,a.receiveShadow=!0,r.add(a),a},T=f(460552,.2,0,2.2),D=f(0xb98a3e,.28,1,1.5),k=f(0xa9772f,.42,.85,1.1),A=f(8013088,.45,0,.5),te=f(4852242,.95,0,.1),M=f(0xc9ccd2,.25,1,1.6),P=f(0xb8693a,.34,1,1.4),F=f(394758,.6,0,.4),ae=We(He(ze)),se=Ue(ae,Re),ce=new l(ae);ce.holes.push(new l(se)),S(new b(ce,{depth:384,bevelEnabled:!0,bevelSize:3,bevelThickness:3,bevelOffset:-3,bevelSegments:3,steps:1}).translate(0,0,-102),T);let le=new l(se),ue=S(new y(le).translate(0,0,118),A,s,!1);ue.receiveShadow=!0;let I=new l;I.moveTo(-34,Le),I.lineTo(-34,30),I.bezierCurveTo(-34,78,-10,92,40,96),I.bezierCurveTo(150,104,150,Ie,262,Ie),I.lineTo(266,Ie),I.lineTo(266,Le),I.closePath();for(let e of[-1,1]){let t=new b(I,{depth:44,bevelEnabled:!0,bevelSize:3,bevelThickness:3,bevelSegments:3,curveSegments:20});t.applyMatrix4(new O().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),S(t.translate(e>0?Q-47:-Q+3,0,0),T)}S(new j(2*Q-90,40,Ie-118-6).translate(0,242,(Ie+118)/2-3),T),S(new j(2*Q-6,252,60).translate(0,ze/2-24,-73),T);let L=new l(Ue(se,6));for(let[e,t,n,r]of[[-540,-330,760,1900],[-270,-60,760,1960],[0,190,760,1500],[250,420,760,1260],[470,580,760,1060]]){let i=new l;i.moveTo(e+46,n),i.lineTo(t-46,n),i.quadraticCurveTo(t,n,t,n+46),i.lineTo(t,r-46),i.quadraticCurveTo(t,r,t-46,r),i.lineTo(e+46,r),i.quadraticCurveTo(e,r,e,r-46),i.lineTo(e,n+46),i.quadraticCurveTo(e,n,e+46,n),L.holes.push(i)}S(new b(L,{depth:12,bevelEnabled:!0,bevelSize:4,bevelThickness:4,bevelOffset:-4,bevelSegments:2}).translate(0,0,138),k,s,!1);for(let[e,t]of[[-300,1330],[-30,1240],[220,860],[445,560]])S(new j(26,t,34).translate(e,700+t/2,172),k);let R=new w(1,1,1,6,1).rotateX(Math.PI/2);c.push(R);let z=[],B=[],V=[],de=[],fe=new v,pe=new E(0,0,1),H=[],me=(e,t,n,r,i)=>{let a=0;for(;a<i&&Ge(se,e+n*(a+40),t+r*(a+40));)a+=12;return a};for(let e=0;e<88;e++){let t=e<20,n=qe(-560,575,e/87),r=e<8?1:t?2:3,i=t?.24:qe(-.1,.03,(e-20)/67),a=new N(i,1).normalize(),o=t?2050-e*14:1960*.957**(e-20)+130;for(let i=0;i<r;i++){let s=n+(i-(r-1)/2)*(t?5.6:3.7),c=430+i*9+e%2*14,l=t?204:186,u=me(s,c,a.x,a.y,o),d=new E(s,c,l),f=new E(s+a.x*u,c+a.y*u,l),p=t?qe(2.6,1.4,e/19):qe(.62,.42,(e-20)/67);H.push({from:d,to:f,thick:p}),fe.setFromUnitVectors(pe,f.clone().sub(d).normalize()),(t?B:z).push(new O().compose(d.clone().add(f).multiplyScalar(.5),fe,new E(p,p,u))),V.push(new O().compose(new E(s+(i-1)*3,c-34-i*19,176),new v,new E(3.3,3.3,46)))}e<68&&de.push(new O().compose(new E(n+i*150,590,t?226:208),new v,new E(t?11:9.5,74,24)))}let U=(e,t,n)=>{let r=new _(e,t,n.length);return n.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,s.add(r),c.push(r),r},he=new j(1,1,1);c.push(he),U(R,M,z),U(R,P,B),U(R,M,V),U(he,F,de),U(he,te,de.map(e=>e.clone().premultiply(new O().makeTranslation(0,0,-15)).multiply(new O().makeScale(.8,.96,.4))));let W=H.find(e=>e.thick<.6&&e.from.x>60),ge={value:0},_e={value:0},ve=W.to.distanceTo(W.from),G=new t(new oe(1,1,1,64),new ne({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{swing:ge,time:_e,colour:{value:new C(1,.9,.7)}},vertexShader:`
uniform float swing; varying vec2 at; varying float wide;
void main() {
  at = uv;
  float s = uv.y;
  wide = 0.5 + swing * sin(3.14159 * s) * (1.0 + 0.25 * sin(9.42478 * s));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * 2.0 * wide, position.y * ${ve.toFixed(1)}, 0.0, 1.0);
}`,fragmentShader:`
uniform float time; uniform float swing; uniform vec3 colour; varying vec2 at; varying float wide;
void main() {
  float x = at.x * 2.0 - 1.0;
  // A swinging string lingers at both ends of its way.
  float edge = min(1.6, 0.22 / sqrt(max(1.0 - x * x, 0.01)));
  float here = sin(time * 47.0 + at.y * 3.0) * 0.96;
  float line = exp(-pow((x - here) * wide * 2.2, 2.0));
  float still = step(swing, 0.02);
  float glint = 0.55 + 0.45 * sin(at.y * 60.0 + time * 9.0);
  gl_FragColor = vec4(colour * mix(edge * 0.55 * glint + line * 1.5, 0.0, still) * smoothstep(1.0, 0.94, abs(x)), 1.0);
}`}));G.position.copy(W.from).add(W.to).multiplyScalar(.5),G.position.z+=.8,G.rotation.z=Math.atan2(W.from.x-W.to.x,W.to.y-W.from.y),G.frustumCulled=!1,c.push(G.geometry,G.material),s.add(G);let ye=new ee;ye.position.set(-Q,0,289),ye.rotation.y=-.66,s.add(ye);let be=new l(Ue(We(He(Be)),-12));S(new b(be,{depth:16,bevelEnabled:!0,bevelSize:4,bevelThickness:4,bevelOffset:-4,bevelSegments:3}).translate(Q,0,4),T,ye),S(new j(2*Q+20,400,20).translate(Q,845,36),T,ye);let K=new E(Q-60,900,255),xe=new E(-Q+Math.cos(Ve)*1160,1e3,Ie+Math.sin(Ve)*1160),Se=S(new w(9,12,1,12),T);Se.position.copy(K).add(xe).multiplyScalar(.5),Se.quaternion.setFromUnitVectors(new E(0,1,0),xe.clone().sub(K).normalize()),Se.scale.y=xe.distanceTo(K);let Ce=new l;Ce.moveTo(-370,0),Ce.lineTo(370,0),Ce.lineTo(370,150),Ce.bezierCurveTo(370,235,210,200,150,232),Ce.bezierCurveTo(80,268,-80,268,-150,232),Ce.bezierCurveTo(-210,200,-370,235,-370,150),Ce.closePath();for(let e of[-1,1])for(let t=0;t<3;t++){let n=new l,r=e*(110+t*78);n.moveTo(r,45),n.quadraticCurveTo(r+34,95,r,160-t*8),n.quadraticCurveTo(r-34,95,r,45),Ce.holes.push(n)}let we=S(new b(Ce,{depth:10,bevelEnabled:!0,bevelSize:2,bevelThickness:2,bevelSegments:2,curveSegments:16}),T);we.position.set(0,360,287),we.rotation.x=Math.PI/2-.36;let Te=(e,t,n,r,i=Fe,o=s)=>{let c=e[0][1]>e.at(-1)[1]?[...e].reverse():e,l=S(new a(c.map(([e,t])=>new N(e,t)),40),t,o);return l.rotation.x=Math.PI/2,l.position.set(n,r,i),l},Ee=[[0,78],[30,78],[36,88],[30,100],[26,112],[34,132],[47,190],[57,300],[62,400],[56,440],[44,456],[58,470],[64,486],[58,502],[48,512],[70,530],[78,552],[78,622]],De=[[0,0],[22,2],[27,26],[22,50],[15,58],[24,66],[24,80],[0,82]];for(let[e,t]of[[-560,330],[560,330],[-330,2280]])Te(Ee,T,e,t),Te(De,D,e,t);for(let e of[-1,1]){let t=new ie([[60,Le],[118,-230],[66,-390],[92,-520],[58,-600]].map(([t,n])=>new E(t*e,330,n)));S(new re(t,40,13,10),T),S(new w(4,4,480,10).rotateX(Math.PI/2).translate(e*18,330,-350),D)}S(new j(250,130,62).translate(0,330,-628),T);for(let e of[-72,0,72]){let t=S(new m(1,20,12).scale(17,62,6),D);t.position.set(e,226,-648),t.rotation.x=.05,S(new j(13,90,7).translate(e,285,-646),D)}let Oe=new ee;Oe.position.set(0,-430,Fe),Oe.rotation.z=.5,s.add(Oe);let ke=f(5901336,.9,0,.15);ke.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ float turned = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  totalEmissiveRadiance += vec3(0.10, 0.012, 0.02) * turned * turned; }`)},ke.customProgramCacheKey=()=>`hall-velvet`,Te([[0,497],[90,494],[145,484],[172,462],[176,446],[168,430]],ke,0,0,0,Oe),Te([[172,436],[182,430],[184,418],[176,408],[150,402],[60,394],[0,394]],T,0,0,0,Oe),Te([[0,396],[34,394],[22,372],[19,330],[26,312],[40,296],[52,262],[46,222],[30,204],[44,190],[50,168],[40,146],[20,134],[0,130]],T,0,0,0,Oe);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=new ie([[30,180],[105,190],[165,120],[196,34],[228,14]].map(([e,n])=>new E(Math.cos(t)*e,Math.sin(t)*e,n)));S(new re(n,30,15,10),T,Oe),S(new m(19,16,12).translate(Math.cos(t)*226,Math.sin(t)*226,18),D,Oe)}let Ae={image:{value:i.texture},matrix:{value:new O},on:{value:1}},q=f(1314058,.52,0,.12);q.onBeforeCompile=e=>{Object.assign(e.uniforms,{mirrorImage:Ae.image,mirrorMatrix:Ae.matrix,mirrorOn:Ae.on}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 mirrorMatrix;
varying vec4 vMirror;
varying vec2 vFloor;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 stage = modelMatrix * vec4(position, 1.0);
vMirror = mirrorMatrix * stage;
vFloor = stage.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D mirrorImage; uniform float mirrorOn; varying vec4 vMirror; varying vec2 vFloor;
float chip(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }
float grainy(vec2 p) { vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(chip(p), chip(p + vec2(1, 0)), f.x), mix(chip(p + vec2(0, 1)), chip(p + 1.0), f.x), f.y); }
float seam;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float row = floor(vFloor.y / 142.0);
  float along = vFloor.x + chip(vec2(row, 3.0)) * 1900.0;
  vec2 plank = vec2(floor(along / 1900.0), row);
  seam = smoothstep(0.0, 3.0, 71.0 - abs(mod(vFloor.y, 142.0) - 71.0)) * smoothstep(0.0, 3.0, 950.0 - abs(mod(along, 1900.0) - 950.0));
  float g = grainy(vec2(vFloor.x * 0.008, vFloor.y * 0.16) + plank * 13.0) * 0.6 + grainy(vec2(vFloor.x * 0.02, vFloor.y * 0.5) + plank * 7.0) * 0.4;
  diffuseColor.rgb *= (0.7 + 0.5 * chip(plank + 5.0)) * (0.65 + 0.7 * g) * mix(0.25, 1.0, seam);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  float turned = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  vec2 at = vMirror.xy / vMirror.w;
  vec2 rough = (vec2(grainy(vFloor * 0.035), grainy(vFloor * 0.035 + 40.0)) - 0.5) * 0.006;
  vec3 seen = vec3(0.0);
  for (int i = -2; i <= 2; i++) seen += min(texture2D(mirrorImage, at + rough + vec2(0.0, float(i) * 0.004)).rgb, vec3(3.0)) * 0.2;
  totalEmissiveRadiance += seen * mirrorOn * mix(0.16, 0.7, pow(turned, 3.0)) * mix(0.4, 1.0, seam);
}`)};let je=q.onBeforeCompile;q.onBeforeCompile=(e,t)=>{je.call(q,e,t),e.fragmentShader=e.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.directSpecular *= 0.16;`)},q.customProgramCacheKey=()=>`hall-boards`;let Me=S(new oe(14e3,14e3),q,s,!1);Me.position.z=Fe;let J=new t(new oe(16e3,5200),new ne({side:2,uniforms:{rim:{value:new C},kick:{value:new C},power:{value:1}},vertexShader:`varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform vec3 rim; uniform vec3 kick; uniform float power; varying vec2 at;
void main() {
  float x = at.x / 230.0;
  x += 0.5 * sin(x * 0.61) + 0.22 * sin(x * 1.7 + at.y * 0.0006);
  float fold = 0.5 + 0.5 * sin(x * 3.1);
  float up = smoothstep(2600.0, -2300.0, at.y);
  vec2 l = (at - vec2(-1900.0, -1500.0)) / vec2(2600.0, 2100.0), r = (at - vec2(2300.0, -1500.0)) / vec2(2300.0, 1900.0), m = (at - vec2(0.0, -1200.0)) / vec2(1900.0, 1300.0);
  vec3 light = rim * exp(-dot(l, l)) * 0.8 + kick * exp(-dot(r, r)) * 0.9 + vec3(0.30, 0.22, 0.15) * exp(-dot(m, m)) + 0.012;
  gl_FragColor = vec4(vec3(0.30, 0.045, 0.06) * light * (0.06 + pow(fold, 2.2)) * up * power, 1.0);
}`}));c.push(J.geometry,J.material),J.rotation.x=Math.PI/2,J.position.set(0,4600,1825),s.add(J);let Ne=new t(new oe(9e3,9e3).translate(0,0,0),new ne({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{time:_e,rim:{value:new C},lamp:{value:new C},power:{value:1},height:{value:0}},vertexShader:`
varying vec2 at; varying float layer; varying vec3 vE;
void main() {
  layer = float(gl_InstanceID);
  vec4 w = modelMatrix * vec4(position + vec3(0.0, 0.0, 24.0 + layer * 34.0), 1.0);
  at = w.xy; vec4 e = viewMatrix * w; vE = e.xyz;
  gl_Position = projectionMatrix * e;
}`,fragmentShader:`
uniform float time; uniform vec3 rim; uniform vec3 lamp; uniform float power; varying vec2 at; varying float layer; varying vec3 vE;
float h(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }
float n(vec2 p) { vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(p), h(p + vec2(1, 0)), f.x), mix(h(p + vec2(0, 1)), h(p + 1.0), f.x), f.y); }
void main() {
  vec2 p = at * 0.0011 + vec2(time * 0.035, layer * 0.37 - time * 0.016);
  p += 0.5 * vec2(n(p * 1.7 + time * 0.03), n(p * 1.7 + 9.0));
  float c = n(p) * 0.55 + n(p * 2.3 + 4.0) * 0.3 + n(p * 5.1) * 0.15;
  c = smoothstep(0.34 + layer * 0.035, 0.95, c);
  vec2 d = (at - vec2(${Z.toFixed(0)}.0, 200.0)) / 1500.0;
  vec3 light = mix(rim * 0.9, lamp * 0.8, exp(-dot(d, d)));
  float close = smoothstep(150.0, 900.0, length(vE));
  vec2 o = (at - vec2(${Z.toFixed(0)}.0, 600.0)) / 3300.0;
  gl_FragColor = vec4(light * c * 0.085 * close * exp(-dot(o, o)) * power, 1.0);
}`})),Y=new _(Ne.geometry,Ne.material,8);for(let e=0;e<8;e++)Y.setMatrixAt(e,new O);c.push(Ne.geometry,Ne.material,Y),Y.frustumCulled=!1,Y.position.z=Fe,s.add(Y);let X=new e(0xffffff,5,0,.36,.85,0);X.castShadow=!0,X.shadow.mapSize.set(2048,2048),X.shadow.camera.near=1500,X.shadow.camera.far=5200,X.shadow.bias=-8e-4,X.shadow.normalBias=2.5,X.shadow.radius=3;let Pe=new e(0xffffff,5,0,.9,1,0),Ke=new e(0xffffff,3,0,.9,1,0),Je=new g(0xffe2c8,2759704,.12);for(let e of[X,Pe,Ke])o.add(e,e.target);o.add(Je);let Ye=new E(Z+750,-250,3e3),Xe=new E(Z+40,120,-150),$=new d,Ze=new h,Qe=new x,$e=new x;return{scene:o,set:s,lamp:{from:Ye,to:Xe},string:{at:new E().copy(G.position).add(s.position),swing:ge,long:ve,turn:G.rotation.z},light(e,t,n){_e.value=n,X.position.copy(Ye),X.target.position.copy(Xe),X.color.copy(e.lamp),X.intensity=4.2*t,Pe.position.set(Z-2300,2700,1300),Pe.target.position.set(Z,500,-100),Pe.color.copy(e.rim),Pe.intensity=2.4*t,Ke.position.set(Z+2600,1500,500),Ke.target.position.set(Z,500,-100),Ke.color.copy(e.kick),Ke.intensity=1.5*t,Je.intensity=.16*t;for(let n of[J.material,Y.material])n.uniforms.rim.value.copy(e.rim),n.uniforms.power.value=t;J.material.uniforms.kick.value.copy(e.kick),Y.material.uniforms.lamp.value.copy(e.lamp)},reflect(e,t,r){if(Ae.on.value=+!!r,!r)return;let a=e=>e.setZ(2*Fe-e.z);$.position.copy(a(e.position.clone())),$.up.set(0,1,0).applyQuaternion(e.quaternion),$.up.z*=-1,$.lookAt(a(new E(0,0,-1).applyQuaternion(e.quaternion).add(e.position))),$.updateMatrixWorld(),$.projectionMatrix.copy(e.projectionMatrix),Ae.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply($.projectionMatrix).multiply($.matrixWorldInverse),Ze.setFromNormalAndCoplanarPoint(new E(0,0,1),new E(0,0,-724)),Ze.applyMatrix4($.matrixWorldInverse),Qe.set(Ze.normal.x,Ze.normal.y,Ze.normal.z,Ze.constant);let s=$.projectionMatrix.elements;$e.set((Math.sign(Qe.x)+s[8])/s[0],(Math.sign(Qe.y)+s[9])/s[5],-1,(1+s[10])/s[14]),Qe.multiplyScalar(2/Qe.dot($e)),[s[2],s[6],s[10],s[14]]=[Qe.x,Qe.y,Qe.z+1,Qe.w],Me.visible=Y.visible=t.visible=!1,n.setRenderTarget(i),n.clear(),n.render(o,$),Me.visible=Y.visible=t.visible=!0},dispose(){for(let e of c)e.dispose()}}}var Xe=`
varying vec2 at;
void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,$=`
uniform vec2 range; // near and far
uniform vec2 focus; // distance in mm, and blur as a share of the picture height
float distanceAt(float z) { return range.x * range.y / (range.y - z * (range.y - range.x)); }
// Below zero in front of the focus.
float blurOf(float z) {
  float d = distanceAt(z);
  float free = 0.05; // the hand itself stays sharp
  float off = (d - focus.x) / d;
  off = sign(off) * max(abs(off) - free, 0.0);
  return clamp(off * focus.y, -0.016, 0.022);
}`;function Ze(e,n){let r=(e=!1)=>{let t=new te(4,4,{type:ae,format:c,minFilter:i,magFilter:i,depthBuffer:e,samples:e?n:0,generateMipmaps:!1});return e&&(t.depthTexture=new M(4,4,A)),t},a=r(!0),s=r(),l=r(),d=r(),f=r(),p=r(),m=r(),h=[a,s,l,d,f,p,m],g=new u,_=new o(-1,1,1,-1,0,1),v=new t(new oe(2,2));v.frustumCulled=!1,g.add(v);let y=(e,t)=>new ne({uniforms:e,vertexShader:Xe,fragmentShader:`varying vec2 at;
`+t,depthTest:!1,depthWrite:!1,blending:0}),b={value:new N(1,10)},x={value:new N(500,.03)},ee={value:1},S=y({image:{value:a.texture},depth:{value:a.depthTexture},range:b,focus:x,step_:{value:new N}},`uniform sampler2D image; uniform sampler2D depth; uniform vec2 step_;
${$}
void main() {
  vec3 sum = vec3(0.0); float all = 0.0; float most = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 p = at + step_ * (vec2(i & 1, i >> 1) - 0.5);
    vec3 c = max(texture2D(image, p).rgb, 0.0);
    // One bright point must not sparkle.
    float w = 1.0 / (1.0 + max(c.r, max(c.g, c.b)) * 0.25);
    sum += c * w; all += w;
    float b = blurOf(texture2D(depth, p).r);
    most = abs(b) > abs(most) ? b : most;
  }
  gl_FragColor = vec4(sum / all, most);
}`),C=y({image:{value:s.texture},shape:ee},`uniform sampler2D image; uniform float shape;
void main() {
  vec4 mine = texture2D(image, at);
  vec3 sum = mine.rgb; float all = 1.0; float near = 0.0;
  // Turned at each point, so that the samples leave grain and no pattern.
  float turn = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  const int N = 40;
  for (int i = 1; i <= N; i++) {
    float r = sqrt(float(i) / float(N)) * 0.022;
    float a = float(i) * 2.39996 + turn;
    vec4 s = texture2D(image, at + vec2(cos(a) / shape, sin(a)) * r);
    float reach = abs(s.a);
    if (s.a > 0.0) reach = min(reach, abs(mine.a) * 1.6);
    float w = smoothstep(r - 0.0022, r + 0.0008, reach);
    sum += s.rgb * w; all += w;
    if (s.a < 0.0) near += w;
  }
  gl_FragColor = vec4(sum / all, min(1.0, near / float(N) * 2.6));
}`),w=y({image:{value:l.texture}},`uniform sampler2D image;
void main() {
  vec3 c = texture2D(image, at).rgb;
  float top = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(min(c * smoothstep(0.75, 2.2, top), vec3(9.0)), 1.0);
}`),T=y({image:{value:null},way:{value:new N}},`uniform sampler2D image; uniform vec2 way;
void main() {
  vec3 sum = texture2D(image, at).rgb * 0.1964;
  sum += (texture2D(image, at + way * 1.4117).rgb + texture2D(image, at - way * 1.4117).rgb) * 0.2969;
  sum += (texture2D(image, at + way * 3.2941).rgb + texture2D(image, at - way * 3.2941).rgb) * 0.0945;
  sum += (texture2D(image, at + way * 5.1765).rgb + texture2D(image, at - way * 5.1765).rgb) * 0.0104;
  gl_FragColor = vec4(sum, 1.0);
}`),E=y({image:{value:a.texture},depth:{value:a.depthTexture},soft:{value:l.texture},glow:{value:d.texture},wide:{value:p.texture},range:b,focus:x,shape:ee,time:{value:0},light:{value:1},scan:{value:-1}},`uniform sampler2D image; uniform sampler2D depth; uniform sampler2D soft; uniform sampler2D glow; uniform sampler2D wide;
uniform float shape; uniform float time; uniform float light; uniform float scan;
${$}
float chance(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + time * 3.7) * 43758.5453); }
void main() {
  // Wide enough to melt the grain of the disc: with less it shows as a weave.
  vec4 s = texture2D(soft, at) * 0.16;
  vec2 one = 1.5 / vec2(textureSize(soft, 0));
  for (int i = 0; i < 4; i++) {
    vec2 way = vec2(i & 1, i >> 1) * 2.0 - 1.0;
    s += texture2D(soft, at + one * way) * 0.125;
    s += texture2D(soft, at + one * 2.1 * (i < 2 ? vec2(way.x, 0.0) : vec2(0.0, way.x))) * 0.085;
  }
  float blur = abs(blurOf(texture2D(depth, at).r));
  vec3 c = mix(max(texture2D(image, at).rgb, 0.0), s.rgb, max(smoothstep(0.0008, 0.0035, blur), s.a));
  c += texture2D(glow, at).rgb * 0.30 + texture2D(wide, at).rgb * 0.42;
  // The line where the X-ray begins: the ray itself, with a glow of its own.
  float ray = abs(at.x - scan) * min(shape, 1.0);
  c += vec3(0.30, 0.85, 1.0) * (0.9 * exp(-ray * 700.0) + 0.10 * exp(-ray * 45.0)) * step(0.0, scan);
  c *= light;
  // The curve of film: rich shadows, highlights that never burn out (ACES, after Narkowicz).
  c = c * 0.82;
  c = clamp(c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  vec2 off = (at - 0.5) * vec2(min(shape, 1.8), min(1.0 / shape, 1.8)) ;
  c *= 1.0 - 0.42 * smoothstep(0.35, 1.05, length(off) * 1.25);
  c = mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c += (chance(gl_FragCoord.xy) - 0.5) * 0.028;
  gl_FragColor = vec4(c, 1.0);
}`);function D(t,n){v.material=t,e.setRenderTarget(n),e.render(g,_)}function O(e,t){let n=T.uniforms.way.value;T.uniforms.image.value=e.texture,n.set(1/e.width,0),D(T,t),T.uniforms.image.value=t.texture,n.set(0,1/e.height),D(T,e)}return{full:a,resize(e,t){let n=(n,r)=>n.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r)));n(a,1),n(s,2),n(l,2),n(d,4),n(f,4),n(p,12),n(m,12),S.uniforms.step_.value.set(1/e,1/t),ee.value=e/t},develop(t,n,r,i,a,o){b.value.set(t.near,t.far),x.value.set(n,r),E.uniforms.time.value=i%61,E.uniforms.light.value=a,E.uniforms.scan.value=o,D(S,s),D(C,l),D(w,d),O(d,f),v.material=T,T.uniforms.image.value=d.texture,T.uniforms.way.value.set(.6/d.width,0),e.setRenderTarget(p),e.render(g,_),O(p,m),O(p,m),D(E,null)},dispose(){for(let e of h)e.depthTexture?.dispose(),e.dispose();for(let e of[S,C,w,T,E])e.dispose();v.geometry.dispose()}}}var Qe=new E(-210,-330,900),$e=.24,et=6,tt=2.2,nt=1700;function rt(e){let n=new u;n.background=new C(131587);let r=(e,r,i,a,o,s)=>{let c=new t(new j(e,r,.1),new D({color:i}));c.position.set(a,o,s),c.lookAt(0,0,0),n.add(c)};r(3,1.2,new C(5,4.4,3.6),-3,-4,7),r(9,.25,new C(1.2,1.8,3.4),0,7,3.5),r(.4,5,new C(2.6,1.4,.8),8,-1,3),r(.4,5,new C(.7,1,2.2),-8,1,3),r(6,.2,new C(1.6,1.5,1.4),1,-8,2.4);let i=new F(e),a=i.fromScene(n,.03,.1,100);return i.dispose(),n.traverse(e=>{e instanceof t&&(e.geometry.dispose(),e.material.dispose())}),a}function it(n){let{renderer:r,canvas:i,world:a,foot:o}=n,s=new se(Math.min(globalThis.devicePixelRatio||1,2)),c=new u;c.background=new C(65794);let l=rt(r),p=_e(l.texture,r.capabilities.getMaxAnisotropy()),m=Ce(),_=new ee;c.add(_,p.group,m.group);let v=new t(new oe(9e3,9e3),new ne({uniforms:{rim:m.rim,kick:m.kick,power:{value:1}},vertexShader:`varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform vec3 rim; uniform vec3 kick; uniform float power; varying vec2 at;
void main() {
  vec2 a = (at - vec2(-900.0, 500.0)) / 1100.0, b = (at - vec2(1000.0, -500.0)) / 900.0;
  float board = 0.86 + 0.14 * smoothstep(0.0, 0.03, abs(fract(at.x / 180.0) - 0.5));
  gl_FragColor = vec4((rim * exp(-dot(a, a)) * 0.045 + kick * exp(-dot(b, b)) * 0.03) * power * board, 1.0);
}`}));v.position.set(893,0,-690),_.add(v);let y=new e(0xffffff,6,0,$e,.75,0);y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.camera.near=500,y.shadow.camera.far=1500,y.shadow.bias=-4e-4,y.shadow.normalBias=.5,y.shadow.radius=3;let b=new e(0xffffff,5,0,.6,1,0),S=new e(0xffffff,2.2,0,.6,1,0),w=new g(0xffe2c8,5913136,.4);for(let e of[y,b,S])c.add(e,e.target);c.add(w);let T=new d(30,1,30,6e3);T.up.set(0,0,1);let D=new d,k=new te(4,4,{type:ae,samples:2});p.mirror.image.value=k.texture;let A=Ze(r,4),j=Ye(r,l.texture,k),M=null,N=[],P=null,F=null,re=!1,ie=!1,ue=1,I=0,L=0,R=1,B=1,V=-1,de=0,fe=null,pe={lh:null,rh:null},H=new E(881,60,20),me=new E,U={lamp:new C(1,1,1),rim:new C(0,0,1),kick:new C(1,0,0)},he=new C,W=new Float32Array(88),ge=new Map;function ve(){N=M?je(M,{tall:re,calm:ie,seed:ue,foot:!!o}):[],F=null}function G(e){let t=N.find(t=>e<t.to)??N.at(-1)??null;return t&&fe?{...t,...fe}:t}function ye({poses:e,loud:t},n){let r=new Float32Array(W.length);for(let n of[`lh`,`rh`]){let i=e[n];for(let e=0;e<5;e++){let a=i?.pressed[e]?i.pitches[e]:null,o=a===null?-1:a-21;if(!i||a===null||o<0||o>=W.length){ge.delete(n+e);continue}if(r[o]=et,ge.get(n+e)===a)continue;ge.set(n+e,a);let s=f.clamp((t-.25)/.65,.05,1);W[o]=Math.max(W[o],.35+.75*s);let c=i.fingers[e].joints[3];ie||m.spark(c[0]*(n===`lh`?-1:1),c[1]+5,le(a)?14:3,s)}}for(let e=0;e<W.length;e++){let t=p.states[e],i=r[e]*1.28;t.x+=(i-t.x)*(1-Math.exp(-n/(i>t.x?.01:.035)));let a=r[e]?.34:0;W[e]=a+(W[e]-a)*Math.exp(-n/(r[e]?.45:.22)),t.y=W[e]}m.columns(e=>W[e]*.8)}function be(e,t,n,r){let i=we[t.mood],a=1-Math.exp(-n/.9);U.lamp.lerp(new C(i.lamp),a),U.rim.lerp(new C(i.rim),a),U.kick.lerp(new C(i.kick),a),de+=(e.loud-de)*(1-Math.exp(-n/(e.loud>de?.09:.6)));let o=f.clamp((de-.3)/.6,0,1);m.lampColour.value.copy(U.lamp),m.rim.value.copy(U.rim),m.kick.value.copy(U.kick),p.glow.value.copy(U.kick).lerp(U.lamp,.45);let s=new E,c=0;for(let n of[`lh`,`rh`]){let r=e.poses[n];!r||t.subject!==`both`&&t.subject!==n&&e.poses[t.subject]||(s.add(new E(r.palm[0]*(n===`lh`?-1:1),55,20)),c++)}c?s.divideScalar(c):s.copy(H);let l=5.5;for(let e of[`x`,`y`,`z`]){let t=H[e]-s[e],r=(me[e]+l*t)*n,i=Math.exp(-5.5*n);me[e]=(me[e]-l*r)*i,H[e]=s[e]+(t+r)*i}let u=pe.lh!==null&&pe.rh!==null?Math.abs(pe.rh.x-pe.lh.x):0;y.position.copy(H).add(Qe),y.target.position.copy(H),y.angle=f.clamp(Math.atan((u/2+190)/Qe.length()),$e,.5),y.color.copy(U.lamp),y.intensity=(2.9+1*o)*r,b.position.set(H.x+380,860,265),b.target.position.copy(H),b.color.copy(U.rim),b.intensity=(2+3.6*o)*r,S.position.set(H.x-900,-160,210),S.target.position.copy(H),S.color.copy(U.kick),S.intensity=(.35+.6*o)*r,w.intensity=.42*r,m.middle.value.copy(H),m.step(I,y.position,H,o*r,{crane:1,wide:1,sky:.25,pov:.6,front:.5,profile:.8,close:.45,macro:.4,slider:.6,pedal:0}[t.kind]*r),v.material.uniforms.power.value=r}let K={lh:0,rh:0};function xe(e,t,n){for(let r of[`lh`,`rh`]){let i=e[r]?.arm.elbow[2]??0,a=f.smoothstep(i,60,125);K[r]+=(a-K[r])*(n?1:1-Math.exp(-t/.3)),ce[r].value.set(-150-45*K[r],-285-40*K[r])}}let Se=50*f.DEG2RAD,Te=0,Ee=new E,De=new E;function Oe(e,t,n,r){let i=new E(...e.at);Ee.set(...e.eye).sub(i);let a=Ee.length(),o=Math.asin(Ee.z/a),s=Math.atan2(Ee.y,Ee.x),c=0;for(let n of[`lh`,`rh`]){let r=t[n];if(!r)continue;let a=n===`lh`?-1:1,{elbow:o,slope:s,yaw:l}=r.arm;De.set(-Math.sin(l)*Math.cos(s)*a,-Math.cos(l)*Math.cos(s),-Math.sin(s)),Ee.set(...e.eye).sub(i.set(o[0]*a,o[1],o[2]).addScaledVector(De,-130)),Ee.y>0||(c=Math.max(c,(Se-Ee.angleTo(De))*K[n]))}if(Te+=(Math.max(0,c)-Te)*(r?1:1-Math.exp(-n/.5)),Te<.002)return e;let l=Math.min(1.45,o+Te),[u,d,f]=e.at,p=Math.cos(l)*a;return{...e,eye:[u+Math.cos(s)*p,d+Math.sin(s)*p,f+Math.sin(l)*a]}}function ke(e){let{eye:t,at:n,fov:r}=e;if(T.position.set(...t),!ie){let e=Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])*.0035;T.position.x+=e*(Math.sin(I*.9)+.5*Math.sin(I*2.3+1)),T.position.z+=e*(Math.sin(I*1.1+2)+.4*Math.sin(I*2.9))}T.fov=r,T.aspect=R/B,T.lookAt(...n),T.rotateZ(e.roll*f.DEG2RAD);let i=T.position.distanceTo(new E(...n));return T.near=Math.max(20,i*.12),T.far=i+6e3,T.updateProjectionMatrix(),T.updateMatrixWorld(),i}function Ae(e,t,n,r){let i=t=>{let n=e[t];if(!n)return null;let[r,i,a]=n.fingers[1].joints[1];return T.position.distanceTo(new E(t===`lh`?-r:r,i,a))};if(t.subject!==`both`)return i(t.subject)??r;let[a,o]=[i(`lh`),i(`rh`)];if(a===null||o===null)return a??o??r;if(Math.abs(a-o)<r*.12)return(a+o)/2;let s=t.way>0?f.smoothstep(n,.4,.6):1-f.smoothstep(n,.4,.6);return f.lerp(Math.min(a,o),Math.max(a,o),s)}let q=new h,J=new x,Ne=new x;function Y(){let e=z+4;if(p.mirror.strength.value=0,p.back.visible=m.columnsMesh.visible=T.position.y<e,s.ratio<1.5&&globalThis.devicePixelRatio>1||!p.back.visible)return;let t=t=>t.setY(2*e-t.y);D.position.copy(t(T.position.clone()));let n=new E(0,0,-1).applyQuaternion(T.quaternion).add(T.position);D.up.set(0,1,0).applyQuaternion(T.quaternion),D.up.y*=-1,D.lookAt(t(n)),D.near=T.near,D.far=T.far,D.updateMatrixWorld(),D.projectionMatrix.copy(T.projectionMatrix),p.mirror.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(D.projectionMatrix).multiply(D.matrixWorldInverse),q.setFromNormalAndCoplanarPoint(new E(0,-1,0),new E(0,e-.5,0)),q.applyMatrix4(D.matrixWorldInverse),J.set(q.normal.x,q.normal.y,q.normal.z,q.constant);let i=D.projectionMatrix.elements;Ne.set((Math.sign(J.x)+i[8])/i[0],(Math.sign(J.y)+i[9])/i[5],-1,(1+i[10])/i[14]),J.multiplyScalar(2/J.dot(Ne)),[i[2],i[6],i[10],i[14]]=[J.x,J.y,J.z+1,J.w],p.face.visible=!1,m.group.visible=!1,r.setRenderTarget(k),r.clear(),r.render(c,D),p.face.visible=!0,m.group.visible=!0,p.mirror.strength.value=1}let Z=!1;function Q(e){if(!Z&&(e.lh||e.rh)&&(Z=!0,r.shadowMap.needsUpdate=!0,r.setRenderTarget(A.full),n.xray(1,0),r.render(c,T),n.inside(e,1,0,T),n.xray(0,null),o)){let e=T.clone();ke(Pe({...G(0),kind:`pedal`,subject:`both`,way:1},.5,R/B)),o.ready(T,U,1,0),r.render(o.scene,T),T.copy(e)}}function Ie(e,t,n,i){let a=Pe(e,t,R/B);ke(a);let s=f.clamp((de-.3)/.6,0,1),c=o.ready(T,U,n,s);r.setRenderTarget(A.full),r.clear(),r.render(o.scene,T),A.develop(T,c,.055*a.blur,I,i,-1)}function Le(e,t,n,i){let{lamp:a,rim:o,kick:l}=U;j.scene.add(p.group,m.group),p.back.visible=!0,m.columnsMesh.visible=!1,p.mirror.strength.value=0,m.lampColour.value.copy(a),m.rim.value.copy(o),m.kick.value.copy(l),m.middle.value.copy(i??j.lamp.to),m.step(I,j.lamp.from,j.lamp.to,.12*t,.55*t),j.light(U,t,I),ke(e);let u=e.focus??T.position.distanceTo(new E(...e.at));r.shadowMap.needsUpdate=!0;let d=T.position.z<Fe+3e3;j.reflect(T,m.group,d&&!(s.ratio<1.5&&globalThis.devicePixelRatio>1)),r.setRenderTarget(A.full),r.clear(),r.render(j.scene,T),c.add(p.group,m.group),m.columnsMesh.visible=!0,A.develop(T,u,.055*e.blur,I,n,-1)}function Re(e,t){if(e===R&&t===B&&V===s.version)return;let n=re;[R,B,V]=[Math.max(1,e),Math.max(1,t),s.version],re=B>R;let i=Math.min(s.ratio,Math.sqrt(26e5/(R*B)));r.setPixelRatio(i),r.setSize(R,B,!1);let[a,o]=[Math.round(R*i),Math.round(B*i)];A.resize(a,o),k.setSize(Math.round(a*.5),Math.round(o*.5)),m.pixels.value=o,re!==n&&ve()}return{resize:Re,enter(e){e.prepend(i),c.add(a),a.matrix.copy(new O),a.traverse(e=>{e instanceof t&&(e.castShadow=e.receiveShadow=!0)}),r.setClearColor(0,1),r.toneMapping=0,r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!1,r.shadowMap.type=1,K.lh=K.rh=0,R=0,L=0,F=null},leave(){for(let e of[`lh`,`rh`])ce[e].value.set(-1e6,-2e6);r.shadowMap.enabled=!1,r.shadowMap.autoUpdate=!0,r.setRenderTarget(null),r.setClearColor(0,0),n.xray(0,null)},begin(e,t){M=e,{calm:ie,seed:ue}=t,P=Me(e.events),L=0,W.fill(0),ve()},follow(e){e!==M&&(M=e,P=Me(e.events),ve())},get shots(){return N},get shot(){return F},get foot(){return!!o},force(e){fe=e,F=null},opening(e,t,r=null){let i=Math.min(e.dt,.1);I+=i,V!==s.version&&Re(R,B);let a=we[r??G(0)?.mood??0],c=t>0?1-Math.exp(-i*2.4):1;for(let e of[`lamp`,`rim`,`kick`])U[e].lerp(he.set(a[e]),c);Z||(n.pose(e.poses),o?.play(M?.pedals??[],e.t,i),ke(X(G(0),0,pe,R/B)),Q(e.poses));let l=f.smoothstep(t,0,.3);Le(Je(t,R/B),l,l*(1-f.smoothstep(t,.9,1)),null)},hall:j,drawHall(e,t,n,r,i=null){I+=t,Le(e,n,r,i)},tint:U,draw(e){if(!M||!P)return;let t=Math.min(e.dt,.1);I+=t,e.playing&&s.tick(e.dt*1e3),V!==s.version&&Re(R,B);let i=G(e.t);if(!i)return;let a=!F||i.from!==F.from;for(let n of[`lh`,`rh`]){let r=e.poses[n]?P(n,e.t+250):null,i=pe[n],o=!r||!i||a||Math.abs(r.x-i.x)>500?1:1-Math.exp(-t/.35);pe[n]=r&&{x:f.lerp(i?.x??r.x,r.x,o),spread:f.lerp(i?.spread??r.spread,r.spread,o*.4+(o===1?.6:0))}}if(a){let e=we[i.mood];F&&F.mood===i.mood||(U.lamp.set(e.lamp),U.rim.set(e.rim),U.kick.set(e.kick));let t=[pe.lh,pe.rh].flatMap(e=>e?[e.x]:[]);!F&&t.length&&H.set(t.reduce((e,t)=>e+t)/t.length,55,20)}F=i,L=Math.min(1,L+t/tt);let l=N.at(-1).to-e.t,u=f.smoothstep(l,0,nt),d=f.smoothstep(L,0,1);ye(e,t),be(e,i,t,d);let p=fe?.u??f.clamp((e.t-i.from)/(i.to-i.from),0,1),m=Math.min(1,d*1.4)*u;if(o?.play(M.pedals??[],e.t,t),i.kind===`pedal`&&o)return Ie(i,p,d,m);xe(e.poses,t,a);let h=Oe(X(i,p,pe,R/B),e.poses,t,a),g=ke(h),_=Ae(e.poses,i,p,g);n.pose(e.poses);let v=i.xray?f.smoothstep(p,.12,.4)-f.smoothstep(p,.72,.95):0,y=A.full.width*(1-v)-1;Q(e.poses),n.xray(+(v>0),v>0?y:null),r.shadowMap.needsUpdate=!0,Y(),r.setRenderTarget(A.full),r.clear(),r.render(c,T),v>0&&n.inside(e.poses,1,y,T);let b=v>0&&v<1?1-v:-1;A.develop(T,_,v>0?0:.055*h.blur,I,m,b)},dispose(){p.group.traverse(e=>{e instanceof t&&e.geometry.dispose()}),o?.dispose(),j.dispose(),m.dispose(),A.dispose(),l.dispose(),k.dispose()}}}export{it as createFilm};