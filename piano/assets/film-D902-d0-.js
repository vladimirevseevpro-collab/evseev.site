import{$ as e,B as t,C as n,D as r,E as i,F as a,G as o,I as s,K as c,L as l,M as u,N as d,O as f,Q as p,R as m,T as h,U as g,W as _,X as v,b as y,c as b,d as x,et as S,f as C,g as w,h as T,k as E,l as D,nt as O,o as k,s as A,t as j,tt as M,u as N,v as P,x as F,y as ee,z as te}from"./three.module-BZ9Bo37E.js";import{t as ne}from"./quality-BzcFn9n0.js";import{r as re}from"./xray-B5Qmq34y.js";import{d as ie,f as I,l as L,u as R}from"./grips-Bbp5ipnx.js";var z=6.3*R,B=(I(21)-.5)*R,V=(I(108)+.5)*R,H=6.6,U=12,W=.55,ae=225;function oe(e){let t=I(e)*R,n=R/2-W,r=L*z-1.6,i=r=>{let i=e+r;return i<21||i>108||!ie(i)?n:r*(I(i)*R-t)-H-.9},[a,o]=[i(-1),i(1)],s=new c,l=1.6;s.moveTo(-n+l,0),s.lineTo(n-l,0),s.quadraticCurveTo(n,0,n,l),s.lineTo(n,r),s.lineTo(o,r),s.lineTo(o,z),s.lineTo(-a,z),s.lineTo(-a,r),s.lineTo(-n,r),s.lineTo(-n,l),s.quadraticCurveTo(-n,0,-n+l,0);let u=.9;return new w(s,{depth:20-2*u,bevelEnabled:!0,bevelSize:u,bevelThickness:u,bevelOffset:-.9,bevelSegments:3,curveSegments:4}).translate(t,0,-19.1)}function se(e){let t=I(e)*R,n=L*z,r=[[H,-6],[H,0],[5.5,9.2],[5.1,10.8],[4.2,11.7],[2.6,U],[0,12.1]],i=[...r,...r.slice(0,-1).reverse().map(([e,t])=>[-e,t])],a=[[0,.05],[.3,.3],[2.2,.72],[3.6,.9],[5.4,.98],[8,1],[z-n,1]],o=[];for(let[e,r]of a)for(let[a,s]of i)o.push(t+a*(r<.98?.96:1),n+e,s>0?s*r:s);let s=i.length,c=[];for(let e=0;e+1<a.length;e++)for(let t=0;t+1<s;t++){let n=e*s+t;c.push(n,n+s,n+1,n+1,n+s,n+s+1)}for(let e=1;e+1<s;e++)c.push(0,e,e+1);let l=new b;return l.setAttribute(`position`,new A(new Float32Array(o),3)),l.setIndex(c),l.computeVertexNormals(),l.toNonIndexed()}function G(e){let t=e.reduce((e,{g:t})=>e+t.getAttribute(`position`).count,0),[n,r,i]=[new Float32Array(t*3),new Float32Array(t*3),new Float32Array(t)],a=0;for(let t of e){let e=t.g.getAttribute(`position`).count;n.set(t.g.getAttribute(`position`).array,a*3),r.set(t.g.getAttribute(`normal`).array,a*3),i.fill(t.key,a,a+e),a+=e,t.g.dispose()}let o=new b;return o.setAttribute(`position`,new A(n,3)),o.setAttribute(`normal`,new A(r,3)),o.setAttribute(`key`,new A(i,1)),o}var K=88;function ce(e){let t=document.createElement(`canvas`);t.width=1024,t.height=160;let n=t.getContext(`2d`);n.font=`500 92px "Literata Variable", Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#fff`,n.letterSpacing=`10px`,n.fillText(`KLAVIHAND`,512,84);let r=new D(t);return r.colorSpace=g,r.anisotropy=e,r}function le(e,t){let n=new P,i=Array.from({length:K},()=>new M),a={value:new N(1,.7,.4)},o={keyStates:{value:i},keyGlow:a},s=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float key;
uniform vec4 keyStates[${K}];
varying vec3 vKey;
varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 keyState = keyStates[int(key + 0.5)];
transformed.z -= keyState.x * (1.0 - transformed.y / ${ae.toFixed(1)});
vKey = vec3(transformed.xy, key);
vGlow = keyState.y;`)},c=t=>{let n=new u({color:t?723466:0xf1eadb,roughness:t?.24:.3,envMap:e,envMapIntensity:t?.9:.22});return n.onBeforeCompile=e=>{s(e),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
totalEmissiveRadiance += keyGlow * vGlow * ${t?`0.10`:`0.16`} * smoothstep(${(z*.3).toFixed(1)}, ${z.toFixed(1)}, vKey.y);`)},n.customProgramCacheKey=()=>`clip-key`+t,n},d=Array.from({length:K},(e,t)=>21+t);for(let e of[!1,!0]){let t=new f(G(d.filter(t=>ie(t)===e).map(t=>({g:(e?se:oe)(t),key:t-21}))),c(e));t.castShadow=e,t.receiveShadow=!0,t.frustumCulled=!1,n.add(t)}let p=new u({color:328966,roughness:.16,envMap:e,envMapIntensity:.8}),m=new P;n.add(m);let h=(e,t,r,i=p,a=n)=>{let o=new f(new k(e[1]-e[0],t[1]-t[0],r[1]-r[0]),i);return o.position.set((e[0]+e[1])/2,(t[0]+t[1])/2,(r[0]+r[1])/2),o.receiveShadow=!0,a.add(o),o};h([B-62,V+62],[-34,-3],[-46,-9]);let g=new u({color:197379,roughness:.9});h([B-62,V+62],[-34,400],[-62,-46],g);for(let e of[B-62,V+2])h([e,e+62-2],[-34,z+4],[-46,16]),h([e,e+62-2],[z+4,400],[-46,118],p,m);h([B-62,V+62],[z+26,400],[104,118],p,m),h([B,V],[z-1,z+5],[-20,16],new u({color:5900818,roughness:1}));let _={image:{value:null},matrix:{value:new r},strength:{value:0}},v=new u({color:328966,roughness:.14,envMap:e,envMapIntensity:.6}),y={value:ce(t)};v.onBeforeCompile=e=>{Object.assign(e.uniforms,{mirrorImage:_.image,mirrorMatrix:_.matrix,mirrorStrength:_.strength,plate:y}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
}`)};let b=new f(new l(V-B,105),v);return b.rotation.x=Math.PI/2,b.position.set((B+V)/2,z+4,65.5),m.add(b),h([B,V],[z+4.2,z+26],[13,118],p,m),h([B-62,V+62],[z+5,230],[-46,9],g),{group:n,states:i,glow:a,mirror:_,face:b,back:m}}var ue=[{lamp:0xffdfb8,rim:4158719,kick:0xff7a35},{lamp:0xffe6d2,rim:0xff3d86,kick:4875263},{lamp:0xfff0d8,rim:1620168,kick:0xffa02e},{lamp:0xe6ecff,rim:3112447,kick:8076543},{lamp:0xffd8b0,rim:0xff4a22,kick:3101439},{lamp:0xf2e6ff,rim:0xa23cff,kick:1614040}],q=1e3,J=e=>I(e)*R,de=(e,t,n)=>Math.max(t,Math.min(n,e));function fe(e){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function pe(e){let t=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],n=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17],r=Array(12).fill(0);for(let t of e)for(let e of t.notes)r[e.pitch%12]+=Math.min(e.duration,2e3);let i=(e,t)=>{let n=e=>e.reduce((e,t)=>e+t,0)/12,[i,a]=[n(r),n(e)],[o,s,c]=[0,0,0];for(let n=0;n<12;n++){let l=r[(n+t)%12]-i,u=e[n]-a;o+=l*u,s+=l*l,c+=u*u}return o/Math.sqrt(s*c||1)},a=e=>Math.max(...r.map((t,n)=>i(e,n)));return a(n)>a(t)}function me(e,t,n){let r={lh:{n:0,lo:1/0,hi:-1/0},rh:{n:0,lo:1/0,hi:-1/0}},i=0;for(let a of e)if(!(a.t<t)){if(a.t>=n)break;for(let e of a.notes){if(e.tied)continue;let t=r[e.staff>=2?`lh`:`rh`];t.n++,t.lo=Math.min(t.lo,J(e.pitch)),t.hi=Math.max(t.hi,J(e.pitch)),i+=(e.velocity??.6)**2}}let a=Math.max(.2,(n-t)/q);return{...r,energy:i/a,span:Math.max(r.lh.hi,r.rh.hi)-Math.min(r.lh.lo,r.rh.lo)}}function he(e,{tall:t=!1,calm:n=!1,seed:r=1}={}){let{events:i}=e;if(!i.length)return[];let a=fe(r),o=e.duration+3e3,s=[];for(let t=i[0].t;t<e.duration;t+=2e3)s.push(me(i,t,t+2e3).energy);s.sort((e,t)=>e-t);let c=e=>de(s.filter(t=>t<e).length/Math.max(1,s.length),0,1),l=e.measures.filter(e=>e>i[0].t),u=(e,t)=>l.find(n=>n>=e&&n<=t)??i.find(n=>n.t>=e&&n.t<=t)?.t??t,d=pe(i)?[3,4,5]:[0,1,2],f=Math.floor(a()*3),p=0,m=0,h=[],g=Math.min(-2e3,i[0].t-2e3),_=Math.max(i[0].t,i[i.length-1].t-6500);for(;g<o;){let e=h.at(-1),r=c(me(i,g,g+4e3).energy),s=(n?9:7.8-3.9*r)*q*(.85+a()*.3),l=u(g+s,g+s*1.5);e||(l=u(i[0].t+4200,i[0].t+7500));let v=l>=_||o-l<5e3;v&&(l=o);let y=me(i,g,l),b=y.lh.n>0&&y.rh.n>0,x=y.lh.n>y.rh.n*1.3?`lh`:y.rh.n>0?`rh`:`lh`,S=e=>e.hi-e.lo>420,C;if(!e||v)C=`crane`;else{let i={crane:g>_-14e3?0:r>.85?.5:.1,wide:r>.6?1.3:.7,sky:.9,pov:t?.6:.8,front:1.2,profile:t?1.5:1.3,close:1.6,macro:r<.75?.9:.3,slider:b&&!n?.6:0};S(y[x===`lh`?`lh`:`rh`])&&(i.close=i.macro=0),t&&y.span>700&&(i.pov=i.sky=i.wide=.15);let o=[`crane`,`wide`,`sky`].includes(e.kind);for(let t of Object.keys(i))t===e.kind?i[t]=0:h.at(-2)?.kind===t&&(i[t]*=.35),o&&[`crane`,`wide`,`sky`,`pov`].includes(t)&&(i[t]*=.15);let s=Object.entries(i),c=a()*s.reduce((e,[,t])=>e+t,0);C=s.find(([,e])=>(c-=e)<0)?.[0]??`front`}let w=[`close`,`macro`,`profile`].includes(C),T=w?x:`both`;w&&b&&e?.subject===T&&!S(y[T===`lh`?`rh`:`lh`])&&(T=T===`lh`?`rh`:`lh`),!w&&!b&&(T=x),p+=l-g,e&&p>26e3&&!v&&(f=(f+1+Math.floor(a()*2))%3,p=0),m+=l-g;let E=!n&&!v&&!!e&&m>38e3&&r>.4&&(C===`close`||C===`sky`&&!t);E&&(m=0),h.push({from:g,to:l,kind:C,subject:T,side:w?T===`lh`?-1:1:a()<.5?-1:1,way:a()<.5?-1:1,xray:E,mood:d[f]}),g=l}return h}function ge(e){let t=5e3,n={lh:[],rh:[]};for(let t of e){let e={lh:[],rh:[]};for(let n of t.notes)e[n.staff>=2?`lh`:`rh`].push(J(n.pitch));for(let r of[`lh`,`rh`])e[r].length&&n[r].push({t:t.t,x:(Math.min(...e[r])+Math.max(...e[r]))/2})}return(e,r)=>{let i=n[e];if(!i.length)return null;let a=0,o=i.length;for(;a<o;){let e=a+o>>1;i[e].t<r-t?a=e+1:o=e}let s=0,c=0,l=0;for(let e=a;e<i.length&&i[e].t<r+t;e++){let n=Math.abs(i[e].t-r),a=(1-n/t)**2/(1+(n/750)**4);s+=i[e].x*a,l+=i[e].x**2*a,c+=a}return c<1e-9?{x:i[Math.min(a,i.length-1)].x,spread:0}:{x:s/c,spread:Math.sqrt(Math.max(0,l/c-(s/c)**2))}}}var Y=Math.PI/180,_e=e=>e*e*(3-2*e),X=(e,t,n)=>e+(t-e)*n;function ve(e,t,n,r){let i={x:881,spread:0},[a,o]=[n.lh??n.rh??i,n.rh??n.lh??i],[s,c]=[a.x,o.x],{side:l,way:u}=e,d=u>0?t:1-t,f=Math.abs(c-s)+250+1.3*Math.max(0,a.spread+o.spread-60),p=(s+c)/2;e.subject===`lh`&&(p=s),e.subject===`rh`&&(p=c),e.subject!==`both`&&(f=250+1.5*Math.max(0,(e.subject===`lh`?a:o).spread-40));let m=35,h=30,g=0,_=40,v=30,y=1,b=1.06,x=0;switch(e.kind){case`crane`:{let n=_e(e.from<0?1-t:t);g=l*X(46,72,n),_=X(30,13,n),b=X(.95,1.7,n),h=X(30,95,n),y=.7;break}case`wide`:g=l*X(112,96,d),_=X(9,15,d),b=1.25,y=.8,h=70;break;case`sky`:g=X(-14,14,d),_=79,b=X(1.16,1.02,t),y=.5;break;case`pov`:g=X(-10,10,d),_=X(52,46,t),b=X(1.12,1,t),y=.8;break;case`front`:g=180-l*X(8,30,d),_=X(50,44,t),b=X(1.1,.98,t),h=34;break;case`profile`:g=l*X(84,68,d),_=X(13,19,d),v=24,h=38,y=1.3,b=X(1.12,1,t);break;case`close`:g=l*X(48,26,d),_=X(34,42,d),v=25,y=1.2,b=X(1.08,.92,t);break;case`macro`:g=l*X(128,108,d),_=X(26,32,d),v=20,f=165,m=62,h=20,y=1.5;break;case`slider`:p=X(s,c,_e(d)),f=300,g=X(-24,24,d),_=36,v=28}let S=Math.abs(Math.sin(g*Y)),C=f*Math.abs(Math.cos(g*Y))+230*S,w=150+90*Math.sin(_*Y);r<1&&(v*=1.35,b*=e.subject===`both`?.92:.84,e.kind===`sky`&&(x=l*X(80,62,d)),e.kind===`pov`&&(x=l*X(24,34,d)));let T=Math.tan(v*Y/2),[E,D]=[Math.abs(Math.sin(x*Y)),Math.cos(x*Y)],O=b*Math.max((C*D+w*E)/(2*T*r),(C*E+w*D)/(2*T)),k=Math.cos(_*Y)*O;return{eye:[p+Math.sin(g*Y)*k,m-Math.cos(g*Y)*k,h+Math.sin(_*Y)*O],at:[p,m,h],fov:v,blur:y,roll:x}}var Z=(B+V)/2,Q={transparent:!0,depthWrite:!1,blending:2},$=700,ye=420,be=46,xe=7,Se=new S(0,-1,0);function Ce(){let e=new P,t=fe(7),i={value:0},a={value:new N(1,.9,.75)},s={value:new N(.2,.4,1)},c={value:new N(1,.4,.2)},u={value:1e3},d=new x(.03,1,1,48,1,!0).translate(0,-.5,0),p=e=>new o({...Q,side:2,uniforms:{colour:e,time:i,power:{value:0}},vertexShader:`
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
}`}),h=new f(d,p(a)),g=Array.from({length:xe},(e,n)=>{let r=new f(d,p(n%2?c:s)),i=n<3?0:n%2?1:-1;return{mesh:r,from:i?new S(Z+i*(1900+n%3*160),n>4?900:60,1350+n%3*80):new S(Z+(n-1)*900,1850,1450),turn:t()*6.28,speed:.17+t()*.14}});for(let t of[h,...g.map(e=>e.mesh)])t.frustumCulled=!1,t.matrixAutoUpdate=!1,e.add(t);let _=new te,v=(e,t,n,r,i)=>{let a=n.clone().sub(t),o=a.length()*i;_.setFromUnitVectors(Se,a.normalize()),e.matrix.compose(t,_,new S(r*i,o,r*i))},y=new n(new l(1,1),new o({...Q,uniforms:{rim:s,kick:c,time:i,power:{value:1}},vertexShader:`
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
}`}),be),C=new Float32Array(184);for(let e=0;e<be;e++){let n=e<be*.6,i=n?-.95+1.9*t():.95+t()*4.4,a=2300+t()*900;y.setMatrixAt(e,new r().setPosition(Z+Math.sin(i)*a,Math.cos(i)*a,n?-250+t()*1500:-420+t()*700)),C.set([n?60+t()*60:34+t()*30,+(t()<.4),t(),.4+t()*.7],e*4)}y.geometry.setAttribute(`lamp`,new F(C,4)),y.frustumCulled=!1,e.add(y);let w={value:new S},E={value:new S},D=new Float32Array(ye*3).map(()=>t()),O=new m(new b().setAttribute(`position`,new A(D,3)),new o({...Q,uniforms:{time:i,middle:w,colour:a,pixels:u},vertexShader:`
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
}`}));O.frustumCulled=!1,e.add(O);let k=new A(new Float32Array($*4).fill(-1e3),4).setUsage(T),j=new A(new Float32Array($*4),4).setUsage(T),M=new b;M.setAttribute(`position`,new A(new Float32Array($*3),3)),M.setAttribute(`start`,k),M.setAttribute(`trait`,j);let ee=new m(M,new o({...Q,uniforms:{time:i,pixels:u,lampColour:a,kick:c},vertexShader:`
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
}`}));ee.frustumCulled=!1,e.add(ee);let ne=0,re=new F(new Float32Array(88),1).setUsage(T),L=new l(1,1).translate(0,.5,0).rotateX(Math.PI/2);L.setAttribute(`bright`,re);let B=new n(L,new o({...Q,uniforms:{kick:c,lampColour:a},vertexShader:`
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
}`}),88);for(let e=0;e<88;e++){let t=ie(21+e)?44:58;B.setMatrixAt(e,new r().makeScale(t,1,100).setPosition(I(21+e)*R,z+3.4,15))}return B.frustumCulled=!1,e.add(B),{group:e,lampColour:a,rim:s,kick:c,middle:w,pixels:u,columnsMesh:B,spark(e,t,n,r){let a=Math.round(3+r*r*13);for(let o=0;o<a;o++){let a=Math.random()*6.28,o=Math.sqrt(Math.random());k.setXYZW(ne,e+Math.cos(a)*o*8,t+Math.sin(a)*o*5,n,i.value+Math.random()*.05),j.setXYZW(ne,Math.cos(a)*o,Math.sin(a)*o*.6,Math.random(),r),ne=(ne+1)%$}k.needsUpdate=j.needsUpdate=!0},columns(e){for(let t=0;t<88;t++)re.setX(t,e(t));re.needsUpdate=!0},step(e,t,n,r,a){i.value=e,E.value.copy(t),v(h,t,n,250,1.12),h.material.uniforms.power.value=.34*a*(.75+.5*r);for(let{mesh:t,from:i,turn:o,speed:s}of g){let c=e*s+o,l=new S(n.x+Math.sin(c)*900+(i.x-Z)*.25,-300+Math.cos(c*.7)*500,-500);v(t,i,l,190,1),t.material.uniforms.power.value=a*(.16+.55*r)}y.material.uniforms.power.value=1.5+2.6*r},dispose(){for(let e of[h,...g.map(e=>e.mesh),y,O,ee,B])e.geometry.dispose(),e.material.dispose()}}}var we=`
varying vec2 at;
void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Te=`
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
}`;function Ee(n,r){let i=(e=!1)=>{let n=new O(4,4,{type:ee,format:t,minFilter:h,magFilter:h,depthBuffer:e,samples:e?r:0,generateMipmaps:!1});return e&&(n.depthTexture=new C(4,4,p)),n},a=i(!0),s=i(),c=i(),u=i(),m=i(),g=i(),v=i(),y=[a,s,c,u,m,g,v],b=new _,x=new d(-1,1,1,-1,0,1),S=new f(new l(2,2));S.frustumCulled=!1,b.add(S);let w=(e,t)=>new o({uniforms:e,vertexShader:we,fragmentShader:`varying vec2 at;
`+t,depthTest:!1,depthWrite:!1,blending:0}),T={value:new e(1,10)},E={value:new e(500,.03)},D={value:1},k=w({image:{value:a.texture},depth:{value:a.depthTexture},range:T,focus:E,step_:{value:new e}},`uniform sampler2D image; uniform sampler2D depth; uniform vec2 step_;
${Te}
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
}`),A=w({image:{value:s.texture},shape:D},`uniform sampler2D image; uniform float shape;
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
}`),j=w({image:{value:c.texture}},`uniform sampler2D image;
void main() {
  vec3 c = texture2D(image, at).rgb;
  float top = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(min(c * smoothstep(0.75, 2.2, top), vec3(9.0)), 1.0);
}`),M=w({image:{value:null},way:{value:new e}},`uniform sampler2D image; uniform vec2 way;
void main() {
  vec3 sum = texture2D(image, at).rgb * 0.1964;
  sum += (texture2D(image, at + way * 1.4117).rgb + texture2D(image, at - way * 1.4117).rgb) * 0.2969;
  sum += (texture2D(image, at + way * 3.2941).rgb + texture2D(image, at - way * 3.2941).rgb) * 0.0945;
  sum += (texture2D(image, at + way * 5.1765).rgb + texture2D(image, at - way * 5.1765).rgb) * 0.0104;
  gl_FragColor = vec4(sum, 1.0);
}`),N=w({image:{value:a.texture},depth:{value:a.depthTexture},soft:{value:c.texture},glow:{value:u.texture},wide:{value:g.texture},range:T,focus:E,shape:D,time:{value:0},light:{value:1},scan:{value:-1}},`uniform sampler2D image; uniform sampler2D depth; uniform sampler2D soft; uniform sampler2D glow; uniform sampler2D wide;
uniform float shape; uniform float time; uniform float light; uniform float scan;
${Te}
float chance(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + time * 3.7) * 43758.5453); }
void main() {
  vec4 s = texture2D(soft, at) * 0.25;
  vec2 one = 1.5 / vec2(textureSize(soft, 0));
  for (int i = 0; i < 4; i++) s += texture2D(soft, at + one * (vec2(i & 1, i >> 1) * 2.0 - 1.0)) * 0.1875;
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
}`);function P(e,t){S.material=e,n.setRenderTarget(t),n.render(b,x)}function F(e,t){let n=M.uniforms.way.value;M.uniforms.image.value=e.texture,n.set(1/e.width,0),P(M,t),M.uniforms.image.value=t.texture,n.set(0,1/e.height),P(M,e)}return{full:a,resize(e,t){let n=(n,r)=>n.setSize(Math.max(2,Math.round(e/r)),Math.max(2,Math.round(t/r)));n(a,1),n(s,2),n(c,2),n(u,4),n(m,4),n(g,12),n(v,12),k.uniforms.step_.value.set(1/e,1/t),D.value=e/t},develop(e,t,r,i,a,o){T.value.set(e.near,e.far),E.value.set(t,r),N.uniforms.time.value=i%61,N.uniforms.light.value=a,N.uniforms.scan.value=o,P(k,s),P(A,c),P(j,u),F(u,m),S.material=M,M.uniforms.image.value=u.texture,M.uniforms.way.value.set(.6/u.width,0),n.setRenderTarget(g),n.render(b,x),F(g,v),F(g,v),P(N,null)},dispose(){for(let e of y)e.depthTexture?.dispose(),e.dispose();for(let e of[k,A,j,M,N])e.dispose();S.geometry.dispose()}}}var De=new S(-210,-330,900),Oe=.24,ke=6,Ae=2.2,je=1700;function Me(e){let t=new _;t.background=new N(131587);let n=(e,n,r,i,a,o)=>{let s=new f(new k(e,n,.1),new E({color:r}));s.position.set(i,a,o),s.lookAt(0,0,0),t.add(s)};n(3,1.2,new N(5,4.4,3.6),-3,-4,7),n(9,.25,new N(1.2,1.8,3.4),0,7,3.5),n(.4,5,new N(2.6,1.4,.8),8,-1,3),n(.4,5,new N(.7,1,2.2),-8,1,3),n(6,.2,new N(1.6,1.5,1.4),1,-8,2.4);let r=new j(e),i=r.fromScene(t,.03,.1,100);return r.dispose(),t.traverse(e=>{e instanceof f&&(e.geometry.dispose(),e.material.dispose())}),i}function Ne(e){let{renderer:t,canvas:n,world:c}=e,u=new ne(Math.min(globalThis.devicePixelRatio||1,2)),d=new _;d.background=new N(65794);let p=Me(t),m=le(p.texture,t.capabilities.getMaxAnisotropy()),h=Ce(),g=new P;d.add(g,m.group,h.group);let b=new f(new l(9e3,9e3),new o({uniforms:{rim:h.rim,kick:h.kick,power:{value:1}},vertexShader:`varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform vec3 rim; uniform vec3 kick; uniform float power; varying vec2 at;
void main() {
  vec2 a = (at - vec2(-900.0, 500.0)) / 1100.0, b = (at - vec2(1000.0, -500.0)) / 900.0;
  float board = 0.86 + 0.14 * smoothstep(0.0, 0.03, abs(fract(at.x / 180.0) - 0.5));
  gl_FragColor = vec4((rim * exp(-dot(a, a)) * 0.045 + kick * exp(-dot(b, b)) * 0.03) * power * board, 1.0);
}`}));b.position.set(893,0,-690),g.add(b);let x=new v(0xffffff,6,0,Oe,.75,0);x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.camera.near=500,x.shadow.camera.far=1500,x.shadow.bias=-6e-4,x.shadow.normalBias=1.1,x.shadow.radius=3;let C=new v(0xffffff,5,0,.6,1,0),w=new v(0xffffff,2.2,0,.6,1,0),T=new y(0xffe2c8,5913136,.4);for(let e of[x,C,w])d.add(e,e.target);d.add(T);let E=new a(30,1,30,6e3);E.up.set(0,0,1);let D=new a,k=new O(4,4,{type:ee,samples:2});m.mirror.image.value=k.texture;let A=Ee(t,4),j=null,F=[],te=null,I=null,L=!1,R=!1,B=1,V=0,H=0,U=1,W=1,ae=-1,oe=0,se=null,G={lh:null,rh:null},K=new S(881,60,20),ce=new S,q={lamp:new N(1,1,1),rim:new N(0,0,1),kick:new N(1,0,0)},J=new Float32Array(88),de=new Map;function fe(){F=j?he(j,{tall:L,calm:R,seed:B}):[],I=null}function pe(e){let t=F.find(t=>e<t.to)??F.at(-1)??null;return t&&se?{...t,...se}:t}function me({poses:e,loud:t},n){let r=new Float32Array(J.length);for(let n of[`lh`,`rh`]){let a=e[n];for(let e=0;e<5;e++){let o=a?.pressed[e]?a.pitches[e]:null,s=o===null?-1:o-21;if(!a||o===null||s<0||s>=J.length){de.delete(n+e);continue}if(r[s]=ke,de.get(n+e)===o)continue;de.set(n+e,o);let c=i.clamp((t-.25)/.65,.05,1);J[s]=Math.max(J[s],.35+.75*c);let l=a.fingers[e].joints[3];R||h.spark(l[0]*(n===`lh`?-1:1),l[1]+5,ie(o)?14:3,c)}}for(let e=0;e<J.length;e++){let t=m.states[e],i=r[e]*1.28;t.x+=(i-t.x)*(1-Math.exp(-n/(i>t.x?.01:.035)));let a=r[e]?.34:0;J[e]=a+(J[e]-a)*Math.exp(-n/(r[e]?.45:.22)),t.y=J[e]}h.columns(e=>J[e]*.8)}function Y(e,t,n,r){let a=ue[t.mood],o=1-Math.exp(-n/.9);q.lamp.lerp(new N(a.lamp),o),q.rim.lerp(new N(a.rim),o),q.kick.lerp(new N(a.kick),o),oe+=(e.loud-oe)*(1-Math.exp(-n/(e.loud>oe?.09:.6)));let s=i.clamp((oe-.3)/.6,0,1);h.lampColour.value.copy(q.lamp),h.rim.value.copy(q.rim),h.kick.value.copy(q.kick),m.glow.value.copy(q.kick).lerp(q.lamp,.45);let c=new S,l=0;for(let n of[`lh`,`rh`]){let r=e.poses[n];!r||t.subject!==`both`&&t.subject!==n&&e.poses[t.subject]||(c.add(new S(r.palm[0]*(n===`lh`?-1:1),55,20)),l++)}l?c.divideScalar(l):c.copy(K);let u=5.5;for(let e of[`x`,`y`,`z`]){let t=K[e]-c[e],r=(ce[e]+u*t)*n,i=Math.exp(-5.5*n);ce[e]=(ce[e]-u*r)*i,K[e]=c[e]+(t+r)*i}let d=G.lh!==null&&G.rh!==null?Math.abs(G.rh.x-G.lh.x):0;x.position.copy(K).add(De),x.target.position.copy(K),x.angle=i.clamp(Math.atan((d/2+190)/De.length()),Oe,.5),x.color.copy(q.lamp),x.intensity=(2.9+1*s)*r,C.position.set(K.x+380,860,265),C.target.position.copy(K),C.color.copy(q.rim),C.intensity=(2+3.6*s)*r,w.position.set(K.x-900,-160,210),w.target.position.copy(K),w.color.copy(q.kick),w.intensity=(.35+.6*s)*r,T.intensity=.42*r,h.middle.value.copy(K),h.step(V,x.position,K,s*r,{crane:1,wide:1,sky:.25,pov:.6,front:.5,profile:.8,close:.45,macro:.4,slider:.6}[t.kind]*r),b.material.uniforms.power.value=r}function _e(e){let{eye:t,at:n,fov:r}=e;if(E.position.set(...t),!R){let e=Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])*.0035;E.position.x+=e*(Math.sin(V*.9)+.5*Math.sin(V*2.3+1)),E.position.z+=e*(Math.sin(V*1.1+2)+.4*Math.sin(V*2.9))}E.fov=r,E.aspect=U/W,E.lookAt(...n),E.rotateZ(e.roll*i.DEG2RAD);let a=E.position.distanceTo(new S(...n));return E.near=Math.max(20,a*.12),E.far=a+6e3,E.updateProjectionMatrix(),E.updateMatrixWorld(),a}function X(e,t,n,r){let a=t=>{let n=e[t];if(!n)return null;let[r,i,a]=n.fingers[1].joints[1];return E.position.distanceTo(new S(t===`lh`?-r:r,i,a))};if(t.subject!==`both`)return a(t.subject)??r;let[o,s]=[a(`lh`),a(`rh`)];if(o===null||s===null)return o??s??r;if(Math.abs(o-s)<r*.12)return(o+s)/2;let c=t.way>0?i.smoothstep(n,.4,.6):1-i.smoothstep(n,.4,.6);return i.lerp(Math.min(o,s),Math.max(o,s),c)}let Z=new s,Q=new M,$=new M;function ye(){let e=z+4;if(m.mirror.strength.value=0,m.back.visible=h.columnsMesh.visible=E.position.y<e,u.ratio<1.5&&globalThis.devicePixelRatio>1||!m.back.visible)return;let n=t=>t.setY(2*e-t.y);D.position.copy(n(E.position.clone()));let r=new S(0,0,-1).applyQuaternion(E.quaternion).add(E.position);D.up.set(0,1,0).applyQuaternion(E.quaternion),D.up.y*=-1,D.lookAt(n(r)),D.near=E.near,D.far=E.far,D.updateMatrixWorld(),D.projectionMatrix.copy(E.projectionMatrix),m.mirror.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(D.projectionMatrix).multiply(D.matrixWorldInverse),Z.setFromNormalAndCoplanarPoint(new S(0,-1,0),new S(0,e-.5,0)),Z.applyMatrix4(D.matrixWorldInverse),Q.set(Z.normal.x,Z.normal.y,Z.normal.z,Z.constant);let i=D.projectionMatrix.elements;$.set((Math.sign(Q.x)+i[8])/i[0],(Math.sign(Q.y)+i[9])/i[5],-1,(1+i[10])/i[14]),Q.multiplyScalar(2/Q.dot($)),[i[2],i[6],i[10],i[14]]=[Q.x,Q.y,Q.z+1,Q.w],m.face.visible=!1,h.group.visible=!1,t.setRenderTarget(k),t.clear(),t.render(d,D),m.face.visible=!0,h.group.visible=!0,m.mirror.strength.value=1}let be=!1;function xe(n){!be&&(n.lh||n.rh)&&(be=!0,t.shadowMap.needsUpdate=!0,t.setRenderTarget(A.full),e.xray(1,0),t.render(d,E),e.inside(n,1,0,E),e.xray(0,null))}function Se(e,n){if(e===U&&n===W&&ae===u.version)return;let r=L;[U,W,ae]=[Math.max(1,e),Math.max(1,n),u.version],L=W>U;let i=Math.min(u.ratio,Math.sqrt(26e5/(U*W)));t.setPixelRatio(i),t.setSize(U,W,!1);let[a,o]=[Math.round(U*i),Math.round(W*i)];A.resize(a,o),k.setSize(Math.round(a*.5),Math.round(o*.5)),h.pixels.value=o,L!==r&&fe()}return{resize:Se,enter(e){e.prepend(n),d.add(c),c.matrix.copy(new r),c.traverse(e=>{e instanceof f&&(e.castShadow=e.receiveShadow=!0)}),t.setClearColor(0,1),t.toneMapping=0,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=1,re.value.set(-150,-285),U=0,H=0,I=null},leave(){re.value.set(-1e6,-2e6),t.shadowMap.enabled=!1,t.shadowMap.autoUpdate=!0,t.setRenderTarget(null),t.setClearColor(0,0),e.xray(0,null)},begin(e,t){j=e,{calm:R,seed:B}=t,te=ge(e.events),H=0,J.fill(0),fe()},follow(e){e!==j&&(j=e,te=ge(e.events),fe())},get shots(){return F},get shot(){return I},force(e){se=e,I=null},draw(n){if(!j||!te)return;let r=Math.min(n.dt,.1);V+=r,n.playing&&u.tick(n.dt*1e3),ae!==u.version&&Se(U,W);let a=pe(n.t);if(!a)return;let o=!I||a.from!==I.from;for(let e of[`lh`,`rh`]){let t=n.poses[e]?te(e,n.t+250):null,a=G[e],s=!t||!a||o||Math.abs(t.x-a.x)>500?1:1-Math.exp(-r/.35);G[e]=t&&{x:i.lerp(a?.x??t.x,t.x,s),spread:i.lerp(a?.spread??t.spread,t.spread,s*.4+(s===1?.6:0))}}if(o){let e=ue[a.mood];I&&I.mood===a.mood||(q.lamp.set(e.lamp),q.rim.set(e.rim),q.kick.set(e.kick));let t=[G.lh,G.rh].flatMap(e=>e?[e.x]:[]);!I&&t.length&&K.set(t.reduce((e,t)=>e+t)/t.length,55,20)}I=a,H=Math.min(1,H+r/Ae);let s=F.at(-1).to-n.t,c=i.smoothstep(s,0,je),l=i.smoothstep(H,0,1);me(n,r),Y(n,a,r,l);let f=se?.u??i.clamp((n.t-a.from)/(a.to-a.from),0,1),p=ve(a,f,G,U/W),m=_e(p),h=X(n.poses,a,f,m);e.pose(n.poses);let g=a.xray?i.smoothstep(f,.12,.4)-i.smoothstep(f,.72,.95):0,_=A.full.width*(1-g)-1;xe(n.poses),e.xray(+(g>0),g>0?_:null),t.shadowMap.needsUpdate=!0,ye(),t.setRenderTarget(A.full),t.clear(),t.render(d,E),g>0&&e.inside(n.poses,1,_,E);let v=Math.min(1,l*1.4)*c,y=g>0&&g<1?1-g:-1;A.develop(E,h,g>0?0:.055*p.blur,V,v,y)},dispose(){m.group.traverse(e=>{e instanceof f&&e.geometry.dispose()}),h.dispose(),A.dispose(),p.dispose(),k.dispose()}}}export{Ne as createFilm};