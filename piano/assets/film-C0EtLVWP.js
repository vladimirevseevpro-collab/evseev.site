import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,J as l,K as u,L as d,O as f,P as p,Q as m,R as h,S as g,T as _,V as v,Y as y,_ as b,at as x,b as S,c as C,d as w,f as T,g as E,it as D,j as O,k,l as ee,nt as A,o as j,ot as te,p as M,q as N,rt as P,s as F,t as I,tt as L,u as ne,x as re,z as ie}from"./three.module-C14-Kzjs.js";import{t as ae}from"./quality-BzcFn9n0.js";import{a as oe,o as se,r as ce}from"./xray-pV450I2y.js";import{d as le,f as ue,l as R,u as z}from"./grips-DcavwmvF.js";import{t as B}from"./takes-CNbdqWfm.js";var V=6.3*z,H=(ue(21)-.5)*z,U=(ue(108)+.5)*z,de=6.6,fe=12,pe=.55,me=225;function he(e){let t=ue(e)*z,n=z/2-pe,r=R*V-1.6,i=r=>{let i=e+r;return i<21||i>108||!le(i)?n:r*(ue(i)*z-t)-de-.9},[a,o]=[i(-1),i(1)],s=new l,c=1.6;s.moveTo(-n+c,0),s.lineTo(n-c,0),s.quadraticCurveTo(n,0,n,c),s.lineTo(n,r),s.lineTo(o,r),s.lineTo(o,V),s.lineTo(-a,V),s.lineTo(-a,r),s.lineTo(-n,r),s.lineTo(-n,c),s.quadraticCurveTo(-n,0,-n+c,0);let u=.9;return new b(s,{depth:20-2*u,bevelEnabled:!0,bevelSize:u,bevelThickness:u,bevelOffset:-.9,bevelSegments:3,curveSegments:4}).translate(t,0,-19.1)}function W(e){let t=ue(e)*z,n=R*V,r=[[de,-6],[de,0],[5.5,9.2],[5.1,10.8],[4.2,11.7],[2.6,fe],[0,12.1]],i=[...r,...r.slice(0,-1).reverse().map(([e,t])=>[-e,t])],a=[[0,.05],[.3,.3],[2.2,.72],[3.6,.9],[5.4,.98],[8,1],[V-n,1]],o=[];for(let[e,r]of a)for(let[a,s]of i)o.push(t+a*(r<.98?.96:1),n+e,s>0?s*r:s);let s=i.length,c=[];for(let e=0;e+1<a.length;e++)for(let t=0;t+1<s;t++){let n=e*s+t;c.push(n,n+s,n+1,n+1,n+s,n+s+1)}for(let e=1;e+1<s;e++)c.push(0,e,e+1);let l=new C;return l.setAttribute(`position`,new F(new Float32Array(o),3)),l.setIndex(c),l.computeVertexNormals(),l.toNonIndexed()}function ge(e){let t=e.reduce((e,{g:t})=>e+t.getAttribute(`position`).count,0),[n,r,i]=[new Float32Array(t*3),new Float32Array(t*3),new Float32Array(t)],a=0;for(let t of e){let e=t.g.getAttribute(`position`).count;n.set(t.g.getAttribute(`position`).array,a*3),r.set(t.g.getAttribute(`normal`).array,a*3),i.fill(t.key,a,a+e),a+=e,t.g.dispose()}let o=new C;return o.setAttribute(`position`,new F(n,3)),o.setAttribute(`normal`,new F(r,3)),o.setAttribute(`key`,new F(i,1)),o}var G=88;function _e(e){let t=document.createElement(`canvas`);t.width=1024,t.height=160;let n=t.getContext(`2d`);n.font=`500 92px "Literata Variable", Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#fff`,n.letterSpacing=`10px`,n.fillText(`KLAVIHAND`,512,84);let r=new ee(t);return r.colorSpace=s,r.anisotropy=e,r}function ve(e,n){let r=new S,i=Array.from({length:G},()=>new x),a={value:new w(1,.7,.4)},o={keyStates:{value:i},keyGlow:a},s=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float key;
uniform vec4 keyStates[${G}];
varying vec3 vKey;
varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 keyState = keyStates[int(key + 0.5)];
transformed.z -= keyState.x * (1.0 - transformed.y / ${me.toFixed(1)});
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
totalEmissiveRadiance += keyGlow * vGlow * ${t?`0.10`:`0.16`} * smoothstep(${(V*.3).toFixed(1)}, ${V.toFixed(1)}, vKey.y);`)},n.customProgramCacheKey=()=>`clip-key`+t,n},l=Array.from({length:G},(e,t)=>21+t);for(let e of[!1,!0]){let n=new t(ge(l.filter(t=>le(t)===e).map(t=>({g:(e?W:he)(t),key:t-21}))),c(e));n.castShadow=e,n.receiveShadow=!0,n.frustumCulled=!1,r.add(n)}let u=new p({color:328966,roughness:.16,envMap:e,envMapIntensity:.8}),d=new S;r.add(d);let f=(e,n,i,a=u,o=r)=>{let s=new t(new j(e[1]-e[0],n[1]-n[0],i[1]-i[0]),a);return s.position.set((e[0]+e[1])/2,(n[0]+n[1])/2,(i[0]+i[1])/2),s.receiveShadow=!0,o.add(s),s};f([H-62,U+62],[-34,-3],[-46,-9]);let m=new p({color:197379,roughness:.9});f([H-62,U+62],[-34,400],[-62,-46],m);for(let e of[H-62,U+2])f([e,e+62-2],[-34,V+4],[-46,16]),f([e,e+62-2],[V+4,400],[-46,118],u,d);f([H-62,U+62],[V+26,400],[104,118],u,d),f([H,U],[V-1,V+5],[-20,16],new p({color:5900818,roughness:1}));let h={image:{value:null},matrix:{value:new k},strength:{value:0}},g=new p({color:328966,roughness:.14,envMap:e,envMapIntensity:.6}),_={value:_e(n)};g.onBeforeCompile=e=>{Object.assign(e.uniforms,{mirrorImage:h.image,mirrorMatrix:h.matrix,mirrorStrength:h.strength,plate:_}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
}`)};let v=new t(new ie(U-H,105),g);return v.rotation.x=Math.PI/2,v.position.set((H+U)/2,V+4,65.5),d.add(v),f([H,U],[V+4.2,V+26],[13,118],u,d),f([H-62,U+62],[V+5,230],[-46,9],m),{group:r,states:i,glow:a,mirror:h,face:v,back:d}}var K=(H+U)/2,ye={transparent:!0,depthWrite:!1,blending:2},be=700,xe=420,Se=46,Ce=7,we=new D(0,-1,0);function Te(){let e=new S,i=B(7),a={value:0},o={value:new w(1,.9,.75)},s={value:new w(.2,.4,1)},c={value:new w(1,.4,.2)},l={value:1e3},u=new T(.03,1,1,48,1,!0).translate(0,-.5,0),d=e=>new N({...ye,side:2,uniforms:{colour:e,time:a,power:{value:0}},vertexShader:`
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
}`}),f=new t(u,d(o)),p=Array.from({length:Ce},(e,n)=>{let r=new t(u,d(n%2?c:s)),a=n<3?0:n%2?1:-1;return{mesh:r,from:a?new D(K+a*(1900+n%3*160),n>4?900:60,1350+n%3*80):new D(K+(n-1)*900,1850,1450),turn:i()*6.28,speed:.17+i()*.14}});for(let t of[f,...p.map(e=>e.mesh)])t.frustumCulled=!1,t.matrixAutoUpdate=!1,e.add(t);let m=new v,h=(e,t,n,r,i)=>{let a=n.clone().sub(t),o=a.length()*i;m.setFromUnitVectors(we,a.normalize()),e.matrix.compose(t,m,new D(r*i,o,r*i))},g=new _(new ie(1,1),new N({...ye,uniforms:{rim:s,kick:c,time:a,power:{value:1},run:{value:new P}},vertexShader:`
attribute vec4 lamp; varying vec2 at; varying vec4 vLamp; varying float vTurn;
void main() {
  at = uv * 2.0 - 1.0; vLamp = lamp;
  vTurn = instanceMatrix[3].x * 0.0011;
  vec4 e = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  e.xy += position.xy * lamp.x;
  gl_Position = projectionMatrix * e;
}`,fragmentShader:`
uniform vec3 rim; uniform vec3 kick; uniform float time; uniform float power;
uniform vec2 run; // turns of the light that goes round, and how much of it there is
varying vec2 at; varying vec4 vLamp; varying float vTurn;
void main() {
  float r = length(at);
  float breath = 0.72 + 0.28 * sin(time * vLamp.w + vLamp.z * 6.28);
  float wave = 0.5 + 0.5 * cos(vTurn - run.x * 6.2832);
  breath *= mix(1.0, 0.35 + 1.5 * wave * wave * wave, run.y);
  gl_FragColor = vec4(mix(rim, kick, vLamp.y) * (smoothstep(1.0, 0.55, r)) * power * breath, 1.0);
}`}),Se),y=new Float32Array(184);for(let e=0;e<Se;e++){let t=e<Se*.6,n=t?-.95+1.9*i():.95+i()*4.4,r=2300+i()*900;g.setMatrixAt(e,new k().setPosition(K+Math.sin(n)*r,Math.cos(n)*r,t?-250+i()*1500:-420+i()*700)),y.set([t?60+i()*60:34+i()*30,+(i()<.4),i(),.4+i()*.7],e*4)}g.geometry.setAttribute(`lamp`,new r(y,4)),g.frustumCulled=!1,e.add(g);let b={value:new D},x={value:new D},O=new Float32Array(xe*3).map(()=>i()),ee=new n(new C().setAttribute(`position`,new F(O,3)),new N({...ye,uniforms:{time:a,middle:b,colour:o,pixels:l},vertexShader:`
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
}`}));ee.frustumCulled=!1,e.add(ee);let A=new F(new Float32Array(be*4).fill(-1e3),4).setUsage(E),j=new F(new Float32Array(be*4),4).setUsage(E),te=new C;te.setAttribute(`position`,new F(new Float32Array(be*3),3)),te.setAttribute(`start`,A),te.setAttribute(`trait`,j);let M=new n(te,new N({...ye,uniforms:{time:a,pixels:l,lampColour:o,kick:c},vertexShader:`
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
}`}));M.frustumCulled=!1,e.add(M);let I=0,L=new r(new Float32Array(88),1).setUsage(E),ne=new ie(1,1).translate(0,.5,0).rotateX(Math.PI/2);ne.setAttribute(`bright`,L);let re=new _(ne,new N({...ye,uniforms:{kick:c,lampColour:o},vertexShader:`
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
}`}),88);for(let e=0;e<88;e++){let t=le(21+e)?44:58;re.setMatrixAt(e,new k().makeScale(t,1,100).setPosition(ue(21+e)*z,V+3.4,15))}return re.frustumCulled=!1,e.add(re),{group:e,lampColour:o,rim:s,kick:c,middle:b,pixels:l,columnsMesh:re,spark(e,t,n,r){let i=Math.round(3+r*r*13);for(let o=0;o<i;o++){let i=Math.random()*6.28,o=Math.sqrt(Math.random());A.setXYZW(I,e+Math.cos(i)*o*8,t+Math.sin(i)*o*5,n,a.value+Math.random()*.05),j.setXYZW(I,Math.cos(i)*o,Math.sin(i)*o*.6,Math.random(),r),I=(I+1)%be}A.needsUpdate=j.needsUpdate=!0},columns(e){for(let t=0;t<88;t++)L.setX(t,e(t));L.needsUpdate=!0},step(e,t,n,r,i,o=null){a.value=e,x.value.copy(t),h(f,t,n,250*(o?.wide??1),1.12),f.material.uniforms.power.value=.34*i*(.75+.5*r);for(let[t,{mesh:a,from:s,turn:c,speed:l}]of p.entries()){let u=o?.beams[t];if(u){let e=new D(n.x+u.x,n.y-Math.min(300,Math.abs(u.x)*.4),u.z);h(a,s,e,190-60*o.rise,1),a.material.uniforms.power.value=i*.95*u.power;continue}let d=e*l+c,f=new D(n.x+Math.sin(d)*900+(s.x-K)*.25,-300+Math.cos(d*.7)*500,-500);h(a,s,f,190,1),a.material.uniforms.power.value=i*(.16+.55*r)}g.material.uniforms.power.value=o?2.9*o.wall*Math.min(1,i*3):1.5+2.6*r,g.material.uniforms.run.value.set(o?.run??0,o?Math.min(1,o.heat*1.1)*+!!o.run:0)},dispose(){for(let e of[f,...p.map(e=>e.mesh),g,ee,M,re])e.geometry.dispose(),e.material.dispose()}}}var Ee=[{lamp:0xffdfb8,rim:4158719,kick:0xff7a35},{lamp:0xffe6d2,rim:0xff3d86,kick:4875263},{lamp:0xfff0d8,rim:1620168,kick:0xffa02e},{lamp:0xe6ecff,rim:3112447,kick:8076543},{lamp:0xffd8b0,rim:0xff4a22,kick:3101439},{lamp:0xf2e6ff,rim:0xa23cff,kick:1614040},{lamp:0xffd6a0,rim:0xffa04a,kick:0xd0587a},{lamp:0xe2eaff,rim:8825599,kick:3954376},{lamp:0xffdcd0,rim:0xff7c9c,kick:8155360},{lamp:0xfff0ea,rim:0xff1fb4,kick:47359},{lamp:0xffe2b0,rim:0xffa200,kick:0xff1a30},{lamp:0xfff0e4,rim:9059583,kick:2945162}],De=1e3,Oe=e=>ue(e)*z,ke=(e,t,n)=>Math.max(t,Math.min(n,e));function Ae(e){let t=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],n=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17],r=Array(12).fill(0);for(let t of e)for(let e of t.notes)r[e.pitch%12]+=Math.min(e.duration,2e3);let i=(e,t)=>{let n=e=>e.reduce((e,t)=>e+t,0)/12,[i,a]=[n(r),n(e)],[o,s,c]=[0,0,0];for(let n=0;n<12;n++){let l=r[(n+t)%12]-i,u=e[n]-a;o+=l*u,s+=l*l,c+=u*u}return o/Math.sqrt(s*c||1)},a=e=>Math.max(...r.map((t,n)=>i(e,n)));return a(n)-a(t)}function je(e,t,n){let r={lh:{n:0,lo:1/0,hi:-1/0},rh:{n:0,lo:1/0,hi:-1/0}},i=0;for(let a of e)if(!(a.t<t)){if(a.t>=n)break;for(let e of a.notes){if(e.tied)continue;let t=r[e.staff>=2?`lh`:`rh`];t.n++,t.lo=Math.min(t.lo,Oe(e.pitch)),t.hi=Math.max(t.hi,Oe(e.pitch)),i+=(e.velocity??.6)**2}}let a=Math.max(.2,(n-t)/De);return{...r,energy:i/a,span:Math.max(r.lh.hi,r.rh.hi)-Math.min(r.lh.lo,r.rh.lo)}}var Me=.72,Ne=32e3;function Pe(e,{tall:t=!1,calm:n=!1,seed:r=1,foot:i=!1}={}){let{events:a}=e;if(!a.length)return[];let o=B(r),s=e.duration+3e3,c=[];for(let t=a[0].t;t<e.duration;t+=2e3)c.push(je(a,t,t+2e3).energy);c.sort((e,t)=>e-t);let l=e=>ke(c.filter(t=>t<e).length/Math.max(1,c.length),0,1),u=e.measures.filter(e=>e>a[0].t),d=(e,t)=>u.find(n=>n>=e&&n<=t)??a.find(n=>n.t>=e&&n.t<=t)?.t??t,f=0,p=Ne/2,m=[],h=Math.min(-2e3,a[0].t-2e3),g=Math.max(a[0].t,a[a.length-1].t-6500);for(;h<s;){let r=m.at(-1),c=l(je(a,h,h+4e3).energy),u=(n?9:7.8-3.9*c)*De*(.85+o()*.3),_=d(h+u,h+u*1.5);r||(_=d(a[0].t+4200,a[0].t+7500));let v=_>=g||s-_<5e3;v&&(_=s);let y=t=>e.pedals?.filter(e=>e.onT>h-60&&e.onT<t-400&&(e.depth??1)>.6).length??0,b=d(h+2e3,h+3800),x=i&&!n&&!v&&!!r&&p>Ne&&c>Me&&y(b)>1;x&&(_=b),p=x?0:p+_-h;let S=je(a,h,_),C=S.lh.n>0&&S.rh.n>0,w=S.lh.n>S.rh.n*1.3?`lh`:S.rh.n>0?`rh`:`lh`,T=e=>e.hi-e.lo>420,E;if(!r||v)E=`crane`;else if(x)E=`pedal`;else{let e={crane:h>g-14e3?0:c>.85?.5:.1,wide:c>.6?1.3:.7,sky:.9,pov:t?.6:.8,front:1.2,profile:t?1.5:1.3,close:1.6,macro:c<.75?.9:.3,slider:C&&!n?.6:0,pedal:0};T(S[w===`lh`?`lh`:`rh`])&&(e.close=e.macro=0),t&&S.span>700&&(e.pov=e.sky=e.wide=.15);let i=[`crane`,`wide`,`sky`].includes(r.kind);for(let t of Object.keys(e))t===r.kind?e[t]=0:m.at(-2)?.kind===t&&(e[t]*=.35),i&&[`crane`,`wide`,`sky`,`pov`].includes(t)&&(e[t]*=.15);let a=Object.entries(e),s=o()*a.reduce((e,[,t])=>e+t,0);E=a.find(([,e])=>(s-=e)<0)?.[0]??`front`}let D=[`close`,`macro`,`profile`].includes(E),O=D?w:`both`;D&&C&&r?.subject===O&&!T(S[O===`lh`?`rh`:`lh`])&&(O=O===`lh`?`rh`:`lh`),!D&&!C&&(O=w),f+=_-h;let k=!n&&!v&&!!r&&f>38e3&&c>.4&&(E===`close`||E===`sky`&&!t);k&&(f=0),m.push({from:h,to:_,kind:E,subject:O,side:D?O===`lh`?-1:1:o()<.5?-1:1,way:o()<.5?-1:1,xray:k}),h=_}return m}function Fe(e){let t=5e3,n={lh:[],rh:[]};for(let t of e){let e={lh:[],rh:[]};for(let n of t.notes)e[n.staff>=2?`lh`:`rh`].push(Oe(n.pitch));for(let r of[`lh`,`rh`])e[r].length&&n[r].push({t:t.t,x:(Math.min(...e[r])+Math.max(...e[r]))/2})}return(e,r)=>{let i=n[e];if(!i.length)return null;let a=0,o=i.length;for(;a<o;){let e=a+o>>1;i[e].t<r-t?a=e+1:o=e}let s=0,c=0,l=0;for(let e=a;e<i.length&&i[e].t<r+t;e++){let n=Math.abs(i[e].t-r),a=(1-n/t)**2/(1+(n/750)**4);s+=i[e].x*a,l+=i[e].x**2*a,c+=a}return c<1e-9?{x:i[Math.min(a,i.length-1)].x,spread:0}:{x:s/c,spread:Math.sqrt(Math.max(0,l/c-(s/c)**2))}}}var q=Math.PI/180,J=e=>e*e*(3-2*e),Y=(e,t,n)=>e+(t-e)*n;function Ie(e,t,n,r){let i={x:881,spread:0},[a,o]=[n.lh??n.rh??i,n.rh??n.lh??i],[s,c]=[a.x,o.x],{side:l,way:u}=e,d=u>0?t:1-t,f=Math.abs(c-s)+250+1.3*Math.max(0,a.spread+o.spread-60),p=(s+c)/2;e.subject===`lh`&&(p=s),e.subject===`rh`&&(p=c),e.subject!==`both`&&(f=250+1.5*Math.max(0,(e.subject===`lh`?a:o).spread-40));let m=35,h=30,g=0,_=40,v=30,y=1,b=1.06,x=0;switch(e.kind){case`crane`:{let n=J(e.from<0?1-t:t);g=l*Y(46,72,n),_=Y(30,13,n),b=Y(.95,1.7,n),h=Y(30,95,n),y=.7;break}case`wide`:g=l*Y(112,96,d),_=Y(9,15,d),b=1.25,y=.8,h=70;break;case`sky`:g=Y(-14,14,d),_=79,b=Y(1.16,1.02,t),y=.5;break;case`pov`:g=Y(-10,10,d),_=Y(52,46,t),b=Y(1.12,1,t),y=.8;break;case`front`:g=180-l*Y(8,30,d),_=Y(50,44,t),b=Y(1.1,.98,t),h=34;break;case`profile`:g=l*Y(84,68,d),_=Y(13,19,d),v=24,h=38,y=1.3,b=Y(1.12,1,t);break;case`close`:g=l*Y(48,26,d),_=Y(34,42,d),v=25,y=1.2,b=Y(1.08,.92,t);break;case`macro`:g=l*Y(128,108,d),_=Y(26,32,d),v=20,f=165,m=62,h=20,y=1.5;break;case`slider`:p=Y(s,c,J(d)),f=300,g=Y(-24,24,d),_=36,v=28}let S=Math.abs(Math.sin(g*q)),C=f*Math.abs(Math.cos(g*q))+230*S,w=150+90*Math.sin(_*q);r<1&&(v*=1.35,b*=e.subject===`both`?.92:.84,e.kind===`sky`&&(x=l*Y(80,62,d)),e.kind===`pov`&&(x=l*Y(24,34,d)));let T=Math.tan(v*q/2),[E,D]=[Math.abs(Math.sin(x*q)),Math.cos(x*q)],O=b*Math.max((C*D+w*E)/(2*T*r),(C*E+w*D)/(2*T)),k=Math.cos(_*q)*O;return{eye:[p+Math.sin(g*q)*k,m-Math.cos(g*q)*k,h+Math.sin(_*q)*O],at:[p,m,h],fov:v,blur:y,roll:x}}function Le(e,t,n){let r=J(t),i=n<1,a=i?42:25,o=i?40:6,s=(e,t)=>e.map((e,n)=>Y(e,t[n],r));return e.way>0?{eye:s([690,70,175],[580,130,135]),at:[0,172,72+o],fov:a,blur:.7,roll:0}:{eye:s([480,-350,215],[420,-250,170]),at:[0,175,66+o],fov:a,blur:.5,roll:0}}var Re=-725,ze=(H+U)/2,X=(U-H)/2+62,Z=285,Be=-105,Ve=44,He=232,Ue=640,We=.66;function Ge(e){let t=new l;return t.moveTo(-X,e),t.lineTo(-X,2080),t.bezierCurveTo(-X,2480,-560,2660,-330,2660),t.bezierCurveTo(-60,2660,10,2440,60,2160),t.bezierCurveTo(140,1690,X,1700,X,1010),t.lineTo(X,e),t.closePath(),t}function Ke(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=r.clone().sub(a).normalize(),c=o.clone().sub(r).normalize(),l=new P(s.y+c.y,-s.x-c.x).normalize(),u=Math.max(.5,Math.cos(s.angleTo(c)/2));return r.clone().addScaledVector(l,t/u)})}var qe=e=>{let t=e.getPoints(26);return t.filter((e,n)=>e.distanceTo(t[(n+1)%t.length])>.5)},Je=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=[e[i],e[a]];o.y>n!=s.y>n&&t<(s.x-o.x)*(n-o.y)/(s.y-o.y)+o.x&&(r=!r)}return r},Ye=e=>e*e*(3-2*e),Xe=(e,t,n)=>e+(t-e)*n;function Ze(e,t){let n=Math.max(0,Math.min(1,(1.15-t)/.6)),r=e*.72+Ye(e)*.28,i=Xe(-.42,-1.36,r),a=Xe(5e3,2350,r)*(1+.62*n),o=Xe(760,620,r),s=[ze+Xe(0,0,r),Xe(900,20,r),Xe(-60,-150,r)];return{eye:[s[0]+Math.cos(i)*a,s[1]+Math.sin(i)*a,s[2]+o],at:s,fov:30,blur:.35,roll:0}}function Qe(n,r,i){let o=new u;o.background=new w(65794);let s=new S;s.position.x=ze,o.add(s);let c=[],f=(e,t,n=0,i=1)=>{let a=new p({color:e,roughness:t,metalness:n,envMap:r,envMapIntensity:i});return c.push(a),a},C=(e,n,r=s,i=!0)=>{c.push(e);let a=new t(e,n);return a.castShadow=i,a.receiveShadow=!0,r.add(a),a},E=f(460552,.2,0,2.2),O=f(0xb98a3e,.28,1,1.5),ee=f(0xa9772f,.42,.85,1.1),A=f(8013088,.45,0,.5),te=f(4852242,.95,0,.1),M=f(0xc9ccd2,.25,1,1.6),F=f(0xb8693a,.34,1,1.4),I=f(394758,.6,0,.4),re=qe(Ge(He)),ae=Ke(re,Ve),oe=new l(re);oe.holes.push(new l(ae)),C(new b(oe,{depth:384,bevelEnabled:!0,bevelSize:3,bevelThickness:3,bevelOffset:-3,bevelSegments:3,steps:1}).translate(0,0,-102),E);let se=new l(ae),ce=C(new y(se).translate(0,0,118),A,s,!1);ce.receiveShadow=!0;let le=new l;le.moveTo(-34,Be),le.lineTo(-34,30),le.bezierCurveTo(-34,78,-10,92,40,96),le.bezierCurveTo(150,104,150,Z,262,Z),le.lineTo(266,Z),le.lineTo(266,Be),le.closePath();for(let e of[-1,1]){let t=new b(le,{depth:44,bevelEnabled:!0,bevelSize:3,bevelThickness:3,bevelSegments:3,curveSegments:20});t.applyMatrix4(new k().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),C(t.translate(e>0?X-47:-X+3,0,0),E)}C(new j(2*X-90,40,Z-118-6).translate(0,242,(Z+118)/2-3),E),C(new j(2*X-6,252,60).translate(0,He/2-24,-73),E);let ue=new l(Ke(ae,6));for(let[e,t,n,r]of[[-540,-330,760,1900],[-270,-60,760,1960],[0,190,760,1500],[250,420,760,1260],[470,580,760,1060]]){let i=new l;i.moveTo(e+46,n),i.lineTo(t-46,n),i.quadraticCurveTo(t,n,t,n+46),i.lineTo(t,r-46),i.quadraticCurveTo(t,r,t-46,r),i.lineTo(e+46,r),i.quadraticCurveTo(e,r,e,r-46),i.lineTo(e,n+46),i.quadraticCurveTo(e,n,e+46,n),ue.holes.push(i)}C(new b(ue,{depth:12,bevelEnabled:!0,bevelSize:4,bevelThickness:4,bevelOffset:-4,bevelSegments:2}).translate(0,0,138),ee,s,!1);for(let[e,t]of[[-300,1330],[-30,1240],[220,860],[445,560]])C(new j(26,t,34).translate(e,700+t/2,172),ee);let R=new T(1,1,1,6,1).rotateX(Math.PI/2);c.push(R);let z=[],B=[],V=[],H=[],U=new v,de=new D(0,0,1),fe=[],pe=(e,t,n,r,i)=>{let a=0;for(;a<i&&Je(ae,e+n*(a+40),t+r*(a+40));)a+=12;return a};for(let e=0;e<88;e++){let t=e<20,n=Xe(-560,575,e/87),r=e<8?1:t?2:3,i=t?.24:Xe(-.1,.03,(e-20)/67),a=new P(i,1).normalize(),o=t?2050-e*14:1960*.957**(e-20)+130;for(let i=0;i<r;i++){let s=n+(i-(r-1)/2)*(t?5.6:3.7),c=430+i*9+e%2*14,l=t?204:186,u=pe(s,c,a.x,a.y,o),d=new D(s,c,l),f=new D(s+a.x*u,c+a.y*u,l),p=t?Xe(2.6,1.4,e/19):Xe(.62,.42,(e-20)/67);fe.push({from:d,to:f,thick:p}),U.setFromUnitVectors(de,f.clone().sub(d).normalize()),(t?B:z).push(new k().compose(d.clone().add(f).multiplyScalar(.5),U,new D(p,p,u))),V.push(new k().compose(new D(s+(i-1)*3,c-34-i*19,176),new v,new D(3.3,3.3,46)))}e<68&&H.push(new k().compose(new D(n+i*150,590,t?226:208),new v,new D(t?11:9.5,74,24)))}let me=(e,t,n)=>{let r=new _(e,t,n.length);return n.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,s.add(r),c.push(r),r},he=new j(1,1,1);c.push(he),me(R,M,z),me(R,F,B),me(R,M,V),me(he,I,H),me(he,te,H.map(e=>e.clone().premultiply(new k().makeTranslation(0,0,-15)).multiply(new k().makeScale(.8,.96,.4))));let W=fe.find(e=>e.thick<.6&&e.from.x>60),ge={value:0},G={value:0},_e=W.to.distanceTo(W.from),ve=new t(new ie(1,1,1,64),new N({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{swing:ge,time:G,colour:{value:new w(1,.9,.7)}},vertexShader:`
uniform float swing; varying vec2 at; varying float wide;
void main() {
  at = uv;
  float s = uv.y;
  wide = 0.5 + swing * sin(3.14159 * s) * (1.0 + 0.25 * sin(9.42478 * s));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * 2.0 * wide, position.y * ${_e.toFixed(1)}, 0.0, 1.0);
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
}`}));ve.position.copy(W.from).add(W.to).multiplyScalar(.5),ve.position.z+=.8,ve.rotation.z=Math.atan2(W.from.x-W.to.x,W.to.y-W.from.y),ve.frustumCulled=!1,c.push(ve.geometry,ve.material),s.add(ve);let K=new S;K.position.set(-X,0,289),K.rotation.y=-.66,s.add(K);let ye=new l(Ke(qe(Ge(Ue)),-12));C(new b(ye,{depth:16,bevelEnabled:!0,bevelSize:4,bevelThickness:4,bevelOffset:-4,bevelSegments:3}).translate(X,0,4),E,K),C(new j(2*X+20,400,20).translate(X,845,36),E,K);let be=new D(X-60,900,255),xe=new D(-X+Math.cos(We)*1160,1e3,Z+Math.sin(We)*1160),Se=C(new T(9,12,1,12),E);Se.position.copy(be).add(xe).multiplyScalar(.5),Se.quaternion.setFromUnitVectors(new D(0,1,0),xe.clone().sub(be).normalize()),Se.scale.y=xe.distanceTo(be);let Ce=new l;Ce.moveTo(-370,0),Ce.lineTo(370,0),Ce.lineTo(370,150),Ce.bezierCurveTo(370,235,210,200,150,232),Ce.bezierCurveTo(80,268,-80,268,-150,232),Ce.bezierCurveTo(-210,200,-370,235,-370,150),Ce.closePath();for(let e of[-1,1])for(let t=0;t<3;t++){let n=new l,r=e*(110+t*78);n.moveTo(r,45),n.quadraticCurveTo(r+34,95,r,160-t*8),n.quadraticCurveTo(r-34,95,r,45),Ce.holes.push(n)}let we=C(new b(Ce,{depth:10,bevelEnabled:!0,bevelSize:2,bevelThickness:2,bevelSegments:2,curveSegments:16}),E);we.position.set(0,360,287),we.rotation.x=Math.PI/2-.36;let Te=(e,t,n,r,i=Re,o=s)=>{let c=e[0][1]>e.at(-1)[1]?[...e].reverse():e,l=C(new a(c.map(([e,t])=>new P(e,t)),40),t,o);return l.rotation.x=Math.PI/2,l.position.set(n,r,i),l},Ee=[[0,78],[30,78],[36,88],[30,100],[26,112],[34,132],[47,190],[57,300],[62,400],[56,440],[44,456],[58,470],[64,486],[58,502],[48,512],[70,530],[78,552],[78,622]],De=[[0,0],[22,2],[27,26],[22,50],[15,58],[24,66],[24,80],[0,82]];for(let[e,t]of[[-560,330],[560,330],[-330,2280]])Te(Ee,E,e,t),Te(De,O,e,t);for(let e of[-1,1]){let t=new ne([[60,Be],[118,-230],[66,-390],[92,-520],[58,-600]].map(([t,n])=>new D(t*e,330,n)));C(new L(t,40,13,10),E),C(new T(4,4,480,10).rotateX(Math.PI/2).translate(e*18,330,-350),O)}C(new j(250,130,62).translate(0,330,-628),E);for(let e of[-72,0,72]){let t=C(new m(1,20,12).scale(17,62,6),O);t.position.set(e,226,-648),t.rotation.x=.05,C(new j(13,90,7).translate(e,285,-646),O)}let Oe=new S;Oe.position.set(0,-430,Re),Oe.rotation.z=.5,s.add(Oe);let ke=f(5901336,.9,0,.15);ke.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ float turned = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  totalEmissiveRadiance += vec3(0.10, 0.012, 0.02) * turned * turned; }`)},ke.customProgramCacheKey=()=>`hall-velvet`,Te([[0,497],[90,494],[145,484],[172,462],[176,446],[168,430]],ke,0,0,0,Oe),Te([[172,436],[182,430],[184,418],[176,408],[150,402],[60,394],[0,394]],E,0,0,0,Oe),Te([[0,396],[34,394],[22,372],[19,330],[26,312],[40,296],[52,262],[46,222],[30,204],[44,190],[50,168],[40,146],[20,134],[0,130]],E,0,0,0,Oe);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=new ne([[30,180],[105,190],[165,120],[196,34],[228,14]].map(([e,n])=>new D(Math.cos(t)*e,Math.sin(t)*e,n)));C(new L(n,30,15,10),E,Oe),C(new m(19,16,12).translate(Math.cos(t)*226,Math.sin(t)*226,18),O,Oe)}let Ae={image:{value:i.texture},matrix:{value:new k},on:{value:1}},je=f(1314058,.52,0,.12);je.onBeforeCompile=e=>{Object.assign(e.uniforms,{mirrorImage:Ae.image,mirrorMatrix:Ae.matrix,mirrorOn:Ae.on}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
}`)};let Me=je.onBeforeCompile;je.onBeforeCompile=(e,t)=>{Me.call(je,e,t),e.fragmentShader=e.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.directSpecular *= 0.16;`)},je.customProgramCacheKey=()=>`hall-boards`;let Ne=C(new ie(14e3,14e3),je,s,!1);Ne.position.z=Re;let Pe=new t(new ie(16e3,5200),new N({side:2,uniforms:{rim:{value:new w},kick:{value:new w},power:{value:1}},vertexShader:`varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform vec3 rim; uniform vec3 kick; uniform float power; varying vec2 at;
void main() {
  float x = at.x / 230.0;
  x += 0.5 * sin(x * 0.61) + 0.22 * sin(x * 1.7 + at.y * 0.0006);
  float fold = 0.5 + 0.5 * sin(x * 3.1);
  float up = smoothstep(2600.0, -2300.0, at.y);
  vec2 l = (at - vec2(-1900.0, -1500.0)) / vec2(2600.0, 2100.0), r = (at - vec2(2300.0, -1500.0)) / vec2(2300.0, 1900.0), m = (at - vec2(0.0, -1200.0)) / vec2(1900.0, 1300.0);
  vec3 light = rim * exp(-dot(l, l)) * 0.8 + kick * exp(-dot(r, r)) * 0.9 + vec3(0.30, 0.22, 0.15) * exp(-dot(m, m)) + 0.012;
  gl_FragColor = vec4(vec3(0.30, 0.045, 0.06) * light * (0.06 + pow(fold, 2.2)) * up * power, 1.0);
}`}));c.push(Pe.geometry,Pe.material),Pe.rotation.x=Math.PI/2,Pe.position.set(0,4600,1825),s.add(Pe);let Fe=new t(new ie(9e3,9e3).translate(0,0,0),new N({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{time:G,rim:{value:new w},lamp:{value:new w},power:{value:1},height:{value:0}},vertexShader:`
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
  vec2 d = (at - vec2(${ze.toFixed(0)}.0, 200.0)) / 1500.0;
  vec3 light = mix(rim * 0.9, lamp * 0.8, exp(-dot(d, d)));
  float close = smoothstep(150.0, 900.0, length(vE));
  vec2 o = (at - vec2(${ze.toFixed(0)}.0, 600.0)) / 3300.0;
  gl_FragColor = vec4(light * c * 0.085 * close * exp(-dot(o, o)) * power, 1.0);
}`})),q=new _(Fe.geometry,Fe.material,8);for(let e=0;e<8;e++)q.setMatrixAt(e,new k);c.push(Fe.geometry,Fe.material,q),q.frustumCulled=!1,q.position.z=Re,s.add(q);let J=new e(0xffffff,5,0,.36,.85,0);J.castShadow=!0,J.shadow.mapSize.set(2048,2048),J.shadow.camera.near=1500,J.shadow.camera.far=5200,J.shadow.bias=-8e-4,J.shadow.normalBias=2.5,J.shadow.radius=3;let Y=new e(0xffffff,5,0,.9,1,0),Ie=new e(0xffffff,3,0,.9,1,0),Le=new g(0xffe2c8,2759704,.12);for(let e of[J,Y,Ie])o.add(e,e.target);o.add(Le);let Ye=new D(ze+750,-250,3e3),Ze=new D(ze+40,120,-150),Qe=new d,Q=new h,$=new x,$e=new x;return{scene:o,set:s,lamp:{from:Ye,to:Ze},string:{at:new D().copy(ve.position).add(s.position),swing:ge,long:_e,turn:ve.rotation.z},light(e,t,n){G.value=n,J.position.copy(Ye),J.target.position.copy(Ze),J.color.copy(e.lamp),J.intensity=4.2*t,Y.position.set(ze-2300,2700,1300),Y.target.position.set(ze,500,-100),Y.color.copy(e.rim),Y.intensity=2.4*t,Ie.position.set(ze+2600,1500,500),Ie.target.position.set(ze,500,-100),Ie.color.copy(e.kick),Ie.intensity=1.5*t,Le.intensity=.16*t;for(let n of[Pe.material,q.material])n.uniforms.rim.value.copy(e.rim),n.uniforms.power.value=t;Pe.material.uniforms.kick.value.copy(e.kick),q.material.uniforms.lamp.value.copy(e.lamp)},reflect(e,t,r){if(Ae.on.value=+!!r,!r)return;let a=e=>e.setZ(2*Re-e.z);Qe.position.copy(a(e.position.clone())),Qe.up.set(0,1,0).applyQuaternion(e.quaternion),Qe.up.z*=-1,Qe.lookAt(a(new D(0,0,-1).applyQuaternion(e.quaternion).add(e.position))),Qe.updateMatrixWorld(),Qe.projectionMatrix.copy(e.projectionMatrix),Ae.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Qe.projectionMatrix).multiply(Qe.matrixWorldInverse),Q.setFromNormalAndCoplanarPoint(new D(0,0,1),new D(0,0,-724)),Q.applyMatrix4(Qe.matrixWorldInverse),$.set(Q.normal.x,Q.normal.y,Q.normal.z,Q.constant);let s=Qe.projectionMatrix.elements;$e.set((Math.sign($.x)+s[8])/s[0],(Math.sign($.y)+s[9])/s[5],-1,(1+s[10])/s[14]),$.multiplyScalar(2/$.dot($e)),[s[2],s[6],s[10],s[14]]=[$.x,$.y,$.z+1,$.w],Ne.visible=q.visible=t.visible=!1,n.setRenderTarget(i),n.clear(),n.render(o,Qe),Ne.visible=q.visible=t.visible=!0},dispose(){for(let e of c)e.dispose()}}}var Q=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),$=(e,t,n)=>e+(t-e)*n,$e=(e,t,n)=>{let r=Q((e-t)/(n-t));return r*r*(3-2*r)};function et(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>1;e[i]<t?n=i+1:r=i}return n}function tt(e){let{events:t}=e,n=e.measures.filter((e,t,n)=>!t||e-n[t-1]>200);if(n.length<3){let r=t[0]?.t??0;n=Array.from({length:Math.ceil(e.duration/2e3)+1},(e,t)=>r+t*2e3)}let r=n.slice(1).map((e,t)=>e-n[t]),i=[...r].sort((e,t)=>e-t)[r.length>>1]||2e3,a={beats:Math.max(1,Math.round(i/600)),score:-1};for(let e of[1,2,3,4,6,8,9,12]){let o=i/e;if(o<330||o>1100)continue;let s=0,c=0;for(let i of t){let t=et(n,i.t+1)-1,a=r[t];if(!a)continue;let l=i.notes.reduce((e,t)=>e+(t.tied?0:t.velocity??.6),0),u=(i.t-n[t])/a*e;c+=l,Math.abs(u-Math.round(u))*o<45&&(s+=l)}let l=Math.min(.9,90/o),u=(s/(c||1)-l)/(1-l)-.25*Math.abs(Math.log2(o/520));u>a.score&&(a={beats:e,score:u})}return{bars:n,beats:a.beats,usual:i}}function nt(e,t,n){let r=Array(12).fill(0),[i,a,o,s]=[0,0,0,0];for(let c of e){if(c.t<t||c.t>=n)continue;let e=!1;for(let t of c.notes)t.tied||(e=!0,i++,a+=t.velocity??.6,o+=t.pitch,r[t.pitch%12]+=Math.min(t.duration,1500));e&&s++}let c=Math.max(.3,(n-t)/1e3),l=Math.hypot(...r)||1;return{heat:i?.5*Q(i/c/13)+.5*Q((a/i-.42)/.3):0,high:i?o/i:60,dense:s/c,chroma:r.map(e=>e/l)}}function rt(e,t){let n=e.chroma.reduce((e,n,r)=>e+n*t.chroma[r],0);return 2.2*Math.abs(e.heat-t.heat)+Math.abs(e.high-t.high)/16+Math.abs(Math.log2((e.dense+.5)/(t.dense+.5)))*.5+1.1*(1-n)}var it={major:[[6,8],[0,2,1],[9,10,1,2]],minor:[[7,3],[3,5,4],[4,11,5,9]]},at=e=>e<.36?0:e<.72?1:2,ot=6500,st=.62,ct=.42,lt=26e3,ut=[14e3,6500];function dt(e,t=1){let{events:n}=e;if(!n.length)return[];let{bars:r}=tt(e),i=B(t+77),a=Ae(n),o=Math.min(-2e3,n[0].t-2e3),s=e.duration+4e3,c=(r.at(-1)-r[0])/Math.max(1,r.length-1),l=2**Q(Math.round(Math.log2(ot/c)),0,3),u=+(r.length>2&&r[1]-r[0]<c*.7),d=r.filter((t,n)=>n>=u&&(n-u)%l===0&&t<e.duration-c);(!d.length||d[0]>n[0].t+1)&&d.unshift(n[0].t);let f=[],p=[],m=new Map,h=(e,t,r,o)=>{let s=at(e.heat),c=Ae(n.filter(e=>e.t>=t&&e.t<r))+1.5*a>0?`minor`:`major`,l=it[c][s],u=c+s,d=m.get(u)??Math.floor(i()*l.length);l[d%l.length]===o?.mood&&d++,m.set(u,d+1);let f=[[`drift`],[`drift`,`fan`,`cross`],[`chase`,`cross`,`fan`]][s].filter(e=>e!==o?.figure||s===0);return{sound:e,mood:l[d%l.length],figure:f[Math.floor(i()*f.length)]}};return d.forEach((t,r)=>{let i=d[r+1]??s,a=nt(n,t,Math.min(i,e.duration)),o=f.at(-1);if(o){let e=i-o.from>lt,n=rt(o.sound,a),r=Math.max(o.heat,a.heat),s=t-o.from<$(ut[0],ut[1],$e(r,.3,.75))&&n<1.5*st;if(n<st+.3*(1-r)&&!e||s&&!e){o.to=i;return}}let c=-1,l=ct;p.forEach((e,t)=>{let n=rt(e.sound,a);n<l&&t!==o?.look&&([c,l]=[t,n])}),c<0&&(c=p.push(h(a,t,i,o))-1);let{mood:u,figure:m}=p[c];f.push({from:t,to:i,mood:u,figure:m,heat:a.heat,look:c,sound:a})}),f[0].from=o,f.at(-1).to=s,f.map(({sound:e,...t})=>t)}var ft=560;function pt(e,{calm:t=!1,seed:n=1}={}){let{events:r}=e,i=dt(e,n),{bars:a,beats:o,usual:s}=tt(e),c=B(n+5),l=Array.from({length:7},()=>c()*6.28),u={rh:{t:[],v:[]},lh:{t:[],v:[]}},d=[];for(let e of r){let t={rh:0,lh:0},[n,r]=[0,0];for(let i of e.notes){if(i.tied)continue;let e=i.velocity??.6,a=i.staff>=2?`lh`:`rh`;t[a]=Math.max(t[a],e),r=Math.max(r,e),n++}if(n){for(let n of[`rh`,`lh`])t[n]&&(u[n].t.push(e.t),u[n].v.push(Q((t[n]-.3)/.5)));d.push({t:e.t,force:r*Math.sqrt(Math.min(n,8)),n})}}let f=[],p=d.map(e=>e.t);if(!t)for(let[e,t]of d.entries()){let[n,r]=[et(p,t.t-3e3),et(p,t.t+1500)],i=0;for(let e=n;e<r;e++)i+=d[e].force;let a=i/Math.max(1,r-n),o=e?Q((t.t-d[e-1].t-350)/700):0,s=t.force/a-1+.35*o;if(s<.34||t.n<3||t.force<1.15)continue;let c=Q(.35+s),l=f.at(-1);l&&t.t-l.t<ft?c>l.v*1.2&&t.t-(f.at(-2)?.t??-1e9)>=ft&&Object.assign(l,{t:t.t,v:c}):f.push({t:t.t,v:c})}let m=f.map(e=>e.t),h=[];for(let t=0;t<e.duration+1e3;t+=1e3)h.push(nt(r,t-1e3,t+1e3).heat);let g=e=>{let t=Q(e/1e3,0,h.length-1),n=Math.floor(t);return $(h[n]??0,h[Math.min(h.length-1,n+1)]??0,t-n)},_=[];for(let e of i.slice(1)){let t=Math.round(e.from/1e3),n=h.slice(Math.max(0,t-8),t),r=(h[t+1]??0)-(n.length?Math.min(...n):1);r>.16&&_.push({t:e.from,v:Q(r/.35)})}function v({t:e,v:t},n,r,i){let a=0;for(let o=et(e,n+1)-1;o>=0&&n-e[o]<i;o--)a=Math.max(a,t[o]*Math.exp(-(n-e[o])/r)*Math.min(1,(n-e[o]+25)/45));return a}function y(e){let t=Math.max(0,et(a,e+1)-1),n=(a[t+1]??a[t]+s)-a[t]||s;return{bar:t,beat:(e-a[t])/n*o}}function b(e,t,n,r,i,a){let s=(t-3)/3,c=i/1e3,u=(n+r/o)*Math.PI,d=Math.exp(-(r-Math.floor(r))*2.2);switch(e){case`drift`:return{x:Math.sin(c*.16+l[t])*700,z:-260+Math.cos(c*.12+l[t])*260,power:t%2?.1:.34+.14*Math.sin(c*.4+l[t])};case`fan`:{let e=.72+.28*Math.sin(u);return{x:s*1900*e,z:160+520*e*Math.abs(s),power:.42+.4*d}}case`cross`:return{x:(t%2?1:-1)*Math.sin(u+s*.5)*1300,z:-160+260*Math.cos(u*2),power:.45+.3*d};case`chase`:{let e=Math.floor(n*o+r)%12,i=e<7?e:12-e,c=Math.abs(i-t);return{x:s*1200+260*Math.sin(u),z:60+260*(1-Math.abs(s)),power:c===0?1:c===1?.34+.2*(1-d):.12+.12*a}}case`gather`:return{x:s*130,z:-10,power:.62+.2*d}}}function x(e){let n=i.findIndex(t=>e<t.to);n<0&&(n=i.length-1);let r=i[n],a=i[n-1],s={moods:[0,0],mix:1,heat:0};if(!r)return{...s,lamp:1,rim:1,kick:1,wall:1,run:0,beat:0,flash:0,rise:0,wide:1,beams:Array.from({length:7},(t,n)=>b(`drift`,n,0,0,e,0))};let{bar:c,beat:l}=y(e),d=$(4200,140,$e(Math.max(r.heat,(a?.heat??0)*.8),.3,.75)),h=a?$e(e-r.from,-.25*d,.75*d):1,x=i[n+1],S=x?$(4200,140,$e(Math.max(x.heat,r.heat*.8),.3,.75)):1,C=x?$e(e-x.from,-.25*S,.75*S):0,[w,T,E]=C>0?[r,x,C]:[a??r,r,h],D=$(w.heat,T.heat,E),O=$e(D,.38,.8),k=g(e),ee=t?0:Math.exp(-(l-Math.floor(l))*3)*O,A=Math.floor(l)===0?1:.62,j=$(900,170,O),te=v(u.rh,e,j,1600),M=v(u.lh,e,j*1.3,2200),N=0,P=et(m,e+1)-1;P>=0&&(N=f[P].v*Math.exp(-(e-f[P].t)/150)*$e(D,.4,.75));let F=0;for(let t of _)e<t.t&&e>t.t-4500&&(F=t.v*$e(e,t.t-4500,t.t-200));let I=et(p,e+1)-1,L=1-.38*(I>=0?$e(e-p[I],900,2600):0),ne=Array.from({length:7},(n,r)=>{let i=(t,n,i)=>{let a=b(t,r,c,l,e,D);if(i<=0)return a;let o=b(n,r,c,l,e,D);return{x:$(a.x,o.x,i),z:$(a.z,o.z,i),power:$(a.power,o.power,i)}},a=t?i(`drift`,`drift`,0):i(w.figure,T.figure,E),o=t?a:b(`gather`,r,c,l,e,D),s=$(a.power,o.power,F)*(.5+.7*k)*L;return{x:$(a.x,o.x,F),z:$(a.z,o.z,F),power:Q(s+.3*N)}}),re=$(.25,.6,O);return{moods:[w.mood,T.mood],mix:E,heat:D,lamp:($(.84,1.06,k)+.12*N)*(1-.12*F)*L,rim:($(.62,1.15,k)*(1-re/2)+re*te+.9*N)*L,kick:($(.6,1.1,k)*(1-re/2)+re*1.5*M+.7*N)*L,wall:($(.45,1,k)+.55*ee*A+1.1*N)*(1-.55*F)*L,run:t?0:(c+l/o)*.5,beat:ee*A,flash:N,rise:F,wide:$(1.08,.94,O)*(1-.14*F),beams:ne}}return{parts:i,accents:f,at:x}}var mt=`
varying vec2 at;
void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,ht=`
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
}`;function gt(e,n){let r=(e=!1)=>{let t=new te(4,4,{type:re,format:c,minFilter:i,magFilter:i,depthBuffer:e,samples:e?n:0,generateMipmaps:!1});return e&&(t.depthTexture=new M(4,4,A)),t},a=r(!0),s=r(),l=r(),d=r(),f=r(),p=r(),m=r(),h=[a,s,l,d,f,p,m],g=new u,_=new o(-1,1,1,-1,0,1),v=new t(new ie(2,2));v.frustumCulled=!1,g.add(v);let y=(e,t)=>new N({uniforms:e,vertexShader:mt,fragmentShader:`varying vec2 at;
`+t,depthTest:!1,depthWrite:!1,blending:0}),b={value:new P(1,10)},x={value:new P(500,.03)},S={value:1},C=y({image:{value:a.texture},depth:{value:a.depthTexture},range:b,focus:x,step_:{value:new P}},`uniform sampler2D image; uniform sampler2D depth; uniform vec2 step_;
${ht}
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
}`),w=y({image:{value:s.texture},shape:S},`uniform sampler2D image; uniform float shape;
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
}`),T=y({image:{value:l.texture}},`uniform sampler2D image;
void main() {
  vec3 c = texture2D(image, at).rgb;
  float top = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(min(c * smoothstep(0.75, 2.2, top), vec3(9.0)), 1.0);
}`),E=y({image:{value:null},way:{value:new P}},`uniform sampler2D image; uniform vec2 way;
void main() {
  vec3 sum = texture2D(image, at).rgb * 0.1964;
  sum += (texture2D(image, at + way * 1.4117).rgb + texture2D(image, at - way * 1.4117).rgb) * 0.2969;
  sum += (texture2D(image, at + way * 3.2941).rgb + texture2D(image, at - way * 3.2941).rgb) * 0.0945;
  sum += (texture2D(image, at + way * 5.1765).rgb + texture2D(image, at - way * 5.1765).rgb) * 0.0104;
  gl_FragColor = vec4(sum, 1.0);
}`),D=y({image:{value:a.texture},depth:{value:a.depthTexture},soft:{value:l.texture},glow:{value:d.texture},wide:{value:p.texture},range:b,focus:x,shape:S,time:{value:0},light:{value:1},scan:{value:-1}},`uniform sampler2D image; uniform sampler2D depth; uniform sampler2D soft; uniform sampler2D glow; uniform sampler2D wide;
uniform float shape; uniform float time; uniform float light; uniform float scan;
${ht}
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
}`);function O(t,n){v.material=t,e.setRenderTarget(n),e.render(g,_)}function k(e,t){let n=E.uniforms.way.value;E.uniforms.image.value=e.texture,n.set(1/e.width,0),O(E,t),E.uniforms.image.value=t.texture,n.set(0,1/e.height),O(E,e)}return{full:a,resize(e,t){let n=(n,r)=>n.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r)));n(a,1),n(s,2),n(l,2),n(d,4),n(f,4),n(p,12),n(m,12),C.uniforms.step_.value.set(1/e,1/t),S.value=e/t},develop(t,n,r,i,a,o){b.value.set(t.near,t.far),x.value.set(n,r),D.uniforms.time.value=i%61,D.uniforms.light.value=a,D.uniforms.scan.value=o,O(C,s),O(w,l),O(T,d),k(d,f),v.material=E,E.uniforms.image.value=d.texture,E.uniforms.way.value.set(.6/d.width,0),e.setRenderTarget(p),e.render(g,_),k(p,m),k(p,m),O(D,null)},dispose(){for(let e of h)e.depthTexture?.dispose(),e.dispose();for(let e of[C,w,T,E,D])e.dispose();v.geometry.dispose()}}}var _t=new D(-210,-330,900),vt=.24,yt=6,bt=2.2,xt=1700;function St(e){let n=new u;n.background=new w(131587);let r=(e,r,i,a,o,s)=>{let c=new t(new j(e,r,.1),new O({color:i}));c.position.set(a,o,s),c.lookAt(0,0,0),n.add(c)};r(3,1.2,new w(5,4.4,3.6),-3,-4,7),r(9,.25,new w(1.2,1.8,3.4),0,7,3.5),r(.4,5,new w(2.6,1.4,.8),8,-1,3),r(.4,5,new w(.7,1,2.2),-8,1,3),r(6,.2,new w(1.6,1.5,1.4),1,-8,2.4);let i=new I(e),a=i.fromScene(n,.03,.1,100);return i.dispose(),n.traverse(e=>{e instanceof t&&(e.geometry.dispose(),e.material.dispose())}),a}function Ct(n){let{renderer:r,canvas:i,world:a,foot:o}=n,s=new ae(Math.min(globalThis.devicePixelRatio||1,2)),c=new u;c.background=new w(65794);let l=St(r),p=ve(l.texture,r.capabilities.getMaxAnisotropy()),m=Te(),_=new S;c.add(_,p.group,m.group);let v=new t(new ie(9e3,9e3),new N({uniforms:{rim:m.rim,kick:m.kick,power:{value:1}},vertexShader:`varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform vec3 rim; uniform vec3 kick; uniform float power; varying vec2 at;
void main() {
  vec2 a = (at - vec2(-900.0, 500.0)) / 1100.0, b = (at - vec2(1000.0, -500.0)) / 900.0;
  float board = 0.86 + 0.14 * smoothstep(0.0, 0.03, abs(fract(at.x / 180.0) - 0.5));
  gl_FragColor = vec4((rim * exp(-dot(a, a)) * 0.045 + kick * exp(-dot(b, b)) * 0.03) * power * board, 1.0);
}`}));v.position.set(893,0,-690),_.add(v);let y=new e(0xffffff,6,0,vt,.75,0);y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.camera.near=500,y.shadow.camera.far=1500,y.shadow.bias=-4e-4,y.shadow.normalBias=.5,y.shadow.radius=3;let b=new e(0xffffff,5,0,.6,1,0),C=new e(0xffffff,2.2,0,.6,1,0),T=new g(0xffe2c8,5913136,.4);for(let e of[y,b,C])c.add(e,e.target);c.add(T);let E=new d(30,1,30,6e3);E.up.set(0,0,1);let O=new d,ee=new te(4,4,{type:re,samples:2});p.mirror.image.value=ee.texture;let A=gt(r,4),j=Qe(r,l.texture,ee),M=null,P=[],F=null,I=null,L=!1,ne=!1,ue=1,R=0,z=0,B=1,H=1,U=-1,de=0,fe=null,pe=null,me=null,he={lh:null,rh:null},W=new D(881,60,20),ge=new D,G={lamp:new w(1,1,1),rim:new w(0,0,1),kick:new w(1,0,0)},_e=new w,K=new Float32Array(88),ye=new Map;function be(){fe=M&&pt(M,{calm:ne,seed:ue}),P=M?Pe(M,{tall:L,calm:ne,seed:ue,foot:!!o}):[],I=null}function xe(e){let t=P.find(t=>e<t.to)??P.at(-1)??null;return t&&me?{...t,...me}:t}function Se({poses:e,loud:t},n){let r=new Float32Array(K.length);for(let n of[`lh`,`rh`]){let i=e[n];for(let e=0;e<5;e++){let a=i?.pressed[e]?i.pitches[e]:null,o=a===null?-1:a-21;if(!i||a===null||o<0||o>=K.length){ye.delete(n+e);continue}if(r[o]=yt,ye.get(n+e)===a)continue;ye.set(n+e,a);let s=f.clamp((t-.25)/.65,.05,1);K[o]=Math.max(K[o],.35+.75*s);let c=i.fingers[e].joints[3];ne||m.spark(c[0]*(n===`lh`?-1:1),c[1]+5,le(a)?14:3,s)}}for(let e=0;e<K.length;e++){let t=p.states[e],i=r[e]*1.28;t.x+=(i-t.x)*(1-Math.exp(-n/(i>t.x?.01:.035)));let a=r[e]?.34:0;K[e]=a+(K[e]-a)*Math.exp(-n/(r[e]?.45:.22)),t.y=K[e]}m.columns(e=>K[e]*.8)}function Ce([e,t],n){for(let r of[`lamp`,`rim`,`kick`])G[r].set(Ee[e][r]).lerp(_e.set(Ee[t][r]),n);De(oe.edge.value,G.rim,.3);let r=e=>e.r-e.b,i=f.smoothstep(r(G.rim)-r(G.kick),-.3,.3);De(oe.press.value,_e.copy(G.kick).lerp(G.rim,i),.06),De(oe.lift.value,_e.copy(G.rim).lerp(G.kick,i),.12),oe.power.value=pe?.9+.35*pe.beat+.5*pe.flash:1,oe.tint.value=.5}let we=new w(1,1,1);function De(e,t,n){let r=Math.max(t.r,t.g,t.b,.01);e.copy(t).multiplyScalar(1/r).lerp(we,n)}function Oe(e,t,n,r){let i=pe;Ce(t.mood===void 0?i.moods:[t.mood,t.mood],i.mix),de+=(e.loud-de)*(1-Math.exp(-n/(e.loud>de?.09:.6)));let a=f.clamp((de-.3)/.6,0,1);m.lampColour.value.copy(G.lamp),m.rim.value.copy(G.rim),m.kick.value.copy(G.kick),p.glow.value.copy(G.kick).lerp(G.lamp,.45);let o=new D,s=0;for(let n of[`lh`,`rh`]){let r=e.poses[n];!r||t.subject!==`both`&&t.subject!==n&&e.poses[t.subject]||(o.add(new D(r.palm[0]*(n===`lh`?-1:1),55,20)),s++)}s?o.divideScalar(s):o.copy(W);let c=5.5;for(let e of[`x`,`y`,`z`]){let t=W[e]-o[e],r=(ge[e]+c*t)*n,i=Math.exp(-5.5*n);ge[e]=(ge[e]-c*r)*i,W[e]=o[e]+(t+r)*i}let l=he.lh!==null&&he.rh!==null?Math.abs(he.rh.x-he.lh.x):0;y.position.copy(W).add(_t),y.target.position.copy(W),y.angle=f.clamp(Math.atan((l/2+190*i.wide)/_t.length()),vt,.5),y.color.copy(G.lamp),y.intensity=(2.75+.7*a)*i.lamp*r,b.position.set(W.x+380,860,265),b.target.position.copy(W),b.color.copy(G.rim),b.intensity=(1.5+2.9*a)*i.rim*r,C.position.set(W.x-900,-160,210),C.target.position.copy(W),C.color.copy(G.kick),C.intensity=(.4+.75*a)*i.kick*r,T.intensity=.42*r*Math.min(1,i.lamp),m.middle.value.copy(W),m.step(R,y.position,W,a*r,{crane:1,wide:1,sky:.25,pov:.6,front:.5,profile:.8,close:.45,macro:.4,slider:.6,pedal:0}[t.kind]*r,i),v.material.uniforms.power.value=r*(.55+.45*i.wall)}let ke={lh:0,rh:0};function Ae(e,t,n){for(let r of[`lh`,`rh`]){let i=e[r]?.arm.elbow[2]??0,a=f.smoothstep(i,60,125);ke[r]+=(a-ke[r])*(n?1:1-Math.exp(-t/.3)),ce[r].value.set(-150-45*ke[r],-285-40*ke[r])}}let je=50*f.DEG2RAD,Me=0,Ne=new D,q=new D;function J(e,t,n,r){let i=new D(...e.at);Ne.set(...e.eye).sub(i);let a=Ne.length(),o=Math.asin(Ne.z/a),s=Math.atan2(Ne.y,Ne.x),c=0;for(let n of[`lh`,`rh`]){let r=t[n];if(!r)continue;let a=n===`lh`?-1:1,{elbow:o,slope:s,yaw:l}=r.arm;q.set(-Math.sin(l)*Math.cos(s)*a,-Math.cos(l)*Math.cos(s),-Math.sin(s)),Ne.set(...e.eye).sub(i.set(o[0]*a,o[1],o[2]).addScaledVector(q,-130)),Ne.y>0||(c=Math.max(c,(je-Ne.angleTo(q))*ke[n]))}if(Me+=(Math.max(0,c)-Me)*(r?1:1-Math.exp(-n/.5)),Me<.002)return e;let l=Math.min(1.45,o+Me),[u,d,f]=e.at,p=Math.cos(l)*a;return{...e,eye:[u+Math.cos(s)*p,d+Math.sin(s)*p,f+Math.sin(l)*a]}}function Y(e){let{eye:t,at:n,fov:r}=e;if(E.position.set(...t),!ne){let e=Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])*.0035;E.position.x+=e*(Math.sin(R*.9)+.5*Math.sin(R*2.3+1)),E.position.z+=e*(Math.sin(R*1.1+2)+.4*Math.sin(R*2.9))}E.fov=r,E.aspect=B/H,E.lookAt(...n),E.rotateZ(e.roll*f.DEG2RAD);let i=E.position.distanceTo(new D(...n));return E.near=Math.max(20,i*.12),E.far=i+6e3,E.updateProjectionMatrix(),E.updateMatrixWorld(),i}function ze(e,t,n,r){let i=t=>{let n=e[t];if(!n)return null;let[r,i,a]=n.fingers[1].joints[1];return E.position.distanceTo(new D(t===`lh`?-r:r,i,a))};if(t.subject!==`both`)return i(t.subject)??r;let[a,o]=[i(`lh`),i(`rh`)];if(a===null||o===null)return a??o??r;if(Math.abs(a-o)<r*.12)return(a+o)/2;let s=t.way>0?f.smoothstep(n,.4,.6):1-f.smoothstep(n,.4,.6);return f.lerp(Math.min(a,o),Math.max(a,o),s)}let X=new h,Z=new x,Be=new x;function Ve(){let e=V+4;if(p.mirror.strength.value=0,p.back.visible=m.columnsMesh.visible=E.position.y<e,s.ratio<1.5&&globalThis.devicePixelRatio>1||!p.back.visible)return;let t=t=>t.setY(2*e-t.y);O.position.copy(t(E.position.clone()));let n=new D(0,0,-1).applyQuaternion(E.quaternion).add(E.position);O.up.set(0,1,0).applyQuaternion(E.quaternion),O.up.y*=-1,O.lookAt(t(n)),O.near=E.near,O.far=E.far,O.updateMatrixWorld(),O.projectionMatrix.copy(E.projectionMatrix),p.mirror.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(O.projectionMatrix).multiply(O.matrixWorldInverse),X.setFromNormalAndCoplanarPoint(new D(0,-1,0),new D(0,e-.5,0)),X.applyMatrix4(O.matrixWorldInverse),Z.set(X.normal.x,X.normal.y,X.normal.z,X.constant);let i=O.projectionMatrix.elements;Be.set((Math.sign(Z.x)+i[8])/i[0],(Math.sign(Z.y)+i[9])/i[5],-1,(1+i[10])/i[14]),Z.multiplyScalar(2/Z.dot(Be)),[i[2],i[6],i[10],i[14]]=[Z.x,Z.y,Z.z+1,Z.w],p.face.visible=!1,m.group.visible=!1,r.setRenderTarget(ee),r.clear(),r.render(c,O),p.face.visible=!0,m.group.visible=!0,p.mirror.strength.value=1}let He=!1;function Ue(e){if(!He&&(e.lh||e.rh)&&(He=!0,r.shadowMap.needsUpdate=!0,r.setRenderTarget(A.full),n.xray(1,0),r.render(c,E),n.inside(e,1,0,E),n.xray(0,null),o)){let e=E.clone();Y(Le({...xe(0),kind:`pedal`,subject:`both`,way:1},.5,B/H)),o.ready(E,G,1,0),r.render(o.scene,E),E.copy(e)}}function We(e,t,n,i){let a=Le(e,t,B/H);Y(a);let s=f.clamp((de-.3)/.6,0,1),c=o.ready(E,G,n,s);r.setRenderTarget(A.full),r.clear(),r.render(o.scene,E),A.develop(E,c,.055*a.blur,R,i,-1)}function Ge(e,t,n,i){let{lamp:a,rim:o,kick:l}=G;j.scene.add(p.group,m.group),p.back.visible=!0,m.columnsMesh.visible=!1,p.mirror.strength.value=0,m.lampColour.value.copy(a),m.rim.value.copy(o),m.kick.value.copy(l),m.middle.value.copy(i??j.lamp.to),m.step(R,j.lamp.from,j.lamp.to,.12*t,.55*t),j.light(G,t,R),Y(e);let u=e.focus??E.position.distanceTo(new D(...e.at));r.shadowMap.needsUpdate=!0;let d=E.position.z<Re+3e3;j.reflect(E,m.group,d&&!(s.ratio<1.5&&globalThis.devicePixelRatio>1)),r.setRenderTarget(A.full),r.clear(),r.render(j.scene,E),c.add(p.group,m.group),m.columnsMesh.visible=!0,A.develop(E,u,.055*e.blur,R,n,-1)}function Ke(e,t){if(e===B&&t===H&&U===s.version)return;let n=L;[B,H,U]=[Math.max(1,e),Math.max(1,t),s.version],L=H>B;let i=Math.min(s.ratio,Math.sqrt(26e5/(B*H)));r.setPixelRatio(i),r.setSize(B,H,!1);let[a,o]=[Math.round(B*i),Math.round(H*i)];A.resize(a,o),ee.setSize(Math.round(a*.5),Math.round(o*.5)),m.pixels.value=o,L!==n&&be()}return{resize:Ke,enter(e){e.prepend(i),c.add(a),a.matrix.copy(new k),a.traverse(e=>{e instanceof t&&(e.castShadow=e.receiveShadow=!0)}),r.setClearColor(0,1),r.toneMapping=0,r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!1,r.shadowMap.type=1,ke.lh=ke.rh=0,B=0,z=0,I=null},leave(){for(let e of[`lh`,`rh`])ce[e].value.set(-1e6,-2e6);r.shadowMap.enabled=!1,r.shadowMap.autoUpdate=!0,r.setRenderTarget(null),r.setClearColor(0,0),n.xray(0,null),se()},begin(e,t){M=e,{calm:ne,seed:ue}=t,F=Fe(e.events),z=0,K.fill(0),be()},follow(e){e!==M&&(M=e,F=Fe(e.events),be())},get shots(){return P},get lights(){return fe},get shot(){return I},get foot(){return!!o},force(e){me=e,I=null},opening(e,t,r=null){let i=Math.min(e.dt,.1);R+=i,U!==s.version&&Ke(B,H);let a=Ee[r??fe?.parts[0]?.mood??0],c=t>0?1-Math.exp(-i*2.4):1;for(let e of[`lamp`,`rim`,`kick`])G[e].lerp(_e.set(a[e]),c);He||(n.pose(e.poses),o?.play(M?.pedals??[],e.t,i),Y(Ie(xe(0),0,he,B/H)),Ue(e.poses));let l=f.smoothstep(t,0,.3);Ge(Ze(t,B/H),l,l*(1-f.smoothstep(t,.9,1)),null)},hall:j,drawHall(e,t,n,r,i=null){R+=t,Ge(e,n,r,i)},tint:G,draw(e){if(!M||!F)return;let t=Math.min(e.dt,.1);R+=t,e.playing&&s.tick(e.dt*1e3),U!==s.version&&Ke(B,H);let i=xe(e.t);if(!i)return;let a=!I||i.from!==I.from;for(let n of[`lh`,`rh`]){let r=e.poses[n]?F(n,e.t+250):null,i=he[n],o=!r||!i||a||Math.abs(r.x-i.x)>500?1:1-Math.exp(-t/.35);he[n]=r&&{x:f.lerp(i?.x??r.x,r.x,o),spread:f.lerp(i?.spread??r.spread,r.spread,o*.4+(o===1?.6:0))}}if(a){let e=[he.lh,he.rh].flatMap(e=>e?[e.x]:[]);!I&&e.length&&W.set(e.reduce((e,t)=>e+t)/e.length,55,20)}I=i,z=Math.min(1,z+t/bt);let l=P.at(-1).to-e.t,u=f.smoothstep(l,0,xt),d=f.smoothstep(z,0,1);pe=fe.at(e.t),Se(e,t),Oe(e,i,t,d);let p=me?.u??f.clamp((e.t-i.from)/(i.to-i.from),0,1),m=Math.min(1,d*1.4)*u;if(o?.play(M.pedals??[],e.t,t),i.kind===`pedal`&&o)return We(i,p,d,m);Ae(e.poses,t,a);let h=J(Ie(i,p,he,B/H),e.poses,t,a),g=Y(h),_=ze(e.poses,i,p,g);n.pose(e.poses);let v=i.xray?f.smoothstep(p,.12,.4)-f.smoothstep(p,.72,.95):0,y=A.full.width*(1-v)-1;Ue(e.poses),n.xray(+(v>0),v>0?y:null),r.shadowMap.needsUpdate=!0,Ve(),r.setRenderTarget(A.full),r.clear(),r.render(c,E),v>0&&n.inside(e.poses,1,y,E);let b=v>0&&v<1?1-v:-1;A.develop(E,_,v>0?0:.055*h.blur,R,m,b)},dispose(){p.group.traverse(e=>{e instanceof t&&e.geometry.dispose()}),o?.dispose(),j.dispose(),m.dispose(),A.dispose(),l.dispose(),ee.dispose()}}}export{Ct as createFilm};