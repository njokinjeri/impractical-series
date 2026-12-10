export type StackTag =
  | 'HTML'
  | 'CSS'
  | 'CSS 3D'
  | 'Canvas 2D'
  | 'TypeScript'
  | 'Three.js'
  | 'GLSL'
  | 'WebGL'
  | 'WebGPU'
  | 'TSL'
  | 'Simplex Noise'
  | 'Physics'
  | 'Rapier.js'
  | 'Parametric Math'
  | 'Web Audio API';

export type AccentColor = 'green' | 'blue' | 'amber' | 'pink';

export interface Project {
  slug: string;
  title: string;
  description: string;
  stack: StackTag[];
  accent: AccentColor;
}

export const ACCENT_HEX: Record<AccentColor, string> = {
  green: '#33D17A',
  blue: '#3FA0E0',
  amber: '#E8A33D',
  pink: '#FF5FA8',
};

const R2_PUBLIC_URL = 'https://pub-8402fa6a331e4ef2816e36e19bc1431e.r2.dev';

export const projects: Project[] = [
  {
    slug: 'embers',
    title: 'Embers',
    description:
      'A particle phoenix that rises from ash and shifts between fire and ice.',
    stack: ['Three.js', 'TypeScript', 'GLSL'],
    accent: 'blue',
  },
  {
    slug: 'dough',
    title: 'Dough',
    description:
      'A gallery of 14 donuts, no two rendered the same way. Browse, click, find the golden one.',
    stack: ['Three.js', 'TypeScript', 'GLSL'],
    accent: 'pink',
  },
  {
    slug: 'koi',
    title: 'Koi',
    description: 'Spirit koi drifting as constellations through deep water.',
    stack: ['Three.js', 'TypeScript', 'GLSL'],
    accent: 'blue',
  },
  {
    slug: 'kyube',
    title: 'Kyube',
    description:
      'An ancient stone cube floating in deep space covered in glowing alien moss, floating space rocks, and a glowing central core.',
    stack: ['Three.js', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'daze',
    title: 'Daze',
    description:
      'Interactive WebGL experiment featuring real-time generative shaders, pattern controls, and multiple visual styles.',
    stack: ['WebGL', 'GLSL', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'zabibu',
    title: 'Zabibu',
    description:
      'Interactive procedural grape clusters brought to life with storybook ink shading and realistic weight.',
    stack: ['Three.js', 'Rapier.js', 'GLSL', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'sky-lanterns',
    title: 'Sky Lanterns',
    description:
      'An atmospheric web experience that fills a dark canopy with glowing, wind-borne lanterns and ambient warmth.',
    stack: ['Three.js', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'chromasphere',
    title: 'Chromasphere',
    description:
      'Audio-reactive 3D glass shapes with orbiting swarms that move to your music.',
    stack: ['Three.js', 'Web Audio API', 'GLSL', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'cascadia',
    title: 'Cascadia',
    description:
      'A physics-based domino simulation where you build, tip, and trigger cascading chain reactions across multiple paths with spatial audio feedback.',
    stack: ['Three.js', 'Physics', 'TypeScript'],
    accent: 'blue',
  },
  {
    slug: 'vinyl',
    title: 'Vinyl',
    description:
      'A 3D vinyl record player with physical drag-to-spin interaction and audio-reactive motion. Features four unique material editions with custom anisotropic shaders and MP3 playback.',
    stack: ['Three.js', 'Web Audio API', 'GLSL', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'singularity',
    title: 'Singularity',
    description:
      'A WebGL vector sandbox that dynamically morphs across infinite hallway, vortex, and continuous gravitational singularity modes.',
    stack: ['Three.js', 'WebGL', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'chalcographia',
    title: 'Chalcographia',
    description:
      'A classical printmaking shader experiment that translates copperplate cross-hatching into real-time screen-space lines over stellated 3D polyhedra.',
    stack: ['Three.js', 'WebGL', 'GLSL', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'refractal',
    title: 'Refractal',
    description:
      'An interactive glass transmission canvas that warps complex topological surfaces using custom TSL wave displacement shader graphs.',
    stack: ['Three.js', 'WebGPU', 'TSL', 'TypeScript'],
    accent: 'amber',
  },
  {
    slug: 'bloom',
    title: 'Bloom',
    description:
      'A 3D mathematical renderer that generates and animates five flower species as glowing point clouds using parametric surface equations.',
    stack: ['Canvas 2D', 'TypeScript', 'Parametric Math'],
    accent: 'blue',
  },
  {
    slug: 'just-grass',
    title: 'Just Grass',
    description:
      'An interactive canvas grassland that reacts to touch, grows wild when left untouched, and sways naturally under custom wind forces.',
    stack: ['Canvas 2D', 'TypeScript', 'Physics'],
    accent: 'blue',
  },
  {
    slug: 'astraeus-flow',
    title: 'Astraeus Flow',
    description:
      'A real-time particle playground where 15,000 points exist in a constant tug-of-war between structure and chaos based on user interaction.',
    stack: ['Three.js', 'TypeScript', 'Simplex Noise'],
    accent: 'amber',
  },
  {
    slug: 'archivist-vault',
    title: 'Archivist Vault',
    description:
      'A 3D digital lock experiment where you navigate a library layout to find and tilt three specific hidden books in sequence to open a secret vault.',
    stack: ['CSS 3D', 'TypeScript'],
    accent: 'green',
  },
  {
    slug: 'parametric-love',
    title: 'Parametric Love',
    description:
      'A 3D math and fluid simulation featuring an interactive heart mesh that fills with liquid before triggering a particle-based explosion.',
    stack: ['Three.js', 'TypeScript', 'GLSL'],
    accent: 'amber',
  },
  {
    slug: 'penumbra',
    title: 'Penumbra',
    description:
      'A 3D window blind simulation using CSS transforms and gradient blend modes to cast dynamic, colored light leaks across rotating slats.',
    stack: ['HTML', 'CSS', 'TypeScript'],
    accent: 'green',
  },
  {
    slug: 'hypnosis-spiral',
    title: 'Hypnosis Spiral',
    description:
      'An interactive canvas-based optical illusion designed to simulate and test motion aftereffects through continuous rotation.',
    stack: ['Canvas 2D', 'TypeScript'],
    accent: 'blue',
  },
  {
    slug: 'threaded',
    title: 'Threaded',
    description:
      'A visual simulation showing how 16 different programming languages flow, converge, and collapse into the exact same binary machine code.',
    stack: ['Canvas 2D', 'TypeScript'],
    accent: 'blue',
  },
];

const SITE_BASE = '/impractical-series';

export function getPreviewUrl(slug: string): string {
  return `${R2_PUBLIC_URL}/previews/${slug}.webm`;
}

export function getDetailUrl(slug: string): string {
  return `${SITE_BASE}/project.html?id=${slug}/`;
}

export function getPlayUrl(slug: string): string {
  return `${SITE_BASE}/src/experiments/${slug}/`;
}

export function getSourceUrl(slug: string): string {
  return `https://github.com/njokinjeri/impractical-series/tree/main/src/experiments/${slug}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
