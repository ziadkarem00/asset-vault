'use client';

import React, { useState } from 'react';
import { Box, Send, ShieldCheck, Terminal, Globe, Share2, Sparkles, Code2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast('Subscribed to Vault Weekly updates!', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/80 text-zinc-400 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Status */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 p-0.5">
                <div className="w-full h-full bg-zinc-950 rounded-[6px] flex items-center justify-center">
                  <Box className="w-4 h-4 text-white" />
                </div>
              </div>
              <span className="font-extrabold tracking-wider text-white text-base font-mono">
                ASSET <span className="text-emerald-400">//</span> VAULT
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Curated digital infrastructure for engineers & creators. Premium UI kits, boilerplates, 3D icons, and fonts.
            </p>

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Vault Nodes Operational</span>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-3 text-xs">
            <h4 className="font-mono font-bold text-white text-sm">MARKETPLACE</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">UI Kits & Design Systems</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Next.js Boilerplates</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Gothic & Modern Fonts</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">3D Icon Packs</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">WebGL Shaders & VFX</a></li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="space-y-3 text-xs">
            <h4 className="font-mono font-bold text-white text-sm">RESOURCES</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Commercial License Terms</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Sell Your Digital Assets</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Creator Documentation</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">System Status Log</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy & Terms</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3 md:col-span-1">
            <h4 className="font-mono font-bold text-white text-sm">VAULT WEEKLY</h4>
            <p className="text-xs text-zinc-500">
              Get notified when new curated digital assets drop every Tuesday.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@domain.com"
                className="w-full px-3 py-2 bg-zinc-900 text-xs text-white placeholder-zinc-600 border border-zinc-800 rounded-xl focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors"
                title="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Middle Portfolio Branding Bar */}
        <div className="pt-6 border-t border-zinc-900/80 flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/50">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 border border-emerald-500/30 text-xs font-mono text-zinc-200 shadow-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>
                Built by <strong className="text-white font-bold">Ziad Karem</strong> // Developed with{' '}
                <span className="text-emerald-400 font-semibold">Vibe Coding</span> &{' '}
                <span className="text-indigo-400 font-semibold">Next.js 15</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/ziadkarem00"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-sm"
              title="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5 text-emerald-400" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ziad-karem-33175a31b/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-sm"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-indigo-400" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 ASSET // VAULT Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors" title="Developer Docs"><Terminal className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white transition-colors" title="Global Network"><Globe className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white transition-colors" title="Share Marketplace"><Share2 className="w-4 h-4" /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
