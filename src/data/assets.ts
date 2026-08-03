export interface Author {
  name: string;
  avatar: string;
  badge?: string;
}

export interface DigitalAsset {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'UI Kits' | 'Boilerplates' | 'Fonts' | '3D Assets' | 'Wallpapers' | 'Shaders & VFX' | 'AI Prompts';
  price: number;
  rating: number;
  reviewsCount: number;
  salesCount: number;
  author: Author;
  tags: string[];
  image: string;
  screenshotGallery: string[];
  previewType: 'code' | 'image';
  codeSnippet?: string;
  features: string[];
  fileFormat: string;
  fileSize: string;
  version: string;
  updatedAt: string;
  featured?: boolean;
}

export const CATEGORIES = [
  'UI Kits',
  'Boilerplates',
  'Fonts',
  '3D Assets',
  'Wallpapers',
  'Shaders & VFX',
  'AI Prompts',
] as const;

export const POPULAR_TAGS = [
  'Next.js 15',
  'Tailwind CSS',
  'Figma',
  'React',
  'Typescript',
  'Dark Mode',
  'Blender',
  'Typography',
  'GLSL',
  '4K',
  'GPT-4',
  'Icons',
];

export const MOCK_ASSETS: DigitalAsset[] = [
  {
    id: 'asset-1',
    title: 'Aether UI - Dark SaaS Component Kit',
    description: '150+ high-contrast, accessible React & Tailwind components built for modern web applications.',
    longDescription: 'Aether UI is an ultra-crisp component library engineered for high-density SaaS dashboards, developer tools, and developer marketing pages. Includes full dark mode tokens, accessible keyboard interactions, and responsive layouts.',
    category: 'UI Kits',
    price: 49,
    rating: 4.9,
    reviewsCount: 128,
    salesCount: 1420,
    author: {
      name: 'Vercel Studio Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'PRO VERIFIED',
    },
    tags: ['UI Kits', 'Tailwind CSS', 'React', 'Typescript', 'Dark Mode'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    codeSnippet: `import { Button, Card, Badge, Sparkles } from '@aether/ui';

export function DashboardHero() {
  return (
    <Card className="glass-panel p-8 border-zinc-800">
      <Badge variant="emerald" icon={<Sparkles className="w-3 h-3" />}>
        System Operational 99.99%
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight text-white mt-4">
        Real-time Infrastructure Monitoring
      </h1>
      <p className="text-zinc-400 mt-2">
        Zero-latency streaming telemetry for microservices.
      </p>
      <Button variant="glow" className="mt-6">
        Deploy Cluster
      </Button>
    </Card>
  );
}`,
    features: [
      '150+ Copy-paste Tailwind v4 React components',
      'Full TypeScript definitions & props strict typing',
      'Figma design system file included (.fig)',
      'Built-in motion transitions powered by Framer Motion',
      'Lifetime updates & priority Discord support',
    ],
    fileFormat: 'React / TSX + Figma',
    fileSize: '42.8 MB',
    version: 'v2.4.0',
    updatedAt: '2026-07-28',
    featured: true,
  },
  {
    id: 'asset-2',
    title: 'Obsidian Geist - Modern Gothic Serif Family',
    description: 'A sharp, architectural gothic display typeface engineered for modern headlines & branding.',
    longDescription: 'Obsidian Geist blends classical high-contrast calligraphic strokes with brutalist geometric proportions. Features 6 weights, variable font support, and extensive ligatures suitable for cyberpunk & luxury tech aesthetics.',
    category: 'Fonts',
    price: 35,
    rating: 4.8,
    reviewsCount: 94,
    salesCount: 890,
    author: {
      name: 'TypoCraft Foundry',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      badge: 'TOP CREATOR',
    },
    tags: ['Fonts', 'Typography', 'Dark Mode'],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    features: [
      '6 Weights (Thin to Black) + Variable TTF',
      'Full Latin Extended & Cyrillic character set',
      '450+ Stylistic alternates & discretionary ligatures',
      'Desktop & Webfont (.WOFF2) web licenses included',
      'Commercial usage permitted',
    ],
    fileFormat: 'OTF, TTF, WOFF2',
    fileSize: '18.2 MB',
    version: 'v1.2.0',
    updatedAt: '2026-06-15',
    featured: true,
  },
  {
    id: 'asset-3',
    title: 'HyperDrive 3D - Cyberpunk Icon Suite',
    description: '30 high-resolution, metallic 3D icons rendered in 4K resolution with transparent PNGs & Blender source.',
    longDescription: 'Crafted with ray-traced reflections and realistic neon luminescence. Perfect for landing pages, hero banners, app interfaces, and crypto/Web3 platforms.',
    category: '3D Assets',
    price: 29,
    rating: 4.95,
    reviewsCount: 210,
    salesCount: 2310,
    author: {
      name: 'Polygon Core',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      badge: 'FEATURED',
    },
    tags: ['3D Assets', 'Blender', 'Icons', '4K'],
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    features: [
      '30 Unique 3D Cyberpunk Icons',
      '4K PNG Files with transparent alpha channels (4000x4000px)',
      'Full Blender (.blend) scene files with Octane/Cycles shaders',
      'GLTF / OBJ 3D mesh files included',
      'Multiple camera view angles per icon',
    ],
    fileFormat: 'Blend, PNG, GLTF, OBJ',
    fileSize: '640 MB',
    version: 'v3.0.0',
    updatedAt: '2026-08-01',
    featured: true,
  },
  {
    id: 'asset-4',
    title: 'ShipFast Stack - Next.js 15 AI SaaS Starter',
    description: 'Production-ready Next.js 15 boilerplate with Stripe, Supabase auth, OpenAI integration, & Tailwind v4.',
    longDescription: 'Launch your SaaS in hours rather than weeks. Features pre-configured authentication, subscription billing webhooks, database ORM setup, transactional emails, and zero-config deployment to Vercel.',
    category: 'Boilerplates',
    price: 79,
    rating: 4.88,
    reviewsCount: 340,
    salesCount: 3100,
    author: {
      name: 'StackLabs Inc.',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      badge: 'BESTSELLER',
    },
    tags: ['Boilerplates', 'Next.js 15', 'Tailwind CSS', 'React', 'Typescript', 'GPT-4'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    codeSnippet: `// app/api/ai/generate/route.ts
import { OpenAIStream, StreamingTextResponse } from 'ai';
import { openai } from '@/lib/openai';
import { auth } from '@/lib/auth';

export async function POST(req: Request) {
  const user = await auth();
  if (!user) return new Response('Unauthorized', { status: 401 });

  const { prompt } = await req.json();
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    stream: true,
    messages: [{ role: 'user', content: prompt }],
  });

  const stream = OpenAIStream(response);
  return new StreamingTextResponse(stream);
}`,
    features: [
      'Next.js 15 App Router + Server Actions',
      'Stripe Subscriptions & One-time checkout integration',
      'Supabase Database + Auth + Storage connectors',
      'OpenAI & Anthropic Claude API streaming hooks',
      'Tailwind CSS v4 + Lucide Icons + Shadcn UI',
    ],
    fileFormat: 'Next.js GitHub Repo / Zip',
    fileSize: '14.5 MB',
    version: 'v4.1.2',
    updatedAt: '2026-08-02',
    featured: true,
  },
  {
    id: 'asset-5',
    title: 'Monolith 8K - Minimalist OLED Wallpaper Pack',
    description: '16 high-dynamic-range OLED wallpapers featuring abstract brutalist architecture and subtle gradients.',
    longDescription: 'Specially color-calibrated for high-contrast OLED and Mini-LED displays. Features 8K ultra-wide and mobile aspect ratios (16:9, 21:9, 32:9, 9:16).',
    category: 'Wallpapers',
    price: 0,
    rating: 4.75,
    reviewsCount: 512,
    salesCount: 8400,
    author: {
      name: 'Pixel Void',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
      badge: 'FREE GIFT',
    },
    tags: ['Wallpapers', 'Dark Mode', '4K'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    features: [
      '16 Unique High-Resolution 8K Wallpapers (7680x4320px)',
      'Ultra-wide monitor cuts (32:9 & 21:9)',
      'iPhone / Android 9:16 vertical mobile renders',
      'Lossless PNG format with 10-bit color profile',
      '100% Free for personal & commercial use',
    ],
    fileFormat: 'PNG (8K HDR)',
    fileSize: '320 MB',
    version: 'v1.0.0',
    updatedAt: '2026-05-10',
    featured: false,
  },
  {
    id: 'asset-6',
    title: 'NeonGlitch GLSL - Shader & VFX Bundle',
    description: 'Custom WebGL & Three.js fragment shaders for interactive background distortion and hover effects.',
    longDescription: 'Transform static landing pages into mesmerizing interactive experiences. Includes 12 production-ready GLSL fragment shaders with Three.js wrappers and React Three Fiber hooks.',
    category: 'Shaders & VFX',
    price: 39,
    rating: 4.92,
    reviewsCount: 78,
    salesCount: 620,
    author: {
      name: 'ShaderLab Matrix',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      badge: 'VFX EXPERT',
    },
    tags: ['Shaders & VFX', 'GLSL', 'React', 'Typescript'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    codeSnippet: `// shaders/hologramFragment.glsl
uniform float uTime;
uniform vec2 uResolution;
varying vec2 vUv;

void main() {
  vec2 st = gl_FragCoord.xy / uResolution.xy;
  float wave = sin(st.y * 50.0 + uTime * 3.0) * 0.05;
  vec3 color = vec3(0.06, 0.72, 0.50) * (0.8 + wave);
  gl_FragColor = vec4(color, 0.9);
}`,
    features: [
      '12 Production-ready GLSL Shaders',
      'React Three Fiber (R3F) & Vanilla Three.js wrappers',
      '60 FPS Hardware accelerated rendering',
      'Customizable uniforms (Color, Speed, Distortion frequency)',
      'Detailed API documentation & interactive Sandbox',
    ],
    fileFormat: 'GLSL / TS / JSX',
    fileSize: '8.4 MB',
    version: 'v2.0.1',
    updatedAt: '2026-07-19',
    featured: false,
  },
  {
    id: 'asset-7',
    title: 'PromptMatrix Pro - Developer AI Prompt Vault',
    description: '200+ battle-tested system prompts for Claude 3.5, GPT-4o, and Cursor AI to double coding speed.',
    longDescription: 'Curated library of tested prompts for refactoring code, generating unit tests, building TypeScript schemas, writing API documentation, and debugging complex memory leaks.',
    category: 'AI Prompts',
    price: 19,
    rating: 4.86,
    reviewsCount: 310,
    salesCount: 4120,
    author: {
      name: 'Agentic Engineers',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      badge: 'COMMUNITY TOP',
    },
    tags: ['AI Prompts', 'GPT-4', 'Typescript', 'React'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    codeSnippet: `### SYSTEM PROMPT: Zero-Leak React Component Auditor
Act as a Principal Frontend Engineer specializing in Next.js 15 & React Server Components.
Review the following code for:
1. Re-render cascading bugs
2. Memory leaks in useEffect / event listeners
3. Unhandled async error boundaries
4. Strict TypeScript type-safety omissions

Return markdown output with specific diff blocks for each issue.`,
    features: [
      '200+ Categorized Engineering Prompts',
      'Optimized for Cursor, Claude 3.5 Sonnet & GPT-4o',
      'Raycast / Mac Snippets import file (.json)',
      'Notion Database template included',
      'Weekly prompt updates included free',
    ],
    fileFormat: 'JSON / Markdown / Notion',
    fileSize: '2.1 MB',
    version: 'v3.5.0',
    updatedAt: '2026-08-03',
    featured: false,
  },
  {
    id: 'asset-8',
    title: 'Minimalist Studio - Figma Design System',
    description: 'Comprehensive Figma design system with tokens, variables, Auto-Layout 5.0, & dark mode components.',
    longDescription: 'Designed from the ground up for modern B2B products. Features 800+ Figma components, global color and spacing variables, nested component slots, and fluid typography scale.',
    category: 'UI Kits',
    price: 59,
    rating: 4.97,
    reviewsCount: 185,
    salesCount: 1980,
    author: {
      name: 'Vercel Studio Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'PRO VERIFIED',
    },
    tags: ['UI Kits', 'Figma', 'Dark Mode', 'Icons'],
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    features: [
      '800+ Figma component variants',
      'Figma Variables (Color modes, Spacing, Radius)',
      '100% Auto Layout 5.0 ready with min/max constraints',
      '20+ Full dashboard page templates included',
      'Free lifetime Figma library sync',
    ],
    fileFormat: 'Figma (.fig)',
    fileSize: '88 MB',
    version: 'v2.1.0',
    updatedAt: '2026-07-22',
    featured: true,
  },
  {
    id: 'asset-9',
    title: 'Cyberpunk Synthwave - Royalty-Free Audio Kit',
    description: '50 high-energy dark synthwave tracks, menu sound effects, & ambient UI feedback audio loops.',
    longDescription: 'Elevate your app UI experience with sleek futuristic audio feedback. Includes button click cues, success chimes, ambient background loops, and trailer music tracks.',
    category: 'Shaders & VFX',
    price: 24,
    rating: 4.82,
    reviewsCount: 65,
    salesCount: 490,
    author: {
      name: 'Sonic Void Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    tags: ['Shaders & VFX', 'Icons'],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    features: [
      '50 Lossless Audio Assets (WAV 24-bit 48kHz)',
      '15 App UI Interaction Sound Effects (Clicks, Swipes, Success)',
      '10 Ambient Background Audio Loops (Seamless)',
      '10 High-Energy Synthwave Beats for video showcases',
      '100% Royalty-Free Commercial License',
    ],
    fileFormat: 'WAV 24-bit / MP3',
    fileSize: '480 MB',
    version: 'v1.1.0',
    updatedAt: '2026-06-30',
    featured: false,
  },
  {
    id: 'asset-10',
    title: 'Geist Mono Code - Minimalist Terminal Theme Pack',
    description: 'High-contrast syntax themes for VS Code, Warp, iTerm2, and Alacritty optimized for late-night coding.',
    longDescription: 'Reduces eye strain while maximizing code readability. Features custom scopes for TypeScript, Rust, Python, Go, and GraphQL.',
    category: 'Fonts',
    price: 0,
    rating: 4.96,
    reviewsCount: 420,
    salesCount: 6700,
    author: {
      name: 'Vercel Studio Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'PRO VERIFIED',
    },
    tags: ['Fonts', 'Dark Mode', 'Typescript'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    codeSnippet: `// .vscode/settings.json
{
  "workbench.colorTheme": "Geist Mono Obsidian Dark",
  "editor.fontFamily": "'Geist Mono', 'Fira Code', monospace",
  "editor.fontLigatures": true,
  "editor.bracketPairColorization.enabled": true,
  "editor.tokenColorCustomizations": {
    "textMateRules": [
      {
        "scope": ["keyword", "storage.type"],
        "settings": { "foreground": "#10b981", "fontStyle": "bold" }
      }
    ]
  }
}`,
    features: [
      '8 Theme variants (Obsidian, Emerald, Cyberpunk, OLED Midnight)',
      'VS Code Extension (.vsix) installer',
      'iTerm2, Warp & Alacritty config files',
      'Optimal contrast ratio (WCAG AAA compliant)',
      '100% Free download',
    ],
    fileFormat: 'JSON / VSIX',
    fileSize: '1.5 MB',
    version: 'v2.0.0',
    updatedAt: '2026-08-01',
    featured: false,
  },
];
