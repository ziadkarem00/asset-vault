export interface Author {
  name: string;
  avatar: string;
  badge?: string;
  verified?: boolean;
}

export interface DigitalAsset {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category:
    | 'UI Kits & Components'
    | '3D & Visual Assets'
    | 'Developer Boilerplates'
    | 'Fonts & Typography'
    | 'Shaders & Micro-Animations'
    | 'Design Systems'
    | 'Wallpapers & Visuals';
  price: number;
  rating: number;
  reviewsCount: number;
  salesCount: number;
  author: Author;
  tags: string[];
  image: string;
  downloadUrl?: string;
  screenshotGallery: string[];
  previewType: 'code' | 'image';
  codeSnippet?: string;
  installCommand?: string;
  features: string[];
  fileFormat: string;
  fileSize: string;
  version: string;
  updatedAt: string;
  featured?: boolean;
}

export const CATEGORIES = [
  'UI Kits & Components',
  '3D & Visual Assets',
  'Developer Boilerplates',
  'Fonts & Typography',
  'Shaders & Micro-Animations',
  'Design Systems',
  'Wallpapers & Visuals',
] as const;

export const POPULAR_TAGS = [
  'Next.js 15',
  'Tailwind CSS',
  'TypeScript',
  'React',
  'Figma',
  'Three.js',
  'Framer Motion',
  'Rust',
  'GLSL',
  'Dark Mode',
  'Typography',
  '3D Pack',
  'Stripe',
  'Shaders',
  'Wallpaper',
  'Wallhaven',
  'Neon',
  '4K',
  'Free',
  'Techno',
  'Featured',
];

export const MOCK_ASSETS: DigitalAsset[] = [
  // --- 1. UI KITS & COMPONENTS ---
  {
    id: 'asset-1',
    title: 'Darkroom SaaS UI Kit',
    description: '150+ high-contrast, accessible React & Tailwind v4 components engineered for high-density SaaS dashboards.',
    longDescription: 'Darkroom SaaS UI Kit is an ultra-crisp component library built for developer platforms, cloud monitors, and modern web apps. Includes full dark mode color tokens, accessible keyboard navigation, and responsive grid layouts.',
    category: 'UI Kits & Components',
    price: 49,
    rating: 4.92,
    reviewsCount: 148,
    salesCount: 1840,
    author: {
      name: 'Vercel Studio Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'PRO VERIFIED ⚡',
      verified: true,
    },
    tags: ['Next.js 15', 'Tailwind CSS', 'TypeScript', 'React', 'Featured'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npx asset-vault add darkroom-ui',
    codeSnippet: `import { Card, Badge, Button, ActivityMeter } from '@darkroom/ui';

export function ClusterMetricsCard() {
  return (
    <Card className="glass-panel p-6 border-zinc-800 bg-zinc-950/80">
      <div className="flex justify-between items-center mb-4">
        <Badge variant="emerald" pulse>
          Cluster Status: Healthy
        </Badge>
        <span className="text-xs font-mono text-zinc-500">us-east-1</span>
      </div>
      <h3 className="text-xl font-bold text-white tracking-tight">
        Kubernetes Node Health
      </h3>
      <p className="text-xs text-zinc-400 mt-1">
        Telemetry stream synced 20ms ago.
      </p>
      <ActivityMeter cpuUsage={42} memoryUsage={78} className="my-4" />
      <Button variant="glow" size="sm" className="w-full">
        Scale Deployments
      </Button>
    </Card>
  );
}`,
    features: [
      '150+ Copy-paste Tailwind v4 React components',
      'Strict TypeScript prop types & auto-complete',
      'Figma design tokens & source file (.fig) included',
      'Framed micro-interactions powered by Framer Motion',
      'Lifetime updates & priority Discord support',
    ],
    fileFormat: '.TSX + .FIG',
    fileSize: '45 MB',
    version: 'v2.4.0',
    updatedAt: '2026-07-28',
    featured: true,
  },
  {
    id: 'asset-2',
    title: 'Glassmorphic Dashboard System',
    description: 'Sleek frosted-glass layout templates & widgets with glowing borders and dynamic blur effects.',
    longDescription: 'Elevate your web app aesthetics with real-time backdrop blur, translucent glass cards, custom gradients, and futuristic neon accents. Compatible with Tailwind CSS and standard React.',
    category: 'UI Kits & Components',
    price: 39,
    rating: 4.88,
    reviewsCount: 96,
    salesCount: 1210,
    author: {
      name: 'Aether Design Co.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['React', 'Tailwind CSS', 'Dark Mode', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npx asset-vault add glassmorphic-ui',
    codeSnippet: `export function GlassWidget({ title, value, change }: GlassWidgetProps) {
  return (
    <div className="relative p-6 rounded-2xl bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">{title}</span>
      <div className="text-3xl font-extrabold text-white mt-2 font-mono">{value}</div>
      <span className="inline-block mt-3 px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
        {change} vs last month
      </span>
    </div>
  );
}`,
    features: [
      '30+ Glassmorphic widget components',
      'Custom CSS backdrop-filter fallback rules',
      'Tailwind CSS v4 config extension presets',
      'Responsive multi-sidebar layout templates',
    ],
    fileFormat: '.TSX + .CSS',
    fileSize: '28.5 MB',
    version: 'v1.8.0',
    updatedAt: '2026-06-19',
    featured: false,
  },
  {
    id: 'asset-3',
    title: 'Neon Web3 & Crypto UI Suite',
    description: 'High-energy Web3 wallet connect modals, crypto transaction lists, & token swap cards.',
    longDescription: 'Designed specifically for decentralized apps, NFT marketplaces, and Web3 dashboards. Built with dark-mode first contrast and luminous cyberpunk accent colors.',
    category: 'UI Kits & Components',
    price: 0,
    rating: 4.78,
    reviewsCount: 215,
    salesCount: 5400,
    author: {
      name: 'BlockMatrix Labs',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      badge: 'COMMUNITY CREATOR ⚡',
      verified: true,
    },
    tags: ['React', 'Tailwind CSS', 'TypeScript', 'Featured'],
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npx asset-vault add neon-web3',
    codeSnippet: `import { ConnectButton, TokenInput, SwapCard } from '@neon/web3';

export function SwapModule() {
  return (
    <SwapCard className="max-w-md bg-zinc-950 border-purple-900/40">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-bold text-white font-mono">SWAP TOKENS</h4>
        <ConnectButton variant="neon" />
      </div>
      <TokenInput symbol="ETH" balance="4.28" defaultValue="1.0" />
      <div className="my-2 text-center text-purple-400 text-xs">↓</div>
      <TokenInput symbol="USDC" balance="12,450.00" defaultValue="3,420.50" readOnly />
    </SwapCard>
  );
}`,
    features: [
      '100% Free for personal & commercial Web3 projects',
      'WalletConnect & wagmi v2 hooks compatible',
      'Fully customizable SVG token icons included',
      'Dark mode neon color scheme',
    ],
    fileFormat: '.ZIP (.TSX)',
    fileSize: '18.4 MB',
    version: 'v1.2.0',
    updatedAt: '2026-05-14',
    featured: false,
  },

  // --- 2. 3D & VISUAL ASSETS ---
  {
    id: 'asset-4',
    title: 'Cyberpunk 3D Icon Pack',
    description: '30 metallic, ray-traced 3D icons rendered in 4K resolution with transparent PNGs & Blender source.',
    longDescription: 'Crafted with photorealistic ray-traced reflections, metallic shaders, and neon illumination. Essential for hero banners, product features, and tech landing pages.',
    category: '3D & Visual Assets',
    price: 29,
    rating: 4.96,
    reviewsCount: 240,
    salesCount: 2890,
    author: {
      name: 'Polygon Core',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['3D Pack', 'Figma', 'Featured'],
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault pull cyberpunk-3d',
    codeSnippet: `// Three.js Canvas loader example for Cyberpunk 3D meshes
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';

function CyberIconMesh({ path }: { path: string }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} scale={2.5} rotation={[0, Math.PI / 4, 0]} />;
}

export function IconViewer() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#10b981" />
      <CyberIconMesh path="/assets/cyber_shield.gltf" />
      <OrbitControls autoRotate enableZoom={false} />
    </Canvas>
  );
}`,
    features: [
      '30 Unique 3D Cyberpunk Icons (.BLEND, .GLTF, .PNG)',
      '4K PNG Files with transparent alpha channels (4000x4000px)',
      'Full Blender scene files with Octane/Cycles shader nodes',
      'GLTF & OBJ 3D meshes for Three.js web rendering',
      'Multiple camera angles per icon',
    ],
    fileFormat: '.BLEND + .PNG (.ZIP)',
    fileSize: '640 MB',
    version: 'v3.0.0',
    updatedAt: '2026-08-01',
    featured: true,
  },
  {
    id: 'asset-5',
    title: 'Abstract Mesh Gradients HD',
    description: '16 high-dynamic-range 8K mesh wallpapers and dynamic fluid background renders.',
    longDescription: 'Color-calibrated for OLED displays and Mini-LED monitors. Features 8K ultra-wide (32:9) and mobile (9:16) aspect ratios with velvety noise textures.',
    category: '3D & Visual Assets',
    price: 0,
    rating: 4.85,
    reviewsCount: 380,
    salesCount: 9200,
    author: {
      name: 'Pixel Void',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
      badge: 'COMMUNITY CREATOR ⚡',
      verified: true,
    },
    tags: ['Dark Mode', '3D Pack', 'Featured'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download mesh-gradients',
    codeSnippet: `/* Dynamic CSS Gradient mesh snippet */
.mesh-gradient-bg {
  background-color: #09090b;
  background-image: 
    radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.25) 0px, transparent 50%),
    radial-gradient(at 100% 0%, rgba(16, 185, 129, 0.2) 0px, transparent 50%),
    radial-gradient(at 50% 100%, rgba(168, 85, 247, 0.2) 0px, transparent 50%);
  filter: contrast(110%) brightness(95%);
}`,
    features: [
      '16 High-resolution 8K renders (7680x4320px)',
      'Desktop ultra-wide & vertical smartphone dimensions',
      'Lossless 10-bit color profile PNG files',
      'Free for personal & commercial visual design work',
    ],
    fileFormat: '.PNG (8K) + .ZIP',
    fileSize: '410 MB',
    version: 'v1.0.0',
    updatedAt: '2026-05-10',
    featured: false,
  },

  // --- 3. DEVELOPER BOILERPLATES ---
  {
    id: 'asset-6',
    title: 'Next.js 15 Starter Kit with Auth & Stripe',
    description: 'Production-ready Next.js 15 starter boilerplate with Stripe subscriptions, Supabase Auth, & Tailwind v4.',
    longDescription: 'Ship your SaaS in days. Features pre-configured OAuth authentication, Stripe webhook handlers, database ORM setup, transactional email triggers, and Vercel one-click deployment.',
    category: 'Developer Boilerplates',
    price: 79,
    rating: 4.98,
    reviewsCount: 410,
    salesCount: 3650,
    author: {
      name: 'StackLabs Inc.',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['Next.js 15', 'Tailwind CSS', 'TypeScript', 'Stripe', 'Featured'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npx create-vault-app@latest --template nextjs-stripe',
    codeSnippet: `// app/api/checkout/route.ts
import { stripe } from '@/lib/stripe';
import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return new NextResponse('Unauthorized', { status: 401 });

  const checkoutSession = await stripe.checkout.sessions.create({
    customer_email: session.user.email,
    line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
    mode: 'subscription',
    success_url: \`\${process.env.NEXT_PUBLIC_SITE_URL}/dashboard?success=true\`,
    cancel_url: \`\${process.env.NEXT_PUBLIC_SITE_URL}/pricing\`,
  });

  return NextResponse.json({ url: checkoutSession.url });
}`,
    features: [
      'Next.js 15 App Router with Server Actions',
      'Stripe Recurring Billing & One-time Payments',
      'Supabase Database ORM + Auth setup',
      'Pre-built User Settings & Billing Dashboard UI',
      'Tailwind CSS v4 + Shadcn UI component integration',
    ],
    fileFormat: '.ZIP (GitHub Repo)',
    fileSize: '16.8 MB',
    version: 'v4.2.0',
    updatedAt: '2026-08-02',
    featured: true,
  },
  {
    id: 'asset-7',
    title: 'Rust Microservice Template',
    description: 'High-throughput Tokio/Axum REST & gRPC API template with PostgreSQL connection pooling and JWT auth.',
    longDescription: 'Engineered for low-latency backend services requiring sub-millisecond response times. Features automated SQLx migrations, OpenAPI documentation auto-generation, Docker setup, and Prometheus metrics endpoint.',
    category: 'Developer Boilerplates',
    price: 49,
    rating: 4.90,
    reviewsCount: 112,
    salesCount: 980,
    author: {
      name: 'Systems Core',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['Rust', 'TypeScript', 'Featured'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'cargo generate --git asset-vault/rust-microservice',
    codeSnippet: `// src/handlers/auth.rs
use axum::{extract::State, Json};
use crate::{db::DbPool, error::AppResult, models::UserClaims};

pub async fn verify_token_handler(
    State(pool): State<DbPool>,
    Json(payload): Json<TokenRequest>,
) -> AppResult<Json<UserClaims>> {
    let claims = crate::security::verify_jwt(&payload.token)?;
    let user = sqlx::query!("SELECT id, email FROM users WHERE id = $1", claims.sub)
        .fetch_one(&pool)
        .await?;
        
    Ok(Json(UserClaims { sub: user.id, email: user.email }))
}`,
    features: [
      'Axum 0.7 + Tokio async runtime',
      'SQLx PostgreSQL pool with async compile-time checked queries',
      'JWT Authentication & RBAC middleware',
      'Docker Compose multi-stage build setup',
      'Prometheus telemetry & Jaeger distributed tracing hooks',
    ],
    fileFormat: '.ZIP',
    fileSize: '8.2 MB',
    version: 'v1.4.0',
    updatedAt: '2026-07-15',
    featured: false,
  },
  {
    id: 'asset-8',
    title: 'Supabase + AI Assistant SaaS Starter',
    description: 'Full-stack boilerplate with OpenAI streaming, Claude 3.5 support, and Supabase RLS row security.',
    longDescription: 'Build AI wrappers and chat applications with zero friction. Includes vector database embeddings for retrieval-augmented generation (RAG), token usage tracking, and multi-tenant user workspaces.',
    category: 'Developer Boilerplates',
    price: 69,
    rating: 4.87,
    reviewsCount: 174,
    salesCount: 1620,
    author: {
      name: 'Agentic Engineers',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['Next.js 15', 'TypeScript', 'React', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npx create-vault-app@latest --template supabase-ai',
    codeSnippet: `import { OpenAIStream, StreamingTextResponse } from 'ai';
import { createClient } from '@/utils/supabase/server';

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return new Response('Unauthorized', { status: 401 });

  const { prompt } = await req.json();
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    headers: { Authorization: \`Bearer \${process.env.OPENAI_API_KEY}\` },
    body: JSON.stringify({ model: 'gpt-4o', stream: true, messages: [{ role: 'user', content: prompt }] }),
  });
  
  return new StreamingTextResponse(OpenAIStream(res));
}`,
    features: [
      'OpenAI GPT-4o & Anthropic Claude 3.5 streaming hooks',
      'Supabase PgVector embeddings setup for RAG',
      'Subscription limit enforcer middleware',
      'Full TypeScript client SDK',
    ],
    fileFormat: '.ZIP (.TSX)',
    fileSize: '22.1 MB',
    version: 'v2.1.0',
    updatedAt: '2026-07-29',
    featured: false,
  },

  // --- 4. FONTS & TYPOGRAPHY ---
  {
    id: 'asset-9',
    title: 'Gothic Mono Display Font',
    description: 'A sharp, architectural gothic display typeface engineered for modern headlines & tech branding.',
    longDescription: 'Gothic Mono blends high-contrast calligraphic strokes with brutalist geometric proportions. Features 6 weights, variable font axes, and contextual ligatures for luxury & cyberpunk aesthetics.',
    category: 'Fonts & Typography',
    price: 35,
    rating: 4.89,
    reviewsCount: 130,
    salesCount: 1450,
    author: {
      name: 'TypoCraft Foundry',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['Typography', 'Dark Mode', 'Featured'],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    installCommand: 'npm i @vault-fonts/gothic-mono',
    codeSnippet: `@font-face {
  font-family: 'Gothic Mono';
  src: url('/fonts/GothicMono-VF.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
}

.heading-gothic {
  font-family: 'Gothic Mono', monospace;
  font-variation-settings: 'wght' 750;
  letter-spacing: -0.04em;
  text-transform: uppercase;
}`,
    features: [
      '6 Static Weights + Variable Font TTF',
      'Full Latin Extended & Cyrillic character set',
      '450+ Stylistic alternates & discretionary ligatures',
      'Webfont (.WOFF2) & Desktop licenses included',
    ],
    fileFormat: '.TTF + .WOFF2 (.ZIP)',
    fileSize: '14.2 MB',
    version: 'v1.2.0',
    updatedAt: '2026-06-15',
    featured: true,
  },
  {
    id: 'asset-10',
    title: 'Neo-Grotesk Variable Typeface',
    description: 'Clean, Swiss-inspired variable font family designed for high-density user interfaces and editorial layouts.',
    longDescription: 'Meticulously crafted for legibility on small displays. Features optical size adjustments, tabular numbers for pricing grids, and 12 distinct font styles.',
    category: 'Fonts & Typography',
    price: 0,
    rating: 4.94,
    reviewsCount: 530,
    salesCount: 11400,
    author: {
      name: 'Vercel Studio Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'PRO VERIFIED ⚡',
      verified: true,
    },
    tags: ['Typography', 'Featured'],
    image: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npm i @vault-fonts/neo-grotesk',
    codeSnippet: `/* Smooth optical weight animation on hover */
.neo-grotesk-var {
  font-family: 'Neo Grotesk Variable', sans-serif;
  font-variation-settings: 'wght' 400, 'opsz' 14;
  transition: font-variation-settings 0.3s ease;
}

.neo-grotesk-var:hover {
  font-variation-settings: 'wght' 700, 'opsz' 28;
}`,
    features: [
      '100% Free download for web & print applications',
      'Variable font weight axis (100 to 900)',
      'Tabular figures for financial & data tables',
      'WOFF2 optimized web font binaries',
    ],
    fileFormat: '.WOFF2 + .OTF',
    fileSize: '9.5 MB',
    version: 'v2.0.0',
    updatedAt: '2026-07-01',
    featured: false,
  },

  // --- 5. SHADERS & MICRO-ANIMATIONS ---
  {
    id: 'asset-11',
    title: 'Three.js Particle Background Collection',
    description: 'Hardware-accelerated WebGL fragment shaders & React Three Fiber particle field components.',
    longDescription: 'Transform static landing page backgrounds into dynamic, interactive 60 FPS particle grids. Includes mouse interaction physics, customizable velocity fields, and bloom post-processing controls.',
    category: 'Shaders & Micro-Animations',
    price: 39,
    rating: 4.93,
    reviewsCount: 165,
    salesCount: 1980,
    author: {
      name: 'ShaderLab Matrix',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['Three.js', 'Shaders', 'GLSL', 'React', 'Featured'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npm i @vault-shaders/particles-three',
    codeSnippet: `// shaders/particlesFragment.glsl
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;

void main() {
  float dist = distance(gl_PointCoord, vec2(0.5));
  if (dist > 0.5) discard;
  
  float alpha = smoothstep(0.5, 0.0, dist) * (0.6 + 0.4 * sin(uTime * 2.0));
  gl_FragColor = vec4(uColor, alpha);
}`,
    features: [
      '12 Production-ready GLSL fragment shaders',
      'React Three Fiber (R3F) & Vanilla Three.js wrappers',
      '60 FPS Hardware-accelerated GPU instancing',
      'Customizable uniforms (Color, Density, Dispersion speed)',
    ],
    fileFormat: '.GLSL + .TSX',
    fileSize: '12.4 MB',
    version: 'v2.1.0',
    updatedAt: '2026-07-20',
    featured: true,
  },
  {
    id: 'asset-12',
    title: 'Framer Motion Preset Vault',
    description: '30+ spring physics presets, magnetic button hooks, & smooth page transition wrappers.',
    longDescription: 'Save hundreds of hours configuring UI micro-animations. Drop-in React hooks and components for modal popovers, staggered list items, drawer slides, and hover cards.',
    category: 'Shaders & Micro-Animations',
    price: 24,
    rating: 4.86,
    reviewsCount: 88,
    salesCount: 1340,
    author: {
      name: 'Motion Crafts',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['Framer Motion', 'React', 'Tailwind CSS', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npx asset-vault add motion-presets',
    codeSnippet: `import { motion } from 'framer-motion';

export const springModalVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 15 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 350, damping: 25 }
  },
  exit: { opacity: 0, scale: 0.95, y: 10 }
};

export function MotionCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={springModalVariants} initial="hidden" animate="visible" exit="exit">
      {children}
    </motion.div>
  );
}`,
    features: [
      '30+ Framer Motion animation presets',
      'Custom React hooks for magnetic cursor tracking',
      'Accessible reduced-motion preference fallbacks',
      'TypeScript strict typing for animation props',
    ],
    fileFormat: '.TSX',
    fileSize: '3.8 MB',
    version: 'v1.4.0',
    updatedAt: '2026-06-25',
    featured: false,
  },

  // --- 6. DESIGN SYSTEMS ---
  {
    id: 'asset-13',
    title: 'Figma Enterprise Tokens Kit',
    description: 'Comprehensive Figma design tokens kit with Auto-Layout 5.0, variables, & dark mode color palettes.',
    longDescription: 'Built for enterprise SaaS teams. Features over 1,200 component variants, global color and spacing tokens, nested slot components, and automated code export bindings.',
    category: 'Design Systems',
    price: 89,
    rating: 4.97,
    reviewsCount: 290,
    salesCount: 2750,
    author: {
      name: 'Vercel Studio Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'PRO VERIFIED ⚡',
      verified: true,
    },
    tags: ['Figma', 'Tailwind CSS', 'Dark Mode', 'Featured'],
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault sync figma-tokens',
    codeSnippet: `// Figma Tokens JSON Export Schema
{
  "color": {
    "brand": {
      "primary": { "value": "#10b981", "type": "color" },
      "surface": { "value": "#09090b", "type": "color" }
    }
  },
  "spacing": {
    "sm": { "value": "8px", "type": "spacing" },
    "md": { "value": "16px", "type": "spacing" }
  }
}`,
    features: [
      '1,200+ Figma component variants',
      'Figma Variables (Color modes, Spacing, Radius, Elevation)',
      'Auto-Layout 5.0 ready with min/max constraint rules',
      'Tokens Studio sync compatibility (.json)',
      'Free lifetime library update sync',
    ],
    fileFormat: '.FIG (.ZIP)',
    fileSize: '92 MB',
    version: 'v3.1.0',
    updatedAt: '2026-07-22',
    featured: true,
  },
  {
    id: 'asset-14',
    title: 'Quantum Design Token System & Tailwind Plugin',
    description: 'Design system tokens exporter with seamless Tailwind CSS v4 auto-generation plugin.',
    longDescription: 'Bridge the gap between design and production code. Automatically maps Figma token variables to Tailwind CSS utility classes and TypeScript theme constants.',
    category: 'Design Systems',
    price: 45,
    rating: 4.84,
    reviewsCount: 72,
    salesCount: 890,
    author: {
      name: 'Systemic Architecture',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      badge: 'VERIFIED CREATOR ⚡',
      verified: true,
    },
    tags: ['Figma', 'Tailwind CSS', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'code',
    installCommand: 'npm i @quantum/tailwind-plugin',
    codeSnippet: `// tailwind.config.ts extension generated by Quantum Tokens
import plugin from 'tailwindcss/plugin';
import tokens from './quantum.tokens.json';

export default {
  theme: {
    extend: {
      colors: tokens.colors,
      borderRadius: tokens.radii,
      boxShadow: tokens.shadows,
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.glass-quantum': {
          backdropFilter: 'blur(16px)',
          borderColor: 'rgba(255, 255, 255, 0.1)',
        },
      });
    }),
  ],
};`,
    features: [
      'Automated Figma-to-Tailwind build CLI tool',
      'TypeScript theme definitions compiler',
      'Style Dictionary setup configuration',
      'Full documentation & example apps included',
    ],
    fileFormat: '.TS + .FIG',
    fileSize: '34 MB',
    version: 'v1.5.0',
    updatedAt: '2026-06-18',
    featured: false,
  },

  // --- 7. WALLPAPERS & VISUALS (FREE & $1 WALLHAVEN API WALLPAPERS) ---
  {
    id: 'asset-15',
    title: 'Cyberpunk Grid Matrix 4K Wallpaper',
    description: 'Ultra-high-density dark perspective grid with neon violet and emerald pulse lines.',
    longDescription: 'High-contrast OLED 4K wallpaper featuring volumetric perspective grid lines, ambient light diffusion, and subtle sub-pixel noise. Formatted in 16:9, 21:9, and 32:9 ratios.',
    category: 'Wallpapers & Visuals',
    price: 0,
    rating: 4.95,
    reviewsCount: 420,
    salesCount: 12500,
    author: {
      name: 'Pixel Void',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
      badge: 'FREE GIFT ⚡',
      verified: true,
    },
    tags: ['Wallpaper', 'Neon', '4K', 'Free', 'Techno'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    downloadUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=2400&auto=format&fit=crop&q=100',
    screenshotGallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download cyberpunk-grid',
    codeSnippet: `/* CSS Desktop Wallpaper Background Utility */
body.cyberpunk-theme {
  background-color: #050508;
  background-image: 
    linear-gradient(to right, rgba(16, 185, 129, 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(139, 92, 246, 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  background-position: center center;
}`,
    features: [
      '100% Free 8K UHD Lossless PNG renders',
      'Dual & Triple Monitor ultrawide formats (32:9)',
      'Subtle grain texture overlay included',
      'Mobile phone vertical renders (9:16)',
    ],
    fileFormat: '.PNG (8K / 4K) + .ZIP',
    fileSize: '380 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: true,
  },

  // --- WALLHAVEN $1 WALLPAPERS ---
  {
    id: 'asset-20',
    title: 'Wallhaven Cyberpunk Megacity 4K',
    description: 'High-density futuristic megacity skyline with neon signboards & rain-slicked streets.',
    longDescription: 'Curated direct from Wallhaven API. Photorealistic 4K master rendering of subterranean futuristic city towers, high-voltage neon billboards, and ambient rain haze.',
    category: 'Wallpapers & Visuals',
    price: 1,
    rating: 4.97,
    reviewsCount: 580,
    salesCount: 14200,
    author: {
      name: 'Wallhaven Vault',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      badge: 'WALLHAVEN PRO ⚡',
      verified: true,
    },
    tags: ['Wallhaven', 'Wallpaper', '4K', 'Cyberpunk', 'Featured'],
    image: 'https://th.wallhaven.cc/lg/p8/p8j29p.jpg',
    downloadUrl: 'https://w.wallhaven.cc/full/p8/wallhaven-p8j29p.jpg',
    screenshotGallery: [
      'https://th.wallhaven.cc/lg/p8/p8j29p.jpg',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download wallhaven-p8j29p',
    codeSnippet: `/* Wallhaven 4K Wallpaper CSS Hook */
.wallhaven-megacity {
  background-image: url('https://w.wallhaven.cc/full/p8/wallhaven-p8j29p.jpg');
  background-size: cover;
  background-position: center;
}`,
    features: [
      'Official Wallhaven 4K Ultra-HD resolution (3840x2160)',
      'Uncompressed high-contrast color calibration',
      'Priced at just $1 special promotional tier',
      'Includes dual-monitor wide crop fallback',
    ],
    fileFormat: 'Wallhaven 4K (.JPG)',
    fileSize: '3.4 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: true,
  },
  {
    id: 'asset-21',
    title: 'Wallhaven Blade Runner Metropolis 4K',
    description: 'Deep obsidian futuristic metropolis canvas with luminous cyan and crimson light trails.',
    longDescription: 'Curated from Wallhaven API. Atmospheric cinematic render inspired by classic cyberpunk cinema. Designed to reduce eye strain on high-definition OLED displays.',
    category: 'Wallpapers & Visuals',
    price: 1,
    rating: 4.93,
    reviewsCount: 390,
    salesCount: 9400,
    author: {
      name: 'Wallhaven Vault',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      badge: 'WALLHAVEN PRO ⚡',
      verified: true,
    },
    tags: ['Wallhaven', 'Wallpaper', '4K', 'Neon', 'Dark Mode'],
    image: 'https://th.wallhaven.cc/lg/6k/6k2ogx.jpg',
    downloadUrl: 'https://w.wallhaven.cc/full/6k/wallhaven-6k2ogx.jpg',
    screenshotGallery: [
      'https://th.wallhaven.cc/lg/6k/6k2ogx.jpg',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download wallhaven-6k2ogx',
    codeSnippet: `/* Wallhaven Metropolis CSS Hook */
.wallhaven-metropolis {
  background-image: url('https://w.wallhaven.cc/full/6k/wallhaven-6k2ogx.jpg');
  background-size: cover;
  background-position: center;
}`,
    features: [
      'Wallhaven 4K Resolution (3840x2160px)',
      'Rich contrast profile for dark desktop setups',
      'Instant $1 single checkout download',
      'Commercial royalty-free desktop license',
    ],
    fileFormat: 'Wallhaven 4K (.JPG)',
    fileSize: '6.4 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: true,
  },
  {
    id: 'asset-22',
    title: 'Wallhaven Futuristic Neon Alley 4K',
    description: 'Rain-slicked cyberpunk street alleyway illuminated by glowing neon signboards.',
    longDescription: 'High-definition Wallhaven API wallpaper featuring realistic puddle reflections, Japanese typography signs, and volumetric neon lighting.',
    category: 'Wallpapers & Visuals',
    price: 1,
    rating: 4.91,
    reviewsCount: 290,
    salesCount: 7800,
    author: {
      name: 'Wallhaven Vault',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      badge: 'WALLHAVEN PRO ⚡',
      verified: true,
    },
    tags: ['Wallhaven', 'Wallpaper', '4K', 'Neon', 'Techno'],
    image: 'https://th.wallhaven.cc/lg/wy/wy1lyr.jpg',
    downloadUrl: 'https://w.wallhaven.cc/full/wy/wallhaven-wy1lyr.jpg',
    screenshotGallery: [
      'https://th.wallhaven.cc/lg/wy/wy1lyr.jpg',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download wallhaven-wy1lyr',
    codeSnippet: `/* Wallhaven Neon Alley CSS Hook */
.wallhaven-neon-alley {
  background-image: url('https://w.wallhaven.cc/full/wy/wallhaven-wy1lyr.jpg');
  background-size: cover;
  background-position: center;
}`,
    features: [
      'Ultra High-Resolution 4K render (3840x2160)',
      'OLED-optimized deep dark levels',
      'Promotional $1 price point',
    ],
    fileFormat: 'Wallhaven 4K (.JPG)',
    fileSize: '7.4 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: false,
  },
  {
    id: 'asset-23',
    title: 'Wallhaven Cyber Samurai Ultra-HD',
    description: 'High-contrast futuristic cybernetic character masterwork in 4K resolution.',
    longDescription: 'Featured Wallhaven artwork showcasing high-contrast cybernetic armor, glowing laser visor reflections, and atmospheric smoke particles.',
    category: 'Wallpapers & Visuals',
    price: 1,
    rating: 4.96,
    reviewsCount: 410,
    salesCount: 11200,
    author: {
      name: 'Wallhaven Vault',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      badge: 'WALLHAVEN PRO ⚡',
      verified: true,
    },
    tags: ['Wallhaven', 'Wallpaper', '4K', 'Cyberpunk', 'Featured'],
    image: 'https://th.wallhaven.cc/lg/p8/p8w8rj.jpg',
    downloadUrl: 'https://w.wallhaven.cc/full/p8/wallhaven-p8w8rj.jpg',
    screenshotGallery: [
      'https://th.wallhaven.cc/lg/p8/p8w8rj.jpg',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download wallhaven-p8w8rj',
    codeSnippet: `/* Wallhaven Cyber Samurai CSS Hook */
.wallhaven-samurai {
  background-image: url('https://w.wallhaven.cc/full/p8/wallhaven-p8w8rj.jpg');
  background-size: cover;
  background-position: center;
}`,
    features: [
      '4K Resolution (3840x2160)',
      'Lossless color dynamic range',
      'Priced at $1 for launch special',
    ],
    fileFormat: 'Wallhaven 4K (.JPG)',
    fileSize: '8.5 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: true,
  },
  {
    id: 'asset-24',
    title: 'Wallhaven Ultrawide Neon Skyline 21:9',
    description: 'Panoramic 3440x1440 ultrawide wallpaper of futuristic high-rise neon skybridges.',
    longDescription: 'Tailored for ultrawide 21:9 monitors (3440x1440). Features panoramic cyber city towers, glowing energy grids, and flying transport vehicles.',
    category: 'Wallpapers & Visuals',
    price: 1,
    rating: 4.94,
    reviewsCount: 340,
    salesCount: 8900,
    author: {
      name: 'Wallhaven Vault',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      badge: 'WALLHAVEN PRO ⚡',
      verified: true,
    },
    tags: ['Wallhaven', 'Wallpaper', '4K', 'Techno', 'Featured'],
    image: 'https://th.wallhaven.cc/lg/1j/1jrkjv.jpg',
    downloadUrl: 'https://w.wallhaven.cc/full/1j/wallhaven-1jrkjv.png',
    screenshotGallery: [
      'https://th.wallhaven.cc/lg/1j/1jrkjv.jpg',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download wallhaven-1jrkjv',
    codeSnippet: `/* Wallhaven Ultrawide PNG Hook */
.wallhaven-ultrawide {
  background-image: url('https://w.wallhaven.cc/full/1j/wallhaven-1jrkjv.png');
  background-size: cover;
  background-position: center;
}`,
    features: [
      'Ultrawide 21:9 Native Aspect Ratio (3440x1440px)',
      'Uncompressed PNG image container',
      'Only $1 direct download',
    ],
    fileFormat: 'Wallhaven Ultrawide (.PNG)',
    fileSize: '11.0 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: true,
  },
  {
    id: 'asset-25',
    title: 'Wallhaven Blackout 2049 8K Master',
    description: 'Ultra-high-definition 5120x2880 (8K) wallpaper of obsidian brutalist towers and rain caustics.',
    longDescription: 'The flagship Wallhaven 8K wallpaper file (5120x2880 resolution). Crisp detail for Retina 5K displays, Apple Studio Displays, and 8K TV setups.',
    category: 'Wallpapers & Visuals',
    price: 1,
    rating: 4.98,
    reviewsCount: 620,
    salesCount: 16800,
    author: {
      name: 'Wallhaven Vault',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      badge: 'WALLHAVEN PRO ⚡',
      verified: true,
    },
    tags: ['Wallhaven', 'Wallpaper', '4K', 'Dark Mode', 'Featured'],
    image: 'https://th.wallhaven.cc/lg/kw/kwrdo1.jpg',
    downloadUrl: 'https://w.wallhaven.cc/full/kw/wallhaven-kwrdo1.jpg',
    screenshotGallery: [
      'https://th.wallhaven.cc/lg/kw/kwrdo1.jpg',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download wallhaven-kwrdo1',
    codeSnippet: `/* Wallhaven 8K Master CSS Hook */
.wallhaven-8k-master {
  background-image: url('https://w.wallhaven.cc/full/kw/wallhaven-kwrdo1.jpg');
  background-size: cover;
  background-position: center;
}`,
    features: [
      'Extreme 8K UHD Resolution (5120x2880px)',
      '10-bit Color calibrated master file',
      'Exclusive $1 promotional download',
    ],
    fileFormat: 'Wallhaven 8K (.JPG)',
    fileSize: '10.2 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: true,
  },
  {
    id: 'asset-26',
    title: 'Wallhaven Cyber Tether Glitch 4K',
    description: 'Cybernetic floating data tether with ambient violet particle haze & scanline shaders.',
    longDescription: 'High-contrast Wallhaven wallpaper featuring floating neon data nodes, digital glitch displacement, and deep black space aesthetics.',
    category: 'Wallpapers & Visuals',
    price: 1,
    rating: 4.89,
    reviewsCount: 210,
    salesCount: 5900,
    author: {
      name: 'Wallhaven Vault',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
      badge: 'WALLHAVEN PRO ⚡',
      verified: true,
    },
    tags: ['Wallhaven', 'Wallpaper', 'Neon', 'Techno'],
    image: 'https://th.wallhaven.cc/lg/ym/ym1wp7.jpg',
    downloadUrl: 'https://w.wallhaven.cc/full/ym/wallhaven-ym1wp7.jpg',
    screenshotGallery: [
      'https://th.wallhaven.cc/lg/ym/ym1wp7.jpg',
    ],
    previewType: 'image',
    installCommand: 'npx asset-vault download wallhaven-ym1wp7',
    codeSnippet: `/* Wallhaven Glitch Tether CSS Hook */
.wallhaven-glitch-tether {
  background-image: url('https://w.wallhaven.cc/full/ym/wallhaven-ym1wp7.jpg');
  background-size: cover;
  background-position: center;
}`,
    features: [
      'Full HD / 4K Crisp Renders (1920x1080)',
      'Custom glitch shader palette',
      'Priced at $1',
    ],
    fileFormat: 'Wallhaven Full HD (.JPG)',
    fileSize: '1.2 MB',
    version: 'v1.0.0',
    updatedAt: '2026-08-03',
    featured: false,
  },
];
