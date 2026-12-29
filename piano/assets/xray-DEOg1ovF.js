import{$ as e,C as t,D as n,G as r,O as i,Y as a,c as o,et as s,h as c,s as l,v as u,w as d}from"./three.module-BZ9Bo37E.js";import{a as f,t as p}from"./body-yqKM_ccA.js";var m={value:new e(0,-1e6)},h={value:new e(-1e6,-2e6)},g=`
uniform vec2 xray;
float seenThrough() { return xray.x * smoothstep(xray.y - 1.0, xray.y + 1.0, gl_FragCoord.x); }
`,_=`${g}
uniform vec2 darkness;
varying float vBack;
float seen() { return seenThrough() * smoothstep(darkness.y, darkness.x, vBack); }
`,v=(e,t)=>`
{
  float through = seenThrough();
  float turned = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  turned *= turned;
  vec3 pane = mix(vec3(0.02, 0.07, 0.13), vec3(0.50, 0.88, 1.0), turned);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, pane, through * 0.94);
  gl_FragColor.a = mix(gl_FragColor.a, mix(${e.toFixed(2)}, ${t.toFixed(2)}, turned), through);
}
`,y=[`index`,`middle`,`ring`,`pinky`],b=[[8,7,5.6],[7.2,5.6,4.4],[7.4,5.8,4.5],[6.9,5.4,4.3],[5.9,4.6,3.8]],x=[[-13,12,0,6.5],[-4,11,1,6.5],[6,10,1,6],[14,11,-1,5.2],[-17,24,-1,6.2],[-8,24,1,6],[2,25,2,7],[13,24,0,6.6]],S=11,C=44,w=10,T=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],E=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],D=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],O=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},k=(e,t,n)=>E(e,T(t,e),n),A=(e,t)=>{let n=new s(...t).applyMatrix4(e);return[n.x,n.y,n.z]},j=`
varying vec3 vTurn;
varying vec3 vEye;
`,M={transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205};function N(){return new r({...M,uniforms:{xray:m,darkness:h},vertexShader:`${j}
varying float vBack;
void main() {
  mat3 m = mat3(instanceMatrix);
  vec3 n = m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])));
  vTurn = normalize(normalMatrix * n);
  vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vEye = -p.xyz;
  vBack = (modelMatrix * instanceMatrix * vec4(position, 1.0)).y;
  gl_Position = projectionMatrix * p;
}`,fragmentShader:`${_}${j}
void main() {
  vec3 n = normalize(vTurn);
  float lit = 0.42 + 0.58 * clamp(dot(n, normalize(vec3(-0.4, 0.5, 0.8))), 0.0, 1.0);
  float rim = 1.0 - abs(dot(n, normalize(vEye)));
  vec3 c = vec3(0.98, 0.95, 0.86) * lit + vec3(0.25, 0.6, 0.8) * rim * rim * 0.7;
  float a = seen() * 0.96;
  gl_FragColor = vec4(min(c, 1.0) * a, a);
}`})}function P(e,t){return new r({...M,depthWrite:!t,uniforms:{xray:m,darkness:h,heat:e},vertexShader:`${j}
varying float vBack;
uniform float heat[${S}];
attribute float cord;
varying float vHeat;
varying float vPress;
void main() {
  int i = int(cord + 0.5);
  vHeat = heat[i];
  vPress = step(4.5, cord);
  vTurn = normalize(normalMatrix * normal);
  vec4 p = modelViewMatrix * vec4(position${t?` + normal * (2.0 + 5.0 * vHeat)`:``}, 1.0);
  vEye = -p.xyz;
  vBack = (modelMatrix * vec4(position, 1.0)).y;
  gl_Position = projectionMatrix * p;
}`,fragmentShader:`${_}${j}
varying float vHeat;
varying float vPress;
void main() {
  float face = abs(dot(normalize(vTurn), normalize(vEye)));
  vec3 hot = mix(vec3(0.20, 0.85, 1.0), vec3(1.0, 0.42, 0.10), vPress);
  float a = seen();
  ${t?`gl_FragColor = vec4(hot * vHeat * face * face * 0.95 * a, 0.0);`:`vec3 calm = mix(vec3(0.27, 0.33, 0.42), vec3(0.46, 0.20, 0.18), vPress);
  vec3 c = mix(calm, hot, vHeat) * (0.55 + 0.45 * face) + vec3(1.0) * vHeat * vHeat * face * 0.35;
  a *= mix(0.55, 0.95, vHeat);
  gl_FragColor = vec4(min(c, 1.0) * a, a);`}
}`})}function F(){return new r({...M,depthTest:!1,depthWrite:!1,uniforms:{xray:m,darkness:h},vertexShader:`${j}
varying float vBack;
void main() {
  vTurn = normalize(normalMatrix * normal);
  vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vEye = -p.xyz;
  vBack = (modelMatrix * instanceMatrix * vec4(position, 1.0)).y;
  gl_Position = projectionMatrix * p;
}`,fragmentShader:`${_}${j}
void main() {
  float face = abs(dot(normalize(vTurn), normalize(vEye)));
  gl_FragColor = vec4(vec3(1.0, 0.80, 0.42) * face * face * face * 0.9 * seen(), 0.0);
}`})}function I(e,t,n){let r=n*(e.length-1),i=Math.min(e.length-2,Math.floor(r)),a=r-i,o=(e,t)=>e[Math.max(0,Math.min(e.length-1,t))],s=(e,t,n,r)=>.5*(2*t+(n-e)*a+(2*e-5*t+4*n-r)*a*a+(3*t-e-3*n+r)*a*a*a),[c,l,u,d]=[i-1,i,i+1,i+2].map(t=>o(e,t)),f=a*a*(3-2*a);return[[0,1,2].map(e=>s(c[e],l[e],u[e],d[e])),t[i]+(t[i+1]-t[i])*f]}var L=()=>{let t=[[0,0],[.72,.004],[1,.05],[.9,.12],[.62,.25],[.5,.48],[.54,.7],[.76,.86],[.86,.94],[.66,.99],[0,1]].map(([t,n])=>new e(t,n));return new d(t,14).rotateZ(-Math.PI/2)};function R(e,r){let d=t=>e[t].map(e=>e*1e3*p),m=new u;m.matrixAutoUpdate=!1,r&&m.matrix.makeScale(-1,1,1);let h=N(),g=new t(L(),h,22),_=new t(new a(1,14,10),h,x.length),v=new t(new a(1,20,14),F(),5),j=484*w,M=new l(new Float32Array(j*3),3).setUsage(c),R=new l(new Float32Array(j*3),3).setUsage(c),z=new Float32Array(j).map((e,t)=>Math.floor(t/440)),B=[];for(let e=0;e<S;e++)for(let t=0;t<43;t++)for(let n=0;n<w;n++){let r=(e*C+t)*w,[i,a]=[r+n,r+(n+1)%w];B.push(i,a,i+w,a,a+w,i+w)}let V=new o;V.setAttribute(`position`,M),V.setAttribute(`normal`,R),V.setAttribute(`cord`,new l(z,1)),V.setIndex(B);let H={value:new Float32Array(S)},U=new i(V,P(H,!1)),W=new i(V,P(H,!0));U.renderOrder=1,W.renderOrder=2,v.renderOrder=3;for(let e of[g,_,U,W,v])e.frustumCulled=!1,e.matrixAutoUpdate=!1,m.add(e);let G=new n;function K(e,t,n,r,i){let a=T(n,t),o=O(T(i,O(a).map(e=>e*(i[0]*a[0]+i[1]*a[1]+i[2]*a[2])))),c=Math.hypot(...a)||1,l=O(a),u=O(D(i,l)),d=Number.isFinite(o[0])?D(l,u):i;G.makeBasis(new s(...a.map(e=>e*.97)),new s(...u.map(e=>e*r)),new s(...d.map(e=>e*r*.86))),G.setPosition(t[0]+l[0]*c*.015,t[1]+l[1]*c*.015,t[2]+l[2]*c*.015),g.setMatrixAt(e,G)}function q(e,t,n){let r=[0,0,1];for(let i=0;i<C;i++){let a=i/43,[o,s]=I(t,n,a),[c]=I(t,n,Math.min(1,a+.004)),[l]=I(t,n,Math.max(0,a-.004)),u=O(T(c,l)),d=O(D(r,u));r=D(u,d);for(let t=0;t<w;t++){let n=t/w*2*Math.PI,a=E(d.map(e=>e*Math.cos(n)),r,Math.sin(n)),c=(e*C+i)*w+t;R.setXYZ(c,...a),M.setXYZ(c,...E(o,a,s))}}}let J=y.map(e=>{let[t,n,r]=d(`${e}-finger-metacarpal`);return[f[0]+(t-f[0]-6)*1.25+4,n,r]});function Y(e,t,r){let i=t.elements,a=O([i[8],i[9],i[10]]),o=O([r.elements[8],r.elements[9],r.elements[10]]),s=(e,t,n)=>A(r,[f[0]+e,f[1]-t,f[2]+n]),c=(e,n,r)=>A(t,[f[0]+e,f[1]+n,f[2]+r]);e.fingers.forEach((n,r)=>{let i=n.joints,o=[0,1,2].map(e=>O(T(i[e+1],i[e]))).map(e=>O(D(n.hinge,e)));for(let e=0;e<3;e++)K(r*3+e,i[e],e<2?i[e+1]:k(i[2],i[3],.88),b[r][e],o[e]);r&&K(15+r-1,A(t,J[r-1]),i[0],b[r][0]*1.08,a);let{lift:l,press:u}=e.effort[r],[d,f]=[l**.75,u**.55];H.value[r]=d,H.value[5+r]=f;let p=e=>O(E(o[e-1],o[e])),m=b[r],h=r?(r-2.5)*6.5:-17,g=e=>5.6*(1+.22*e),_=r?o[0]:O(E(o[0],a));q(r,[s(h*1.5,205,12),s(h*1.7,150,17),s(h*1.4,88,15),s(h,24,13),c(h,8,12),r?E(k(A(t,J[r-1]),i[0],.5),a,7):E(i[0],_,8),E(r?i[0]:k(i[0],i[1],.5),_,m[0]+1.5),E(i[1],p(1),m[1]+1),E(i[2],p(2),m[2]+.6),E(k(i[2],i[3],.3),o[2],m[2]*.7)],[1.2,g(d),4.5,1.6,1.6,1.7,1.8,1.4,1.1,.7]),q(5+r,[s(h*1.3,212,-14),s(h*1.5,150,-20),s(h*1.2,85,-17),s(h*.6,22,-11),c(h*.5,10,-10),r?E(k(A(t,J[r-1]),i[0],.55),a,-11):E(i[0],o[0],-9),E(r?i[0]:k(i[0],i[1],.5),o[0],-(m[0]+2)),E(i[1],p(1),-(m[1]+1.4)),E(i[2],p(2),-(m[2]+1)),E(k(i[2],i[3],.35),o[2],-m[2]*.75)],[1.2,g(f)*1.1,5,1.9,1.9,1.9,2,1.6,1.3,.8]);let y=e.push[r]?3+Math.min(12,e.push[r]*1.1):0;v.setMatrixAt(r,G.makeScale(y,y,y).setPosition(...i[3]))});let l=e.fingers[0].joints;H.value[10]=H.value[5];let u=c(2,16,-9);q(10,[u,E(k(u,l[1],.35),a,-5),E(k(u,l[1],.7),a,-4),k(l[1],l[2],.15)],[2,9*(1+.2*H.value[10]),7.5,1.6]),K(19,s(-8,250,2),s(-9,1,0),9.5,o),K(20,s(9,258,0),s(12,4,1),7.5,o),K(21,s(0,266,-2),e.arm.shoulder,12.5,o),x.forEach(([e,r,i,a],o)=>{G.copy(t).multiply(new n().makeTranslation(f[0]+e*1.2,f[1]+r,f[2]-2+i)),_.setMatrixAt(o,G.multiply(new n().makeScale(a,a*.95,a*.8)))});for(let e of[g,_,v])e.instanceMatrix.needsUpdate=!0;M.needsUpdate=R.needsUpdate=!0}return{group:m,pose:Y}}export{m as a,v as i,R as n,h as r,g as t};