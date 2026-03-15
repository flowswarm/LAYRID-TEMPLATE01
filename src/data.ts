export interface Project {
  id: string;
  name: string;
  tech: string[];
  year: string;
  url: string;
}

export interface Category {
  id: string;
  title: string;
  jpTitle: string;
  description: string;
  jpDescription: string;
  color: string;
  heroImage: string;
  thumbnail: string;
  video: string;
  projects: Project[];
}

export const categories: Category[] = [
  {
    id: 'creative',
    title: 'Creative',
    jpTitle: '創造',
    description: '20 works with strong visual impact and free-spirited ideas.',
    jpDescription: '強いビジュアルインパクトと自由な発想を持つ20作品',
    color: '# terracotta',
    heroImage: 'https://layrid.tomoyaokada.com/images/single/creative.webp',
    thumbnail: 'https://layrid.tomoyaokada.com/images/single/creative.png',
    video: 'https://layrid.tomoyaokada.com/video/creative.mp4',
    projects: [
      { id: '1', name: 'GPU Trail', tech: ['WebGL'], year: '2025', url: 'https://tech60-gpu-trail.vercel.app/' },
      { id: '2', name: 'FlowField Particles Style', tech: ['WebGL'], year: '2025', url: 'https://tech58-flow-field-particle-style.vercel.app/' },
      { id: '3', name: 'Afterimage Text', tech: ['JavaScript'], year: '2025', url: 'https://tech57-afterimage-text.vercel.app/' },
      { id: '4', name: 'RedStableFluids', tech: ['WebGL'], year: '2025', url: 'https://tech-06-color-stable-fluids.vercel.app/' },
      { id: '5', name: 'FixedBG Cards', tech: ['JavaScript'], year: '2025', url: 'https://tech-11-fixed-bg-cards.vercel.app/' },
      { id: '6', name: 'ClipImageOpening', tech: ['CSS'], year: '2025', url: 'https://tech-12-clip-image-opening.vercel.app/' },
      { id: '7', name: 'DynamicLine', tech: ['CSS'], year: '2025', url: 'https://tech-13-dynamic-line-wave.vercel.app/' },
      { id: '8', name: 'MetaBall', tech: ['WebGL'], year: '2025', url: 'https://tech-17-metaball.vercel.app/' },
      { id: '9', name: 'CrossCurl', tech: ['WebGL'], year: '2025', url: 'https://lab.usestate.org/report04' },
      { id: '10', name: 'RaycasterMouseNoise', tech: ['WebGL'], year: '2025', url: 'https://tech38-raycaster-mouse-noise.vercel.app/' },
      { id: '11', name: 'LeafFall', tech: ['JavaScript'], year: '2025', url: 'https://tech-34-leaf-fall.vercel.app/' },
      { id: '12', name: 'SmoothSwitch', tech: ['WebGL'], year: '2024', url: 'https://lab.usestate.org/report07' },
      { id: '13', name: 'WavePanel', tech: ['WebGL'], year: '2024', url: 'https://stock-gl.vercel.app/sample05/' },
      { id: '14', name: 'Background Noise', tech: ['WebGL'], year: '2024', url: 'https://librarygl.vercel.app/sample23/' },
      { id: '15', name: 'DistortionScroll', tech: ['JavaScript'], year: '2024', url: 'https://tomoyaoka.github.io/distortionScroll/' },
      { id: '16', name: 'GlassBox Morphing', tech: ['Blender'], year: '2024', url: 'https://www.usestate.org/glassbox-morphing' },
      { id: '17', name: 'Metallic Text', tech: ['Blender'], year: '2024', url: 'https://www.usestate.org/metallic-text' },
      { id: '18', name: 'ClashImage', tech: ['JavaScript'], year: '2023', url: 'https://tomoyaoka.github.io/img-clash/' },
      { id: '19', name: 'SNoise', tech: ['WebGL'], year: '2023', url: 'https://tomoyaoka.github.io/ThreeJsParticleNoise/' },
      { id: '20', name: 'CurlNoise', tech: ['WebGL'], year: '2023', url: 'https://tomoyaoka.github.io/CurlNoise_SimplexNoise/' },
    ]
  },
  {
    id: 'exploration',
    title: 'Exploration',
    jpTitle: '探求',
    description: '20 experimental works featuring test code and strong elements of research.',
    jpDescription: 'テストコードや研究要素の強い20の実験的作品',
    color: '# terracotta',
    heroImage: 'https://layrid.tomoyaokada.com/images/single/exploration.webp',
    thumbnail: 'https://layrid.tomoyaokada.com/images/single/exploration.png',
    video: 'https://layrid.tomoyaokada.com/video/exploration.mp4',
    projects: [
      { id: 'e1', name: 'Shader Test 01', tech: ['GLSL'], year: '2025', url: '#' },
      { id: 'e2', name: 'Physics Engine Lab', tech: ['Matter.js'], year: '2025', url: '#' },
      { id: 'e3', name: 'Audio Visualizer', tech: ['Web Audio'], year: '2024', url: '#' },
      { id: 'e4', name: 'Particle System', tech: ['WebGL'], year: '2024', url: '#' },
      { id: 'e5', name: 'Grid Layout Experiment', tech: ['CSS'], year: '2024', url: '#' },
      { id: 'e6', name: 'SVG Animation', tech: ['GSAP'], year: '2023', url: '#' },
    ]
  },
  {
    id: 'growth',
    title: 'Growth',
    jpTitle: '成長',
    description: '20 works that showcase the growth of production skills.',
    jpDescription: '制作スキルの成長を実感させる20作品',
    color: '# terracotta',
    heroImage: 'https://layrid.tomoyaokada.com/images/single/growth.webp',
    thumbnail: 'https://layrid.tomoyaokada.com/images/single/growth.jpg',
    video: 'https://layrid.tomoyaokada.com/video/creative.mp4',
    projects: [
      { id: 'g1', name: 'Portfolio v1', tech: ['HTML/CSS'], year: '2020', url: '#' },
      { id: 'g2', name: 'React Dashboard', tech: ['React'], year: '2021', url: '#' },
      { id: 'g3', name: 'E-commerce Site', tech: ['Next.js'], year: '2022', url: '#' },
      { id: 'g4', name: 'Three.js Scene', tech: ['Three.js'], year: '2023', url: '#' },
    ]
  },
  {
    id: 'expression',
    title: 'Expression',
    jpTitle: '表現',
    description: '20 works with strong self-expression and artistic qualities.',
    jpDescription: '自己表現と芸術性の強い20作品',
    color: '# terracotta',
    heroImage: 'https://layrid.tomoyaokada.com/images/single/expression.webp',
    thumbnail: 'https://layrid.tomoyaokada.com/images/single/expression.jpg',
    video: 'https://layrid.tomoyaokada.com/video/exploration.mp4',
    projects: [
      { id: 'ex1', name: 'Digital Garden', tech: ['Canvas'], year: '2025', url: '#' },
      { id: 'ex2', name: 'Abstract Forms', tech: ['WebGL'], year: '2024', url: '#' },
      { id: 'ex3', name: 'Generative Art', tech: ['p5.js'], year: '2024', url: '#' },
    ]
  },
  {
    id: 'playfulness',
    title: 'Playfulness',
    jpTitle: '遊び心',
    description: '20 works filled with playfulness, jokes, and humor.',
    jpDescription: '遊び心やジョーク、ユーモアに溢れた20作品',
    color: '# terracotta',
    heroImage: 'https://layrid.tomoyaokada.com/images/single/playfulness.webp',
    thumbnail: 'https://layrid.tomoyaokada.com/images/single/playfulness.jpg',
    video: 'https://layrid.tomoyaokada.com/video/creative.mp4',
    projects: [
      { id: 'p1', name: 'Funny Cursor', tech: ['JavaScript'], year: '2025', url: '#' },
      { id: 'p2', name: 'Meme Generator', tech: ['React'], year: '2024', url: '#' },
      { id: 'p3', name: 'Interactive Cat', tech: ['CSS'], year: '2023', url: '#' },
    ]
  }
];
