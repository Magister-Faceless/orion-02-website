"use client";

import Link from "next/link";
import { Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-cyan-500/10 bg-[#050508]">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-bold tracking-wider text-white">ORION</span>
              </div>
            <p className="text-zinc-500 text-lg max-w-md leading-relaxed">
              AI-powered IDE for long-horizon cognitive tasks. Built for researchers, data scientists, and knowledge workers.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/download" className="text-zinc-500 hover:text-cyan-400 transition-colors">
                  Download
                </Link>
              </li>
              <li>
                <Link href="/docs" className="text-zinc-500 hover:text-cyan-400 transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-zinc-500 hover:text-cyan-400 transition-colors">
                  Features
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Resources</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/docs/getting-started" className="text-zinc-500 hover:text-cyan-400 transition-colors">
                  Getting Started
                </Link>
              </li>
              <li>
                <Link href="/docs/studio-features" className="text-zinc-500 hover:text-cyan-400 transition-colors">
                  Studio Features
                </Link>
              </li>
              <li>
                <Link href="/docs/specialist-features" className="text-zinc-500 hover:text-cyan-400 transition-colors">
                  Specialists
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Orion. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
