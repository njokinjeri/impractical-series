export const EMBER_VERTEX_SHADER = /* glsl */ `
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
`;