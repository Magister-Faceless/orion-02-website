"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Download, 
  Brain, 
  Zap, 
  BarChart3, 
  Layout, 
  Search, 
  FileText, 
  Shield, 
  Cpu, 
  ArrowRight,
  ChevronDown,
  Users,
  FlaskConical,
  Code,
  PenTool
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const fadeInUpTransition = { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] };

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: "Hierarchical Agent System",
      description: "Deep AI agents that plan, delegate, and execute complex multi-step tasks autonomously.",
      color: "cyan"
    },
    {
      icon: Zap,
      title: "80+ Specialized Tools",
      description: "Research, analysis, and content creation tools at your fingertips.",
      color: "purple"
    },
    {
      icon: BarChart3,
      title: "Data Analysis Platform",
      description: "Statistical engine with ML capabilities and AI-powered insights.",
      color: "pink"
    },
    {
      icon: Layout,
      title: "Studio System",
      description: "18 studio types for visual content: slides, diagrams, charts, and more.",
      color: "cyan"
    },
    {
      icon: Search,
      title: "Internet Search Integration",
      description: "Access to paid APIs and free academic sources with 250M+ papers.",
      color: "purple"
    },
    {
      icon: FileText,
      title: "Document Processing",
      description: "OCR, PDF export, and large document handling with semantic pagination.",
      color: "pink"
    }
  ];

  const userTypes = [
    { icon: FlaskConical, label: "Researchers", desc: "Literature review, data analysis, academic writing" },
    { icon: BarChart3, label: "Data Scientists", desc: "Statistical analysis, ML model building, visualization" },
    { icon: Code, label: "Engineers", desc: "Code review, documentation, architecture analysis" },
    { icon: PenTool, label: "Content Creators", desc: "Presentations, reports, visual content" },
    { icon: Users, label: "Knowledge Workers", desc: "Note-taking, organization, synthesis" }
  ];

  const stats = [
    { value: "80+", label: "Specialized Tools" },
    { value: "18", label: "Studio Types" },
    { value: "15", label: "Statistical Analyses" },
    { value: "250M+", label: "Academic Papers" }
  ];

  return (
    <main className="min-h-screen bg-[#050508] overflow-hidden">
      <Navbar />

      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-grid animate-grid opacity-30" />
        <div className="absolute inset-0 bg-radial-gradient" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            {...fadeInUp}
            transition={fadeInUpTransition}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
          >
            <span className="text-white">Your AI</span>
            <br />
            <span className="text-gradient">Organisation</span>
          </motion.h1>

          <motion.p 
            {...fadeInUp}
            transition={{ delay: 0.2, ...fadeInUpTransition }}
            className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Ready to deploy teams of AI Agents. Complete almost any task. 
            Deep Research, Analyse Data, Visualise Content. No complex setup.
          </motion.p>

          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.4, ...fadeInUpTransition }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              href="/download"
              className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-semibold text-white text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105 flex items-center gap-3"
            >
              <Download className="w-5 h-5" />
              Download for Windows
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/docs"
              className="px-8 py-4 glass border-glow rounded-xl font-semibold text-zinc-300 text-lg hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
            >
              View Documentation
            </Link>
          </motion.div>

          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.6, ...fadeInUpTransition }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-zinc-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-zinc-600 animate-bounce" />
          </motion.div>
        </div>
      </section>

      <section id="features" className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Core <span className="text-gradient">Capabilities</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Everything you need for complex cognitive work, powered by state-of-the-art AI.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group relative p-8 glass rounded-2xl border border-zinc-800/50 hover:border-cyan-500/30 transition-all duration-500"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${
                  feature.color === 'cyan' ? 'from-cyan-500/20 to-cyan-600/10' :
                  feature.color === 'purple' ? 'from-purple-500/20 to-purple-600/10' :
                  'from-pink-500/20 to-pink-600/10'
                } flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-7 h-7 ${
                    feature.color === 'cyan' ? 'text-cyan-400' :
                    feature.color === 'purple' ? 'text-purple-400' :
                    'text-pink-400'
                  }`} />
                </div>
                <h3 className="relative text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="relative text-zinc-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-500/10 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Built for <span className="text-gradient">Professionals</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Orion adapts to your workflow, whether you&apos;re researching, coding, or creating.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {userTypes.map((user, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group p-6 glass rounded-2xl border border-zinc-800/50 hover:border-purple-500/30 text-center transition-all duration-500 hover:scale-105"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 flex items-center justify-center">
                  <user.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{user.label}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">{user.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why <span className="text-gradient">Orion?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-2xl border border-zinc-800/50"
            >
              <Shield className="w-10 h-10 text-cyan-400 mb-6" />
              <h3 className="text-xl font-semibold text-white mb-4">Disk-First Design</h3>
              <p className="text-zinc-400 leading-relaxed">
                All data stored locally in your project folder. No hidden cloud sync. You own and control everything.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-2xl border border-zinc-800/50"
            >
              <Cpu className="w-10 h-10 text-purple-400 mb-6" />
              <h3 className="text-xl font-semibold text-white mb-4">Progressive Skill Disclosure</h3>
              <p className="text-zinc-400 leading-relaxed">
                Start with base capabilities and expand with built-in skills. Create and share custom skills.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-2xl border border-zinc-800/50"
            >
              <Brain className="w-10 h-10 text-pink-400 mb-6" />
              <h3 className="text-xl font-semibold text-white mb-4">Tool-Using Agents</h3>
              <p className="text-zinc-400 leading-relaxed">
                LLM-driven tool selection and execution with structured JSON schemas and validated handlers.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-32">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-0 right-0 h-[500px] bg-gradient-to-t from-cyan-500/10 via-purple-500/5 to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to <span className="text-gradient">Transform</span> Your Workflow?
            </h2>
            <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
              Join the future of AI-powered project management. Download Orion today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/download"
                className="group px-10 py-5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-semibold text-white text-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105 flex items-center gap-3"
              >
                <Download className="w-6 h-6" />
                Download Now
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
