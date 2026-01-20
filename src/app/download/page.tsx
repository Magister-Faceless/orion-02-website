"use client";

import { motion } from "framer-motion";
import { 
  Download, 
  Monitor, 
  Shield, 
  Cpu, 
  HardDrive,
  Wifi,
  CheckCircle2,
  ArrowRight,
  FileDown
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DownloadPage() {
  const systemRequirements = [
    { icon: Monitor, label: "Operating System", value: "Windows 10 or later" },
    { icon: Cpu, label: "Processor", value: "64-bit processor" },
    { icon: HardDrive, label: "Memory", value: "At least 4GB RAM" },
    { icon: Wifi, label: "Internet", value: "Required for AI features" },
  ];

  const features = [
    "Hierarchical AI Agent System",
    "80+ Specialized Tools",
    "Data Analysis Platform with ML",
    "18 Studio Types for Visual Content",
    "Internet Search Integration",
    "Document Processing & OCR",
    "Local Disk-First Storage",
    "Progressive Skill System",
  ];

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Orion_0.0.0_x64-setup.exe';
    link.download = 'Orion_0.0.0_x64-setup.exe';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExperimentalDownload = () => {
    const link = document.createElement('a');
    link.href = '/Orion_0.0.0_x64-setup.exe';
    link.download = 'Orion_0.0.0_x64-setup.exe';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-[#050508]">
      <Navbar />

      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-radial-gradient" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-8">
              <FileDown className="w-4 h-4" />
              Version 0.0.0 - Windows x64
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Download <span className="text-gradient">Orion</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12">
              Get started with the AI-powered IDE designed for long-horizon cognitive tasks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass rounded-3xl border border-cyan-500/20 p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
                <div className="relative flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-grow text-center md:text-left">
                  <h2 className="text-3xl font-bold text-white mb-2">Orion for Windows</h2>
                  <p className="text-zinc-400 mb-6">
                    64-bit installer • Version 0.0.0
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={handleDownload}
                      className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-semibold text-white text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
                    >
                      <Download className="w-5 h-5" />
                      Download Installer
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      onClick={handleExperimentalDownload}
                      className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl font-semibold text-white text-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105"
                    >
                      <Download className="w-5 h-5" />
                      Experimental Version
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                  <p className="text-orange-400 text-sm mt-4">
                    <strong>Experimental Version:</strong> Contains new features that have not been extensively tested. Expect breaking bugs and instability.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">
                System <span className="text-gradient">Requirements</span>
              </h2>
              <div className="space-y-4">
                {systemRequirements.map((req, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 glass rounded-xl border border-zinc-800/50"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/10 flex items-center justify-center">
                      <req.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-sm text-zinc-500">{req.label}</div>
                      <div className="text-white font-medium">{req.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-8">
                What&apos;s <span className="text-gradient">Included</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 glass rounded-lg border border-zinc-800/50"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span className="text-zinc-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Installation <span className="text-gradient">Guide</span>
            </h2>
            <div className="space-y-6">
              {[
                { step: 1, title: "Download the installer", desc: "Click the download button above to get the Orion installer (.exe file)." },
                { step: 2, title: "Run the installer", desc: "Double-click the downloaded file and follow the on-screen instructions." },
                { step: 3, title: "Launch Orion", desc: "Open Orion from your desktop or start menu after installation completes." },
                { step: 4, title: "Configure API keys", desc: "Go to Settings > API Keys and add your OpenRouter API key to enable AI features." },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 glass rounded-2xl border border-zinc-800/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-zinc-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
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
            className="glass rounded-3xl border border-purple-500/20 p-8 md:p-12 text-center"
          >
            <Shield className="w-12 h-12 text-purple-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-4">Your Data, Your Control</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Orion uses a disk-first architecture. All your project data is stored locally in a <code className="px-2 py-1 bg-zinc-800 rounded text-cyan-400">.orion/</code> directory within your project folder. No hidden cloud sync—you own and control everything.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
