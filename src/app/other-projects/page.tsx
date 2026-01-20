"use client";

import { motion } from "framer-motion";
import { 
  Download, 
  Monitor, 
  ExternalLink,
  ArrowRight,
  Package,
  FileText,
  Code
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function OtherProjectsPage() {
  const projects = [
    {
      name: "Andromeda",
      description: "Slight modification of the opensource project OpenWork",
      version: "0.0.0",
      icon: Code,
      color: "from-blue-500 to-cyan-600",
      installer: "/Andromeda Setup 0.0.0.exe",
      filename: "Andromeda Setup 0.0.0.exe"
    },
    {
      name: "MyNotes",
      description: "Desktop Version of NoteBookLM",
      version: "1.4.0",
      icon: FileText,
      color: "from-purple-500 to-pink-600",
      installer: "/MyNotes_1.4.0_x64-setup.exe",
      filename: "MyNotes_1.4.0_x64-setup.exe"
    }
  ];

  const handleDownload = (installer: string, filename: string) => {
    const link = document.createElement('a');
    link.href = installer;
    link.download = filename;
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
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
              <Package className="w-4 h-4" />
              Additional Software
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Other <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12">
              Explore additional software projects and tools developed alongside Orion.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                className="glass rounded-3xl border border-zinc-800/50 p-8 md:p-10 relative overflow-hidden hover:border-zinc-700/50 transition-all duration-300"
              >
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.color}/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2`} />
                
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                      <project.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{project.name}</h3>
                      <p className="text-zinc-400">Version {project.version}</p>
                    </div>
                  </div>

                  <p className="text-zinc-300 mb-8 text-lg">
                    {project.description}
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 glass rounded-xl border border-zinc-800/50">
                      <Monitor className="w-5 h-5 text-zinc-400" />
                      <span className="text-zinc-300">Windows x64 Installer</span>
                    </div>

                    <button
                      onClick={() => handleDownload(project.installer, project.filename)}
                      className={`group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r ${project.color} rounded-xl font-semibold text-white text-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105`}
                    >
                      <Download className="w-5 h-5" />
                      Download {project.name}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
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
            <h2 className="text-3xl font-bold text-white mb-8">
              Installation <span className="text-gradient">Instructions</span>
            </h2>
            <div className="space-y-6">
              {[
                { step: 1, title: "Download the installer", desc: "Click the download button for the project you want to install." },
                { step: 2, title: "Run the installer", desc: "Double-click the downloaded .exe file and follow the on-screen instructions." },
                { step: 3, title: "Launch the application", desc: "Open the installed application from your desktop or start menu." },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 glass rounded-2xl border border-zinc-800/50 text-left">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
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

      <Footer />
    </main>
  );
}
