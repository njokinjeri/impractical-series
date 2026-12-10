export const EMBER_FRAGMENT_SHADER = /* glsl */ `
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
`;