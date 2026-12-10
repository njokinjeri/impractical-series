var N=Object.defineProperty;var c=(t,o)=>N(t,"name",{value:o,configurable:!0});import"./modulepreload-polyfill-BdX5DvLD.js";import{B as G,q as k,V as x,W as X,S as O,dh as I,P as Y,db as Z,s as D,t as j,e as q,bz as $}from"./three.module-DpEHcQvs.js";import{E as Q,R as J,U as K}from"./UnrealBloomPass-CpPdkSpW.js";const T=Math.PI/180,H=typeof window<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,F=typeof window<"u"&&matchMedia("(pointer:coarse)").matches,M=F?.32:1,V=Object.freeze({fan:118,featLen:5.6,tailLen:6,flapSpeed:H?0:.5,glow:.3,emberDrift:1,palette:"cold"}),ee=[["fan","Wing spread",40,150,1],["featLen","Feather length",2.5,7.5,.01],["tailLen","Tail length",4,8,.05],["flapSpeed","Flap speed",0,3,.05],["glow","Glow",0,1.5,.05],["emberDrift","Ember drift",0,2.5,.05]];function te(){return{...V}}c(te,"createInitialParameters");function ae(){const t={t:[],u:[],s:[],side:[],r:[]},o=c((l,e,i,r)=>{t.t.push(l),t.u.push(e),t.s.push(i),t.side.push(r),t.r.push(Math.random(),Math.random(),Math.random(),Math.random())},"pushParticle"),u=70,f=Math.round(560*M),a=3;for(const l of[1,-1])for(let e=0;e<u;e++){const i=.14+.86*(e+.5)/u;for(let r=0;r<a;r++)for(let y=0;y<f;y++)o(0,i,Math.pow(Math.random(),1.25),l)}const d=Math.round(3e4*M);for(let l=0;l<d;l++){const e=Math.random()<.12?.88+.12*Math.random():.88*Math.random();o(1,e,0,1)}const h=48,m=Math.round(800*M);for(let l=0;l<h;l++)for(let e=0;e<m;e++)o(2,(l+.5)/h,Math.random(),1);const v=Math.round(5500*M);for(let l=0;l<v;l++){const e=Math.random()<.3?Math.random()*.3:.3+.7*((Math.floor(Math.random()*6)+.5)/6);o(3,e,Math.random(),1)}const p=Math.round(13500*M);for(let l=0;l<p;l++)o(4,0,0,1);return{attributes:t,particleCount:t.t.length}}c(ae,"createParticleAttributes");function A(t){return new k(Float32Array.from(t),1)}c(A,"toScalarAttribute");function ne(){const{attributes:t,particleCount:o}=ae(),u=new G;return u.setAttribute("position",new k(new Float32Array(o*3),3)),u.setAttribute("aT",A(t.t)),u.setAttribute("aU",A(t.u)),u.setAttribute("aS",A(t.s)),u.setAttribute("aSide",A(t.side)),u.setAttribute("aR",new k(Float32Array.from(t.r),4)),{geometry:u,particleCount:o}}c(ne,"createPhoenixGeometry");function oe(t,o,u){let f=0,a=.05,d=1,h=11.5;const m=new x(0,0,0),v=new Map;let p=null,l=!1;const e=new x,i=new x,r=new x,y=c(()=>{f=0,a=.05,d=1,m.set(0,0,0)},"resetView"),b=c((s,E)=>{const g=h*d*Math.tan(o.fov*T/2)*2/window.innerHeight;o.matrixWorld.extractBasis(e,i,r),m.addScaledVector(e,-s*g).addScaledVector(i,E*g)},"panByScreenDelta");t.addEventListener("contextmenu",s=>{s.preventDefault()}),t.addEventListener("dblclick",()=>{y()}),t.addEventListener("pointerdown",s=>{t.setPointerCapture(s.pointerId),v.set(s.pointerId,{x:s.clientX,y:s.clientY,pan:s.button===2||s.shiftKey}),p=null,l=!0});const w=c(s=>{v.delete(s.pointerId),p=null},"releasePointer");return t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w),t.addEventListener("pointermove",s=>{const E=v.get(s.pointerId);if(!E)return;const g=s.clientX-E.x,R=s.clientY-E.y;if(E.x=s.clientX,E.y=s.clientY,v.size===1)E.pan?b(g,R):(f-=g*.005,a=Math.max(-1.4,Math.min(1.4,a+R*.005)));else if(v.size===2){const[C,L]=[...v.values()],S=Math.hypot(C.x-L.x,C.y-L.y),P=[(C.x+L.x)/2,(C.y+L.y)/2];p&&S>0&&(d=Math.max(.3,Math.min(2.5,d*(p.distance/S))),b(P[0]-p.midpoint[0],P[1]-p.midpoint[1])),p={distance:S,midpoint:P}}}),t.addEventListener("wheel",s=>{s.preventDefault(),d=Math.max(.3,Math.min(2.5,d*Math.exp(s.deltaY*.001))),l=!0},{passive:!1}),{update:c((s,E)=>{if(h=E,!l){const R=(s-u)/1e3;f=Math.sin(R*.15)*.35,a=.05+Math.sin(R*.09)*.06}const g=h*d;o.position.set(m.x+g*Math.sin(f)*Math.cos(a),m.y+g*Math.sin(a),m.z+g*Math.cos(f)*Math.cos(a)),o.lookAt(m)},"update"),resetView:y}}c(oe,"createCameraController");const ie=`
varying vec3 vColor;
varying float vAlpha;
varying float vAngle;
varying float vStretch;
varying float vSpark;
uniform float uLight;

void main(){
  vec2 uv=gl_PointCoord-.5;
  /* Rotate and stretch along movement vector for stylized ember streaks */
  float c=cos(vAngle), s=sin(vAngle);
  vec2 rot=vec2(c*uv.x - s*uv.y, s*uv.x + c*uv.y);
  rot.x/=vStretch;

  float d=length(rot);
  /* Subtle diamond flare for floating ambient embers */
  float diamond=(abs(rot.x)+abs(rot.y))*.72;
  float shape=mix(d, mix(d, diamond, .45), vSpark);

  if(shape>.5) discard;

  float core=smoothstep(.22, 0., shape);
  float halo=smoothstep(.5, 0., shape);
  halo*=halo;

  if(uLight > 0.5){
    /* Light mode: rich ink/ember pigment with a hot inner core and clean alpha edge */
    float a=clamp((halo*.82 + core*.45)*vAlpha, 0., 1.);
    vec3 col=mix(vColor, vColor*1.28 + vec3(.14,.05,.01), core*.65);
    gl_FragColor=vec4(col, a);
  } else {
    /* Dark mode: luminous incandescent ember with white-hot core */
    float intensity=(halo + core*.55)*vAlpha;
    vec3 col=vColor*intensity + vec3(.28,.16,.06)*core*vAlpha;
    gl_FragColor=vec4(col, 1.0);
  }
}
`,re=`
attribute float aT;
attribute float aU;
attribute float aS;
attribute float aSide;
attribute vec4 aR;

uniform float uTime,uForm,uScale,uSize,uA0,uWr,uFan,uBend,uLen,uTailLen,uPh,uLight,uEmberDrift;
uniform vec3 uC0,uC1,uC2,uC3;

varying vec3 vColor;
varying float vAlpha;
varying float vAngle;
varying float vStretch;
varying float vSpark;

float hash(float n){return fract(sin(n*127.1)*43758.5453);}

vec3 nz3(vec3 p){
  return vec3(
    sin(p.y*1.7+p.z*2.3+uTime*.7)+.5*sin(p.y*3.9-uTime*1.1),
    sin(p.z*1.9+p.x*2.1-uTime*.6)+.5*sin(p.z*4.1+uTime),
    sin(p.x*1.3+p.y*2.7+uTime*.8)+.5*sin(p.x*3.7-uTime*.9)
  );
}

vec3 ramp(float s){
  s=clamp(s,0.,1.);
  return s<.30?mix(uC0,uC1,s/.30):s<.65?mix(uC1,uC2,(s-.30)/.35):mix(uC2,uC3,(s-.65)/.35);
}

void main(){
  vec3 pos=vec3(0.);
  float heat=.5,alpha=1.,size=1.,e=1.,gain=1.;
  vAngle=aR.x*6.28318;
  vStretch=1.0;
  vSpark=0.0;

  if(aT<.5){
    /* Wings */
    float fu=clamp((aU-.14)/.86,0.,1.);
    float hh=hash(aU*100.);
    float ang=1.4835-uFan*(1.-pow(fu,.85))+uA0+(hh-.5)*.06;
    vec2 d0=vec2(cos(ang),sin(ang)),n0=vec2(-d0.y,d0.x);
    vec2 rt=vec2(.1,.58+(fu-.5)*.22);
    float len=uLen*(.5+.5*fu)*(.85+.3*hh);
    float s=aS;
    float curv=uBend*(.5+.5*fu);
    float w=.26*len*sqrt(s)*(1.-s*.85);
    float layerBias=(aR.w-.5)*.85;
    vec2 p2=rt+d0*len*s-n0*(len*s*s*curv)+n0*(aR.y-.5)*2.*w
          +n0*sin(s*5.-uPh*1.3+fu*4.)*.06*len*s+n0*layerBias*.15*len*s;
    float zpos=-.22*len*s*fu+layerBias*(.18+.25*s)*len;
    pos=vec3(p2.x*aSide,p2.y,zpos);
    pos+=nz3(pos*1.2+aSide)*(.16*s*s*len);
    heat=s*.9+.05*aR.x;
    gain=(.3+.7*s)*.85*(.6+.8*hash(aU*53.));
    alpha*=.75+.25*abs(layerBias*2.);
    vStretch=1.0+0.65*s;
    vAngle=atan(d0.y,d0.x*aSide);
  }else if(aT<1.5){
    /* Body */
    float b=aU,k=smoothstep(.55,1.,b);
    float sx=-.1*k+.07*sin(k*3.1416);
    float sy=-.15+1.4*b;
    float c1=(b-.40)/.18,c2=(b-.72)/.12,c3=(b-.97)/.05;
    float rXZ=.06+.24*exp(-c1*c1)+.15*exp(-c2*c2)+.11*exp(-c3*c3);
    float rY=rXZ*.6;
    float rZ=rXZ*1.3;
    float a=aR.x*6.2832,rr=pow(aR.y,.33);
    float zAng=aR.z*6.2832;
    pos.x=sx+cos(a)*rr*rXZ;
    pos.y=sy+(aR.y-.5)*2.*rY;
    pos.z=sin(a)*rr*rZ*sin(zAng*.5+.8);
    pos+=nz3(pos*2.)*.018;
    pos.y+=.04*k*sin(uPh-.8);
    heat=.02+.25*aR.y;size=1.2;gain=.55;
  }else if(aT<2.5){
    /* Tail */
    float phi=aU-.5;
    float Lk=uTailLen*(1.-.5*pow(abs(phi)*2.,1.5))*(.88+.24*hash(aU*57.3));
    float s=fract(aS+uTime*.05*(.6+aR.y));
    float ph=aU*3.,f=1.2*6.2832,s12=pow(s,1.2);
    float plX=(aR.x-.5)*1.2,plZ=(aR.w-.5)*1.0;
    pos.x=phi*1.9*(.05+1.6*s)+plX*s12+sin(s*f-uPh*1.4+ph)*.5*s12;
    pos.y=-.15-s*Lk;
    pos.z=cos(s*f*.8-uPh*1.4+ph)*.55*s12+plZ*s12*1.1;
    pos+=nz3(vec3(s*3.+ph,uTime*.5,aU*5.))*(.8*s*s);
    pos.x+=(aR.x-.5)*(.03+.12*s);pos.z+=(aR.w-.5)*(.03+.12*s);
    heat=.15+.85*s;
    alpha=(1.-smoothstep(.75,1.,s))*smoothstep(0.,.02,s);
    vStretch=1.0+1.1*s;
    vAngle=1.5708+phi*.45;
  }else if(aT<3.5){
    /* Head & Crest */
    vec3 hp=vec3(-.094,1.208+.04*sin(uPh-.8),0.);
    if(aU<.3){
      float t=aS;
      pos=hp+vec3(-.05-.22*t,.012-.03*t-.09*t*t,0.);
      float w=.035*(1.-t);
      pos.y+=(aR.y-.5)*w;pos.z+=(aR.w-.5)*w;
      heat=0.;size=1.2;gain=.85;
    }else{
      float id=(aU-.3)/.7,t=aS;
      pos=hp+vec3(.03+(.2+.55*id)*t,.05-.22*t*t*(.5+id)+.06*t*(1.-id),(id-.5)*.16*t+(aR.w-.5)*.08*t);
      pos+=vec3(0.,sin(t*6.-uPh*1.4+id*5.),sin(t*5.+id*3.))*.025*t;
      heat=.12+.5*t;alpha=1.-.55*t;gain=.8;
      vStretch=1.25;
    }
  }

  if(aT<3.5){
    e=clamp(uForm*1.7-aR.z*.7,0.,1.);e=e*e*(3.-2.*e);
    vec3 src=vec3((aR.x-.5)*2.2,-3.2+aR.y*1.2,(aR.w-.5)*1.4);
    src.xz+=vec2(sin(uTime+aR.x*30.),cos(uTime*1.3+aR.y*30.))*.35;
    pos=mix(src,pos,e);
  }else{
    /* Stylized Rising Embers: drifting thermal updraft with ember streaks & diamond sparks */
    float dt=uTime*uEmberDrift;
    float speed=.14+.38*aR.z;
    float ty=fract(aR.y+dt*speed*.11);
    float swirl=dt*(.55+.65*aR.z)+aR.x*18.0;
    float rad=(.45+ty*.85)*(1.0+.25*sin(dt*.8+aR.w*12.));
    pos=vec3(
      (aR.x-.5)*10.5*rad + sin(swirl)*(.35+.55*ty),
      -3.4+ty*8.8,
      (aR.w-.5)*7.5*rad + cos(swirl*.85)*(.35+.45*ty)
    );
    alpha=smoothstep(0.,.12,ty)*(1.-smoothstep(.58,1.,ty))*.92;
    heat=fract(aR.x*1.7 + ty*.45);
    /* Occasional bright larger ember fleck */
    float bigFleck=step(.84,aR.z);
    size=(.48+.42*aR.x)*(1.0+1.15*bigFleck);
    vStretch=1.35+1.45*aR.z;
    vAngle=1.5708+cos(swirl)*.35;
    vSpark=1.0;
  }

  vec4 mv=modelViewMatrix*vec4(pos,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=max(uSize*uScale*(.52+aR.x)*size*(.45+.55*e)/-mv.z,1.5);

  float tw=.72+.28*sin(uTime*(2.2+aR.z*5.5)+aR.x*40.);
  float breath=.94+.06*sin(uTime*.4);

  /* Adapt color intensity for dark additive glow vs light crisp pigment */
  float modeBoost=mix(1.38*gain, 1.05*(0.72+0.35*gain), uLight);
  vColor=ramp(heat)*tw*modeBoost*breath;
  vAlpha=alpha*(.38+.62*e)*mix(1.0, 0.88, uLight);
}
`;function se(t,o,u){const f=new X({canvas:t,antialias:!1,powerPreference:"high-performance"}),a=Math.min(window.devicePixelRatio||1,F?1.15:1.25);f.setPixelRatio(a),f.setClearColor(131329,1);const d=new O;d.fog=new I(131329,.026);const h=new Y(45,1,.1,100),m={uEmberDrift:{value:1},uTime:{value:0},uForm:{value:0},uScale:{value:800},uSize:{value:.0145},uA0:{value:0},uWr:{value:0},uFan:{value:0},uBend:{value:.5},uLen:{value:u.featLen},uTailLen:{value:u.tailLen},uPh:{value:0},uLight:{value:0},uC0:{value:new x},uC1:{value:new x},uC2:{value:new x},uC3:{value:new x}},v=new Z({uniforms:m,vertexShader:re,fragmentShader:ie,transparent:!0,depthWrite:!1,blending:D}),p=new j(o,v);p.frustumCulled=!1,d.add(p);let l=11.5,e=null,i=null;const r=c(()=>{const w=window.innerWidth,n=window.innerHeight;f.setSize(w,n,!1),e&&(e.setPixelRatio(a),e.setSize(w,n)),h.aspect=w/n,h.updateProjectionMatrix(),m.uScale.value=n*a/(2*Math.tan(h.fov*T/2)),l=Math.max(11/h.aspect,11.5)},"resize");return r(),e=new Q(f),e.addPass(new J(d,h)),i=new K(new q(window.innerWidth,window.innerHeight),u.glow*.65,.95,.08),e.addPass(i),e.setPixelRatio(a),e.setSize(window.innerWidth,window.innerHeight),{renderer:f,scene:d,camera:h,material:v,uniforms:m,points:p,resize:r,applySceneTheme:c(w=>{const n=w==="light";m.uLight.value=n?1:0,v.blending=n?$:D,v.needsUpdate=!0;const s=n?16052201:131329;f.setClearColor(s,1),d.fog instanceof I&&(d.fog.color.setHex(s),d.fog.density=n?.016:.026)},"applySceneTheme"),renderFrame:c((w,n)=>{i&&e&&w==="dark"?(i.strength=n*.65,e.render()):f.render(d,h)},"renderFrame"),getBaseDistance:c(()=>l,"getBaseDistance")}}c(se,"createEmberScene");const le=["fire","cold","ember","divine"],z={fire:{dark:[[1,.96,.8],[1,.74,.22],[1,.36,.05],[.55,.08,.02]],light:[[.98,.68,.12],[.86,.26,.04],[.54,.09,.02],[.18,.04,.02]]},cold:{dark:[[1,.98,.95],[.7,.9,1],[.2,.55,.95],[.04,.1,.35]],light:[[.24,.64,.96],[.08,.36,.76],[.04,.18,.48],[.02,.07,.22]]},ember:{dark:[[1,.85,.65],[.95,.4,.2],[.7,.12,.08],[.28,.03,.02]],light:[[.92,.42,.14],[.68,.14,.06],[.38,.05,.03],[.14,.02,.02]]},divine:{dark:[[1,.99,.92],[1,.9,.55],[.95,.7,.25],[.55,.32,.08]],light:[[.92,.7,.16],[.72,.44,.06],[.46,.24,.03],[.2,.1,.02]]}},B={fire:"Fire",cold:"Cold",ember:"Ember",divine:"Divine"},_={fire:{dark:"linear-gradient(180deg, #ffffff 0%, #ffd584 42%, #ff6a1a 78%, #b81d04 100%)",light:"linear-gradient(180deg, #1a0703 0%, #8f1d07 45%, #e04810 80%, #f59e0b 100%)"},cold:{dark:"linear-gradient(180deg, #ffffff 0%, #b8e4ff 42%, #3b9eff 78%, #0c2b7a 100%)",light:"linear-gradient(180deg, #061838 0%, #0d3b7d 45%, #1d70c8 80%, #64b5f6 100%)"},ember:{dark:"linear-gradient(180deg, #fff0de 0%, #ff9e75 42%, #d9381e 78%, #5c0905 100%)",light:"linear-gradient(180deg, #1c0504 0%, #73130b 45%, #c42b16 80%, #f07844 100%)"},divine:{dark:"linear-gradient(180deg, #fffef5 0%, #ffe999 42%, #e6a82e 78%, #7a4609 100%)",light:"linear-gradient(180deg, #1f1202 0%, #754906 45%, #c98614 80%, #f5c43d 100%)"}};function ce(t,o,u){const f=document.getElementById("sliders"),a=document.getElementById("palettes"),d=document.getElementById("panel"),h=document.getElementById("shut"),m=document.getElementById("reset"),v=document.getElementById("replay"),p=document.getElementById("cnt");p&&(p.textContent=o.toLocaleString());const l=[];for(const[i,r,y,b,w]of ee){const n=document.createElement("label");n.className="row";const s=document.createElement("span");s.textContent=r;const E=document.createElement("output"),g=document.createElement("input");g.type="range",g.min=String(y),g.max=String(b),g.step=String(w);const R=w<.01?3:w<1?2:0,C=c(S=>Number(S).toFixed(R),"formatValue"),L=c(()=>{const S=t[i];g.value=String(S),E.textContent=C(S)},"sync");g.addEventListener("input",()=>{const S=Number(g.value);t[i]=S,E.textContent=C(S)}),n.append(s,E,g),l.push(L),L(),f?.appendChild(n)}const e=c(i=>"#"+i.map(r=>Math.round(Math.min(1,r)*255).toString(16).padStart(2,"0")).join(""),"toHex");for(const i of le){const r=document.createElement("button");r.type="button",r.className="pal",r.dataset.k=i,r.title=B[i],r.setAttribute("aria-label",`${B[i]} palette`);const y=z[i].dark;r.style.background=`linear-gradient(135deg,${e(y[0])} 0%,${e(y[1])} 35%,${e(y[2])} 68%,${e(y[3])} 100%)`,r.addEventListener("click",()=>{t.palette=i,u.onPaletteChange(i)}),a?.appendChild(r)}u.onPaletteChange(t.palette),F&&d?.classList.add("shut"),h?.addEventListener("click",()=>{d?.classList.toggle("shut")}),m?.addEventListener("click",()=>{Object.assign(t,V);for(const i of l)i();u.onPaletteChange(t.palette)}),v?.addEventListener("click",()=>{u.onReplayRise()})}c(ce,"initControls");const U="embers-theme";function de(t,o,u){const f=document.documentElement,a=document.getElementById("vignette"),d=document.getElementById("palName"),h=document.getElementById("theme");let m="dark";const v=c(e=>{const i=z[e]??z.fire,r=m==="light"?i.light:i.dark;o.uC0.value.set(...r[0]),o.uC1.value.set(...r[1]),o.uC2.value.set(...r[2]),o.uC3.value.set(...r[3]);const y=_[e]??_.fire;f.style.setProperty("--title-grad",m==="light"?y.light:y.dark),document.querySelectorAll(".pal").forEach(n=>{n.classList.toggle("sel",n.dataset.k===e)});const w="#"+(m==="light"?i.light[1]:i.dark[2]).map(n=>Math.round(Math.min(1,n)*255).toString(16).padStart(2,"0")).join("");f.style.setProperty("--accent",w),d&&(d.textContent=B[e])},"applyPalette"),p=c((e,i)=>{const r=e==="light";i||(document.body.style.transition="none",f.style.transition="none",a&&(a.style.transition="none"),window.setTimeout(()=>{document.body.style.transition="",f.style.transition="",a&&(a.style.transition="")},50)),m=e,f.classList.toggle("light",r),u(e),v(t.palette);try{localStorage.setItem(U,e)}catch{}},"setTheme");let l="dark";try{const e=localStorage.getItem(U);(e==="light"||e==="dark")&&(l=e)}catch{}return p(l,!0),h?.addEventListener("click",()=>{p(m==="light"?"dark":"light",!1)}),{getTheme:c(()=>m,"getTheme"),setTheme:p,applyPalette:v}}c(de,"createThemeController");const ue=1e3/60;function W(){const t=document.getElementById("c");if(!(t instanceof HTMLCanvasElement))throw new Error('Expected canvas element with id "c".');const o=te(),{geometry:u,particleCount:f}=ne(),a=se(t,u,{featLen:o.featLen,tailLen:o.tailLen,glow:o.glow}),d=de(o,a.uniforms,n=>{a.applySceneTheme(n)}),h=performance.now();let m=h;const v=oe(t,a.camera,h);ce(o,f,{onPaletteChange:c(n=>{d.applyPalette(n)},"onPaletteChange"),onReplayRise:c(()=>{m=performance.now()},"onReplayRise")}),window.addEventListener("resize",a.resize);const p=document.getElementById("fps");let l=performance.now(),e=0,i=0,r=0,y=0;const b=c(n=>Math.sin(n)-.28*Math.sin(2*n),"wingWave"),w=c(n=>{requestAnimationFrame(w);const s=n/1e3;if(document.hidden){y=s;return}if(n-i<ue-1)return;i=n;const E=H?1:Math.min(1,(n-m)/8e3);r+=Math.min(.1,s-y)*o.flapSpeed,y=s;const g=13*T*E;a.uniforms.uPh.value=r,a.uniforms.uTime.value=s,a.uniforms.uForm.value=E,a.uniforms.uA0.value=-6*T+g*b(r),a.uniforms.uWr.value=.7*g*b(r-.9),a.uniforms.uFan.value=o.fan*T,a.uniforms.uLen.value=o.featLen,a.uniforms.uTailLen.value=o.tailLen,a.uniforms.uEmberDrift.value=o.emberDrift,a.points.rotation.y=Math.sin(s*.3)*.08,a.points.position.y=-.12*Math.cos(r)*(13/20)*E,v.update(n,a.getBaseDistance()),a.renderFrame(d.getTheme(),o.glow),e++,n-l>500&&(p&&(p.textContent=String(Math.round(e*1e3/(n-l)))),e=0,l=n)},"renderLoop");requestAnimationFrame(w)}c(W,"bootstrap");document.readyState==="complete"?W():window.addEventListener("load",W,{once:!0});
