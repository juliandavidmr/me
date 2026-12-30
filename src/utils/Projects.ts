export const CONTACT_EMAIL = 'iamjuliand.retype181@aleeas.com';

export interface DeadProject {
  name: string;
  domain?: string;
  category: string;
  description: string;
  reason: string;
  domainForSale?: boolean;
  postHref?: string;
}

export interface FeaturedProject {
  name: string;
  category: string;
  description: string;
  summary: string;
  /** Also the poster when the project has a video. */
  image: string;
  video?: string;
  alt: string;
  caption: string;
  href: string;
  demo: string;
  stack?: string[];
}

export interface OtherProject {
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  stack?: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'Kiloclip — 3D Route Studio',
    category: '3D, Maps, Video',
    description:
      'Turn a GPX track or a trip planned stop by stop into an animated 3D route. Customize the camera, terrain, and overlays, then export an MP4 video.',
    summary: 'Turn a GPX track into an animated 3D route video.',
    image: '/assets/videos/kiloclip-alto-de-letras.jpg',
    video: '/assets/videos/kiloclip-alto-de-letras.mp4',
    alt: 'Kiloclip demo: a cyclist climbing Alto de Letras on a 3D map with live elevation, slope, and distance',
    caption: 'Demo video from the Kiloclip blog',
    href: 'https://www.kiloclip.com/',
    demo: 'https://www.kiloclip.com/',
    stack: ['3D', 'GPX', 'Video Export'],
  },
  {
    name: 'EstampaPaya',
    category: '3D, Product customization',
    description:
      'From an idea to a clearer quote. A 3D configurator that helps people visualize personalized products before contacting a print workshop.',
    summary: 'See custom products in 3D before asking for a quote.',
    image: '/assets/projects/estampapaya.jpg',
    alt: 'EstampaPaya 3D T-shirt configurator with product and design controls',
    caption: 'Public configurator, no uploaded customer design',
    href: '/2026/04/estampapaya-disenar-productos-personalizados-3d/',
    demo: 'https://www.estampapaya.com/',
    stack: ['Astro', '3D', 'Web Configurator'],
  },
  {
    name: 'Brebify',
    category: 'Payments, Bre-B QR',
    description:
      'From a Bre-B alias to a printable counter card. Build a charge in the URL, show the QR, and let the payer scan from their bank app.',
    summary: 'Turn a Bre-B alias into a printable QR counter card.',
    image: '/assets/projects/brebify.jpg',
    alt: 'Brebify public website with a 3D Bre-B payment counter card and charge form',
    caption: 'Public website, captured from brebify.com',
    href: 'https://brebify.com/',
    demo: 'https://brebify.com/',
    stack: ['Payments', 'Bre-B QR', '3D'],
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: 'News Verifier',
    category: 'AI, Evidence',
    description: 'Check claims against traceable evidence.',
    image: '/assets/images/project-news-verifier.png',
    alt: 'News Verifier project cover',
    href: 'https://news-verifier-pi.vercel.app/',
    stack: ['AI', 'Fact-Checking'],
  },
  {
    name: 'Audio Split',
    category: 'Audio, Browser tool',
    description: 'Split long audio locally with silence-aware cuts.',
    image: '/assets/projects/audio-split.jpg',
    alt: 'Audio Split interface for choosing and splitting an audio file',
    href: '/audio-split/',
    stack: ['FFmpeg WASM', 'Web Audio', 'Browser Tool'],
  },
  {
    name: 'Open Game Arena',
    category: 'Weekend project, AI agents',
    description: 'An observable chess arena for autonomous AI agents.',
    image: '/assets/images/project-open-game-arena.png',
    alt: 'Open Game Arena project cover',
    href: '/2026/08/open-game-arena-ajedrez-para-agentes-autonomos-de-ia/',
    stack: ['AI Agents', 'MCP', 'Open Source'],
  },
  {
    name: 'Vocabulary Maze',
    category: 'Game, Language learning',
    description: 'A daily maze for exploring meaning and pronunciation.',
    image: '/assets/projects/vocabulary-maze.jpg',
    alt: 'Vocabulary Maze daily word puzzle',
    href: '/games/vocabulary-maze/',
    stack: ['Web Game', 'PWA'],
  },
];

export const deadProjects: DeadProject[] = [
  {
    name: 'Loomca',
    domain: 'loomca.com',
    category: 'AI, Business assistants',
    description:
      'AI assistants powered by business documents, PDFs, and web pages, shareable by link or embed.',
    reason:
      'My priorities shifted and I chose to focus my time on Brebify instead.',
    domainForSale: true,
    postHref: '/2026/07/loomca-compras-con-asistentes-de-ia-y-control-humano/',
  },
];
