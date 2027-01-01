import{A as e,E as t,Q as n,T as r,b as i,c as a,d as o,g as s,it as c,k as l,q as u,rt as d,s as f}from"./three.module-C14-Kzjs.js";import{a as p,t as m}from"./body-TeJPFQCo.js";var h={value:new d(0,-1e6)},g={rh:{value:new d(-1e6,-2e6)},lh:{value:new d(-1e6,-2e6)}},_=new o(.2,.85,1),v=new o(1,.42,.1),y=new o(.5,.88,1),b={lift:{value:_.clone()},press:{value:v.clone()},edge:{value:y.clone()},power:{value:1},tint:{value:0}};function x(){b.lift.value.copy(_),b.press.value.copy(v),b.edge.value.copy(y),b.power.value=1,b.tint.value=0}var S=`
uniform vec2 xray;
uniform vec3 innerEdge;
uniform float innerPower;
uniform float innerTint;
float seenThrough() { return xray.x * smoothstep(xray.y - 1.0, xray.y + 1.0, gl_FragCoord.x); }
`,C=`${S}
uniform vec2 darkness;
varying float vBack;
float seen() { return seenThrough() * smoothstep(darkness.y, darkness.x, vBack); }
`,w={xray:h,innerEdge:b.edge,innerPower:b.power,innerTint:b.tint},T=(e,t)=>`
{
  float through = seenThrough();
  float turned = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  turned *= turned;
  vec3 pane = mix(innerEdge * vec3(0.04, 0.08, 0.13), innerEdge * innerPower, turned);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, pane, through * 0.94);
  gl_FragColor.a = mix(gl_FragColor.a, mix(${e.toFixed(2)}, ${t.toFixed(2)}, turned), through);
}
`,E=[`index`,`middle`,`ring`,`pinky`],D=[[8,7,5.6],[7.2,5.6,4.4],[7.4,5.8,4.5],[6.9,5.4,4.3],[5.9,4.6,3.8]],O=[[-13,12,0,6.5],[-4,11,1,6.5],[6,10,1,6],[14,11,-1,5.2],[-17,24,-1,6.2],[-8,24,1,6],[2,25,2,7],[13,24,0,6.6]],k=11,A=44,j=10,M=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],N=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],P=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],F=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},I=(e,t,n)=>N(e,M(t,e),n),L=(e,t)=>{let n=new c(...t).applyMatrix4(e);return[n.x,n.y,n.z]},R=`
varying vec3 vTurn;
varying vec3 vEye;
`,z={transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205};function B(e){return new u({...z,uniforms:{...w,darkness:e},vertexShader:`${R}
varying float vBack;
void main() {
  mat3 m = mat3(instanceMatrix);
  vec3 n = m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])));
  vTurn = normalize(normalMatrix * n);
  vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vEye = -p.xyz;
  vBack = (modelMatrix * instanceMatrix * vec4(position, 1.0)).y;
  gl_Position = projectionMatrix * p;
}`,fragmentShader:`${C}${R}
void main() {
  vec3 n = normalize(vTurn);
  float lit = 0.42 + 0.58 * clamp(dot(n, normalize(vec3(-0.4, 0.5, 0.8))), 0.0, 1.0);
  float rim = 1.0 - abs(dot(n, normalize(vEye)));
  vec3 c = mix(vec3(0.98, 0.95, 0.86), innerEdge, innerTint) * lit + innerEdge * vec3(0.5, 0.68, 0.8) * innerPower * rim * rim * (0.7 + innerTint);
  float a = seen() * 0.96;
  gl_FragColor = vec4(min(c, 1.0) * a, a);
}`})}function V(e,t,n){return new u({...z,depthWrite:!t,uniforms:{...w,darkness:n,heat:e,lift:b.lift,press:b.press},vertexShader:`${R}
varying float vBack;
uniform float heat[${k}];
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
}`,fragmentShader:`${C}${R}
varying float vHeat;
varying float vPress;
uniform vec3 lift;
uniform vec3 press;
void main() {
  float face = abs(dot(normalize(vTurn), normalize(vEye)));
  vec3 hot = mix(lift, press, vPress) * innerPower;
  float a = seen();
  ${t?`gl_FragColor = vec4(hot * vHeat * face * face * 0.95 * a, 0.0);`:`vec3 calm = mix(vec3(0.27, 0.33, 0.42), vec3(0.46, 0.20, 0.18), vPress);
  calm = mix(calm, mix(lift, press, vPress) * 0.5, innerTint);
  vec3 c = mix(calm, hot, vHeat) * (0.55 + 0.45 * face) + vec3(1.0) * vHeat * vHeat * face * 0.35;
  a *= mix(0.55, 0.95, vHeat);
  gl_FragColor = vec4(min(c, 1.0) * a, a);`}
}`})}function H(e){return new u({...z,depthTest:!1,depthWrite:!1,uniforms:{...w,darkness:e},vertexShader:`${R}
varying float vBack;
void main() {
  vTurn = normalize(normalMatrix * normal);
  vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vEye = -p.xyz;
  vBack = (modelMatrix * instanceMatrix * vec4(position, 1.0)).y;
  gl_Position = projectionMatrix * p;
}`,fragmentShader:`${C}${R}
void main() {
  float face = abs(dot(normalize(vTurn), normalize(vEye)));
  gl_FragColor = vec4(vec3(1.0, 0.80, 0.42) * face * face * face * 0.9 * seen(), 0.0);
}`})}function U(e,t,n){let r=n*(e.length-1),i=Math.min(e.length-2,Math.floor(r)),a=r-i,o=(e,t)=>e[Math.max(0,Math.min(e.length-1,t))],s=(e,t,n,r)=>.5*(2*t+(n-e)*a+(2*e-5*t+4*n-r)*a*a+(3*t-e-3*n+r)*a*a*a),[c,l,u,d]=[i-1,i,i+1,i+2].map(t=>o(e,t)),f=a*a*(3-2*a);return[[0,1,2].map(e=>s(c[e],l[e],u[e],d[e])),t[i]+(t[i+1]-t[i])*f]}var W=()=>{let e=[[0,0],[.72,.004],[1,.05],[.9,.12],[.62,.25],[.5,.48],[.54,.7],[.76,.86],[.86,.94],[.66,.99],[0,1]].map(([e,t])=>new d(e,t));return new t(e,14).rotateZ(-Math.PI/2)};function G(t,o){let u=e=>t[e].map(e=>e*1e3*m),d=new i;d.matrixAutoUpdate=!1,o&&d.matrix.makeScale(-1,1,1);let h=o?g.lh:g.rh,_=B(h),v=new r(W(),_,22),y=new r(new n(1,14,10),_,O.length),b=new r(new n(1,20,14),H(h),5),x=484*j,S=new f(new Float32Array(x*3),3).setUsage(s),C=new f(new Float32Array(x*3),3).setUsage(s),w=new Float32Array(x).map((e,t)=>Math.floor(t/440)),T=[];for(let e=0;e<k;e++)for(let t=0;t<43;t++)for(let n=0;n<j;n++){let r=(e*A+t)*j,[i,a]=[r+n,r+(n+1)%j];T.push(i,a,i+j,a,a+j,i+j)}let R=new a;R.setAttribute(`position`,S),R.setAttribute(`normal`,C),R.setAttribute(`cord`,new f(w,1)),R.setIndex(T);let z={value:new Float32Array(k)},G=new e(R,V(z,!1,h)),K=new e(R,V(z,!0,h));G.renderOrder=1,K.renderOrder=2,b.renderOrder=3;for(let e of[v,y,G,K,b])e.frustumCulled=!1,e.matrixAutoUpdate=!1,d.add(e);let q=new l;function J(e,t,n,r,i){let a=M(n,t),o=F(M(i,F(a).map(e=>e*(i[0]*a[0]+i[1]*a[1]+i[2]*a[2])))),s=Math.hypot(...a)||1,l=F(a),u=F(P(i,l)),d=Number.isFinite(o[0])?P(l,u):i;q.makeBasis(new c(...a.map(e=>e*.97)),new c(...u.map(e=>e*r)),new c(...d.map(e=>e*r*.86))),q.setPosition(t[0]+l[0]*s*.015,t[1]+l[1]*s*.015,t[2]+l[2]*s*.015),v.setMatrixAt(e,q)}function Y(e,t,n){let r=[0,0,1];for(let i=0;i<A;i++){let a=i/43,[o,s]=U(t,n,a),[c]=U(t,n,Math.min(1,a+.004)),[l]=U(t,n,Math.max(0,a-.004)),u=F(M(c,l)),d=F(P(r,u));r=P(u,d);for(let t=0;t<j;t++){let n=t/j*2*Math.PI,a=N(d.map(e=>e*Math.cos(n)),r,Math.sin(n)),c=(e*A+i)*j+t;C.setXYZ(c,...a),S.setXYZ(c,...N(o,a,s))}}}let X=E.map(e=>{let[t,n,r]=u(`${e}-finger-metacarpal`);return[p[0]+(t-p[0]-6)*1.25+4,n,r]});function Z(e,t,n){let r=t.elements,i=F([r[8],r[9],r[10]]),a=F([n.elements[8],n.elements[9],n.elements[10]]),o=(e,t,r)=>L(n,[p[0]+e,p[1]-t,p[2]+r]),s=(e,n,r)=>L(t,[p[0]+e,p[1]+n,p[2]+r]);e.fingers.forEach((n,r)=>{let a=n.joints,c=[0,1,2].map(e=>F(M(a[e+1],a[e]))).map(e=>F(P(n.hinge,e)));for(let e=0;e<3;e++)J(r*3+e,a[e],e<2?a[e+1]:I(a[2],a[3],.88),D[r][e],c[e]);r&&J(15+r-1,L(t,X[r-1]),a[0],D[r][0]*1.08,i);let{lift:l,press:u}=e.effort[r],[d,f]=[l**.75,u**.55];z.value[r]=d,z.value[5+r]=f;let p=e=>F(N(c[e-1],c[e])),m=D[r],h=r?(r-2.5)*6.5:-17,g=e=>5.6*(1+.22*e),_=r?c[0]:F(N(c[0],i));Y(r,[o(h*1.5,205,12),o(h*1.7,150,17),o(h*1.4,88,15),o(h,24,13),s(h,8,12),r?N(I(L(t,X[r-1]),a[0],.5),i,7):N(a[0],_,8),N(r?a[0]:I(a[0],a[1],.5),_,m[0]+1.5),N(a[1],p(1),m[1]+1),N(a[2],p(2),m[2]+.6),N(I(a[2],a[3],.3),c[2],m[2]*.7)],[1.2,g(d),4.5,1.6,1.6,1.7,1.8,1.4,1.1,.7]),Y(5+r,[o(h*1.3,212,-14),o(h*1.5,150,-20),o(h*1.2,85,-17),o(h*.6,22,-11),s(h*.5,10,-10),r?N(I(L(t,X[r-1]),a[0],.55),i,-11):N(a[0],c[0],-9),N(r?a[0]:I(a[0],a[1],.5),c[0],-(m[0]+2)),N(a[1],p(1),-(m[1]+1.4)),N(a[2],p(2),-(m[2]+1)),N(I(a[2],a[3],.35),c[2],-m[2]*.75)],[1.2,g(f)*1.1,5,1.9,1.9,1.9,2,1.6,1.3,.8]);let v=e.push[r]?3+Math.min(12,e.push[r]*1.1):0;b.setMatrixAt(r,q.makeScale(v,v,v).setPosition(...a[3]))});let c=e.fingers[0].joints;z.value[10]=z.value[5];let u=s(2,16,-9);Y(10,[u,N(I(u,c[1],.35),i,-5),N(I(u,c[1],.7),i,-4),I(c[1],c[2],.15)],[2,9*(1+.2*z.value[10]),7.5,1.6]),J(19,o(-8,250,2),o(-9,1,0),9.5,a),J(20,o(9,258,0),o(12,4,1),7.5,a),J(21,o(0,266,-2),e.arm.shoulder,12.5,a),O.forEach(([e,n,r,i],a)=>{q.copy(t).multiply(new l().makeTranslation(p[0]+e*1.2,p[1]+n,p[2]-2+r)),y.setMatrixAt(a,q.multiply(new l().makeScale(i,i*.95,i*.8)))});for(let e of[v,y,b])e.instanceMatrix.needsUpdate=!0;S.needsUpdate=C.needsUpdate=!0}return{group:d,pose:Z}}export{b as a,w as c,T as i,G as n,x as o,g as r,h as s,S as t};