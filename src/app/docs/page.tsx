"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  BookOpen, 
  Rocket, 
  FolderPlus, 
  MessageSquare, 
  AtSign, 
  Layout, 
  Users,
  Sparkles,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const guides = [
  {
    slug: "getting-started",
    title: "Getting Started",
    description: "Set up Orion and configure your API keys to begin your journey.",
    icon: Rocket,
    color: "cyan"
  },
  {
    slug: "creating-projects",
    title: "Creating Projects",
    description: "Learn how to create and organize your work with projects.",
    icon: FolderPlus,
    color: "purple"
  },
  {
    slug: "chat-interface",
    title: "Chat Interface",
    description: "Navigate and use the main chat feature to interact with AI.",
    icon: MessageSquare,
    color: "pink"
  },
  {
    slug: "referencing",
    title: "Referencing with @",
    description: "Use @ symbols to reference files, tools, and agents.",
    icon: AtSign,
    color: "cyan"
  },
  {
    slug: "studio-features",
    title: "Studio Features",
    description: "Create visual content with 18 different studio types.",
    icon: Layout,
    color: "purple"
  },
  {
    slug: "specialist-features",
    title: "Specialist Features",
    description: "Use specialized agents for domain-specific tasks.",
    icon: Users,
    color: "pink"
  },
  {
    slug: "advanced-referencing",
    title: "Advanced Referencing",
    description: "Master the advanced referencing system for precise control.",
    icon: Sparkles,
    color: "cyan"
  }
];

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-[#050508]">
      <Navbar />

      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-radial-gradient" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-8">
              <BookOpen className="w-4 h-4" />
              User Documentation
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Orion <span className="text-gradient">Guides</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Everything you need to know to get the most out of Orion.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {guides.map((guide, i) => (
              <Link
                key={guide.slug}
                href={`/docs/${guide.slug}`}
                className="group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="h-full p-6 glass rounded-2xl border border-zinc-800/50 hover:border-cyan-500/30 transition-all duration-500"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                    guide.color === 'cyan' ? 'from-cyan-500/20 to-cyan-600/10' :
                    guide.color === 'purple' ? 'from-purple-500/20 to-purple-600/10' :
                    'from-pink-500/20 to-pink-600/10'
                  } flex items-center justify-center mb-4`}>
                    <guide.icon className={`w-6 h-6 ${
                      guide.color === 'cyan' ? 'text-cyan-400' :
                      guide.color === 'purple' ? 'text-purple-400' :
                      'text-pink-400'
                    }`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-zinc-400 mb-4 leading-relaxed">
                    {guide.description}
                  </p>
                  <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium">
                    Read Guide
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Quick <span className="text-gradient">Start</span>
            </h2>
            <p className="text-zinc-400 mb-8">
              New to Orion? Follow these steps to get up and running quickly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/docs/getting-started"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
              >
                <Rocket className="w-5 h-5" />
                Start with Getting Started
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/download"
                className="px-6 py-3 glass border-glow rounded-xl font-semibold text-zinc-300 hover:text-cyan-400 transition-all duration-300"
              >
                Download Orion
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
