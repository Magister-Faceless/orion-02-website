"use client";

import { motion } from "framer-motion";
import { Mail, Youtube, Github, Twitter, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const fadeInUpTransition = { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] };

export default function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "orion-ai@outlook.my",
      href: "mailto:orion-ai@outlook.my",
      color: "cyan"
    },
    {
      icon: Youtube,
      label: "YouTube",
      value: "@netflyp",
      href: "https://www.youtube.com/@netflyp",
      color: "red"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "netflypsb/orion",
      href: "https://github.com/netflypsb/orion",
      color: "purple"
    },
    {
      icon: Twitter,
      label: "X (Twitter)",
      value: "@orion_apm",
      href: "https://x.com/orion_apm",
      color: "blue"
    }
  ];

  return (
    <main className="min-h-screen bg-[#050508]">
      <Navbar />

      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-grid animate-grid opacity-30" />
        <div className="absolute inset-0 bg-radial-gradient" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </motion.div>

          <motion.h1 
            {...fadeInUp}
            transition={fadeInUpTransition}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            <span className="text-white">Get in</span>
            <br />
            <span className="text-gradient">Touch</span>
          </motion.h1>

          <motion.p 
            {...fadeInUp}
            transition={{ delay: 0.2, ...fadeInUpTransition }}
            className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-16 leading-relaxed"
          >
            Have questions about Orion? Want to contribute or report issues? 
            Reach out through any of the channels below.
          </motion.p>

          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.4, ...fadeInUpTransition }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto"
          >
            {contactMethods.map((method, i) => (
              <motion.a
                key={i}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.6 }}
                className="group p-6 glass rounded-2xl border border-zinc-800/50 hover:border-cyan-500/30 transition-all duration-500 hover:scale-105"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${
                  method.color === 'cyan' ? 'from-cyan-500/20 to-cyan-600/10' :
                  method.color === 'red' ? 'from-red-500/20 to-red-600/10' :
                  method.color === 'purple' ? 'from-purple-500/20 to-purple-600/10' :
                  'from-blue-500/20 to-blue-600/10'
                } flex items-center justify-center`}>
                  <method.icon className={`w-7 h-7 ${
                    method.color === 'cyan' ? 'text-cyan-400' :
                    method.color === 'red' ? 'text-red-400' :
                    method.color === 'purple' ? 'text-purple-400' :
                    'text-blue-400'
                  }`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{method.label}</h3>
                <p className="text-zinc-400 group-hover:text-cyan-400 transition-colors">{method.value}</p>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 1, ...fadeInUpTransition }}
            className="mt-16 p-8 glass rounded-2xl border border-zinc-800/50 max-w-2xl mx-auto"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Community & Support</h3>
            <p className="text-zinc-400 leading-relaxed mb-4">
              Orion is an open-source project built for the community. We welcome contributions, 
              bug reports, and feature requests from users like you.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              For technical support, please check our documentation first or open an issue on GitHub. 
              For general inquiries, feel free to reach out via email.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
