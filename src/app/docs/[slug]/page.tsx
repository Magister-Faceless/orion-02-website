"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight,
  Rocket,
  FolderPlus,
  MessageSquare,
  AtSign,
  Layout,
  Users,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  LucideIcon
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface DocSection {
  title: string;
  content: string;
  list?: string[];
  tips?: string[];
  warnings?: string[];
}

interface DocContent {
  title: string;
  icon: LucideIcon;
  sections: DocSection[];
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
}

const docsContent: Record<string, DocContent> = {
  "getting-started": {
    title: "Getting Started with Orion",
    icon: Rocket,
    sections: [
      {
        title: "System Requirements",
        content: "Before installing Orion, ensure your system meets these requirements:",
        list: [
          "Windows 10 or later",
          "At least 4GB RAM",
          "Internet connection for AI features"
        ]
      },
      {
        title: "Installation",
        content: "Follow these steps to install Orion on your computer:",
        list: [
          "Download the latest Orion installer from our website",
          "Run the installer and follow the on-screen instructions",
          "Launch Orion from your desktop or start menu"
        ]
      },
      {
        title: "API Key Setup",
        content: "Orion works with various AI providers. Here's what you need:",
        list: [
          "OpenRouter (Required): Visit openrouter.ai, sign up, and copy your API key",
          "OpenAI (Optional): For GPT-4 and other OpenAI models",
          "Anthropic (Optional): For Claude models",
          "Google (Optional): For Gemini models"
        ],
        tips: [
          "In Orion, go to Settings > API Keys to configure your keys",
          "Start with just OpenRouter - it gives you access to many models"
        ]
      },
      {
        title: "First Launch",
        content: "After setting up your API keys:",
        list: [
          "Orion will prompt you to create your first project",
          "Follow the project creation wizard",
          "Explore the main interface"
        ]
      },
      {
        title: "Troubleshooting",
        content: "Common issues and solutions:",
        warnings: [
          "If Orion won't connect to AI services, check your API keys in Settings > API Keys",
          "For slow response times, ensure you have a stable internet connection"
        ]
      }
    ],
    next: { slug: "creating-projects", title: "Creating Projects" }
  },
  "creating-projects": {
    title: "Creating Projects in Orion",
    icon: FolderPlus,
    sections: [
      {
        title: "Creating a New Project",
        content: "Projects help you organize your work in Orion:",
        list: [
          "Click the \"+\" button in the top-left corner of the main interface",
          "Select \"New Project\" from the dropdown menu",
          "Enter a project name (e.g., \"My Research Project\")",
          "Optionally add a description for your project",
          "Choose a project template if available",
          "Click \"Create Project\""
        ]
      },
      {
        title: "Project Organization",
        content: "How projects work in Orion:",
        list: [
          "Each project is stored locally on your computer in a dedicated folder",
          "Projects contain all related files, chats, and artifacts",
          "You can switch between projects using the project selector in the header",
          "Use descriptive names to easily identify projects later"
        ]
      },
      {
        title: "Managing Existing Projects",
        content: "Working with your existing projects:",
        list: [
          "Click the current project name to see a list of all projects",
          "Recent projects appear at the top for quick access",
          "Right-click on a project name to pin it to the top",
          "Delete projects you no longer need to keep things organized"
        ],
        tips: [
          "Create separate projects for different topics or clients",
          "Back up important projects to external storage periodically"
        ]
      }
    ],
    prev: { slug: "getting-started", title: "Getting Started" },
    next: { slug: "chat-interface", title: "Chat Interface" }
  },
  "chat-interface": {
    title: "Using the Chat Interface",
    icon: MessageSquare,
    sections: [
      {
        title: "Basic Chat Operations",
        content: "The chat interface is the heart of Orion where you interact with AI:",
        list: [
          "Type your question or instruction in the text box at the bottom",
          "Press Enter or click the send button to submit",
          "Wait for Orion to process your request and generate a response",
          "Scroll up through chat history to review previous conversations"
        ]
      },
      {
        title: "Advanced Chat Features",
        content: "Get more out of your conversations:",
        list: [
          "Press Shift+Enter to add line breaks within your message",
          "Click the retry button to regenerate an alternative answer",
          "Click the copy button on any message to copy it to clipboard",
          "Use the export feature to save chat logs as text files"
        ]
      },
      {
        title: "Formatting Options",
        content: "The chat interface supports Markdown formatting:",
        list: [
          "Use **bold** for bold text",
          "Use *italic* for italic text",
          "Use `code` for inline code snippets",
          "Use ``` for code blocks",
          "Click the attachment icon to upload files"
        ],
        tips: [
          "Be specific with your requests to get better results",
          "Break complex tasks into smaller, focused questions",
          "Use the @ symbol to reference files, tools, or specialists"
        ]
      }
    ],
    prev: { slug: "creating-projects", title: "Creating Projects" },
    next: { slug: "referencing", title: "Referencing with @" }
  },
  "referencing": {
    title: "Referencing Content with @",
    icon: AtSign,
    sections: [
      {
        title: "Understanding the @ Feature",
        content: "The @ symbol allows you to bring specific context into your conversations. When you type @ followed by a name, Orion will include relevant information in your request."
      },
      {
        title: "Referencing Files",
        content: "How to reference files in your project:",
        list: [
          "Start typing a message in the chat",
          "Type \"@\" to trigger the file reference menu",
          "Browse the list of files in your current project",
          "Select the file you want to reference",
          "The file content will be included in your request context"
        ],
        tips: [
          "Only reference files that are relevant to your current question",
          "Large files may take longer to process"
        ]
      },
      {
        title: "Referencing Tools",
        content: "Access specific tools with @:",
        list: [
          "@search: Perform web searches",
          "@files: Access file operations",
          "@code: Execute code snippets",
          "More tools become available based on your project type"
        ]
      },
      {
        title: "Referencing Specialists",
        content: "Engage specialized agents:",
        list: [
          "Data Analyst: Helps analyze datasets and create visualizations",
          "Code Specialist: Assists with coding tasks and reviews",
          "Research Specialist: Helps with research and information gathering",
          "Writing Specialist: Assists with content creation and editing"
        ]
      }
    ],
    prev: { slug: "chat-interface", title: "Chat Interface" },
    next: { slug: "studio-features", title: "Studio Features" }
  },
  "studio-features": {
    title: "Studio Features",
    icon: Layout,
    sections: [
      {
        title: "Accessing Studio",
        content: "Orion Studio is a powerful environment for creating visual content:",
        list: [
          "Click on the \"Studio\" tab in the main navigation panel",
          "If you don't see the Studio tab, enable it in Settings > Features",
          "The Studio dashboard will show your existing studio projects"
        ]
      },
      {
        title: "Creating a Studio Project",
        content: "Start creating visual content:",
        list: [
          "In the Studio dashboard, click \"New Project\"",
          "Give your studio project a name",
          "Select a template if available, or choose \"Blank\"",
          "Click \"Create\" to initialize your studio project"
        ]
      },
      {
        title: "Available Studio Types",
        content: "Orion supports 18 studio types for visual content:",
        list: [
          "Presentations: slides, infographic",
          "Note-taking: cornell, zettelkasten",
          "Diagrams: mindmap, mermaid, concept-map, knowledge-graph",
          "Learning: quiz, flashcard",
          "Analysis: timeline, decision-matrix, argument-map, literature-review",
          "Data: chart, 3d-model",
          "Documents: summary, document-structure"
        ]
      },
      {
        title: "Working with Studio Nodes",
        content: "Studio projects use a node-based workflow:",
        list: [
          "Right-click on the canvas to add nodes",
          "Drag from output to input connectors to link nodes",
          "Double-click a node to configure its parameters",
          "Click \"Run All\" to execute the entire workflow"
        ],
        tips: [
          "Start with simple workflows and gradually increase complexity",
          "Test individual nodes before running the entire workflow"
        ]
      }
    ],
    prev: { slug: "referencing", title: "Referencing with @" },
    next: { slug: "specialist-features", title: "Specialist Features" }
  },
  "specialist-features": {
    title: "Specialist Features",
    icon: Users,
    sections: [
      {
        title: "Understanding Specialists",
        content: "Specialists are dedicated AI agents designed to handle specific types of tasks with greater expertise than general AI models. Unlike the general chat interface, specialists have specialized knowledge and tools tailored to specific tasks."
      },
      {
        title: "Available Specialists",
        content: "Orion includes several specialized agents:"
      },
      {
        title: "Data Analyst Specialist",
        content: "Analyze datasets, create visualizations, and generate insights:",
        list: [
          "Automatic chart generation",
          "Statistical analysis",
          "Data cleaning and transformation",
          "Trend identification"
        ]
      },
      {
        title: "Code Specialist",
        content: "Assist with coding tasks, debugging, and code review:",
        list: [
          "Multi-language support",
          "Code explanation",
          "Bug detection",
          "Performance optimization"
        ]
      },
      {
        title: "Research Specialist",
        content: "Conduct systematic research and fact-checking:",
        list: [
          "Web search integration",
          "Source verification",
          "Citation generation",
          "Information synthesis"
        ]
      },
      {
        title: "Writing Specialist",
        content: "Help with content creation, editing, and formatting:",
        list: [
          "Style adaptation",
          "Grammar and tone improvement",
          "Content structuring",
          "Format conversion"
        ],
        tips: [
          "Be specific about your requirements when starting a specialist session",
          "Use the appropriate specialist for the task at hand",
          "Review and verify specialist outputs for critical applications"
        ]
      }
    ],
    prev: { slug: "studio-features", title: "Studio Features" },
    next: { slug: "advanced-referencing", title: "Advanced Referencing" }
  },
  "advanced-referencing": {
    title: "Advanced Referencing System",
    icon: Sparkles,
    sections: [
      {
        title: "Overview",
        content: "The Advanced Referencing System allows you to explicitly tell Orion which capabilities to use for your tasks. Instead of letting Orion guess, you can directly reference specific skills, specialists, studio features, tools, and tool categories using the @ command."
      },
      {
        title: "Skills (@skill)",
        content: "Reference specific agent skills that Orion has learned:",
        list: [
          "@search-specialist - Use the search methodology skill",
          "@data-analyst - Apply data analysis techniques",
          "@writing-assistant - Use writing enhancement skills"
        ]
      },
      {
        title: "Studio Features (@studio)",
        content: "Reference visualization and creative output types:",
        list: [
          "@mindmap - Visual concept organization",
          "@chart - Data visualization charts",
          "@slides - Presentation slides",
          "@timeline - Chronological displays",
          "@knowledge-graph - Entity relationship diagrams"
        ]
      },
      {
        title: "Tools (@tool)",
        content: "Reference specific tools by name for precise control:",
        list: [
          "@table_extract - Extract data from spreadsheets",
          "@git_commit - Commit changes to version control",
          "@tavily_search - Perform AI-optimized web search",
          "@readFile - Read file contents"
        ]
      },
      {
        title: "Tool Categories (@category)",
        content: "Reference entire categories of tools:",
        list: [
          "@file_operations - File system tools",
          "@search_web - Web search tools",
          "@search_academic - Scholarly research tools",
          "@data_analysis - Data processing and analysis tools",
          "@visualization - Charts and graphing tools"
        ]
      },
      {
        title: "Combining References",
        content: "You can combine multiple references in one message:",
        list: [
          "@search-specialist @academic_search Find peer-reviewed studies",
          "@data-analyst @table_extract Analyze this sales data",
          "@mindmap @concept-map Show relationships between topics"
        ],
        tips: [
          "Use categories when you're unsure of exact tools but know the domain",
          "Experiment with different combinations to see what works best",
          "The reference is a strong hint, not a rigid command"
        ]
      }
    ],
    prev: { slug: "specialist-features", title: "Specialist Features" }
  }
};

export default function DocPage() {
  const params = useParams();
  const slug = params.slug as string;
  const doc = docsContent[slug];

  if (!doc) {
    return (
      <main className="min-h-screen bg-[#050508]">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Page Not Found</h1>
          <p className="text-zinc-400 mb-8">The documentation page you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/docs" className="text-cyan-400 hover:underline">
            Return to Documentation
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const Icon = doc.icon;

  return (
    <main className="min-h-screen bg-[#050508]">
      <Navbar />

      <div className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-grid opacity-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-cyan-400 transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Documentation
            </Link>

            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/10 flex items-center justify-center">
                <Icon className="w-7 h-7 text-cyan-400" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {doc.title}
              </h1>
            </div>

            <div className="space-y-12">
              {doc.sections.map((section, i) => (
                <motion.section
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl border border-zinc-800/50 p-8"
                >
                  <h2 className="text-2xl font-semibold text-white mb-4">
                    {section.title}
                  </h2>
                  <p className="text-zinc-400 leading-relaxed mb-4">
                    {section.content}
                  </p>

                  {section.list && (
                    <ul className="space-y-3 mb-4">
                      {section.list.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span className="text-zinc-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.tips && (
                    <div className="mt-6 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
                      <div className="flex items-center gap-2 text-cyan-400 font-medium mb-2">
                        <Lightbulb className="w-5 h-5" />
                        Tips
                      </div>
                      <ul className="space-y-2">
                        {section.tips.map((tip, j) => (
                          <li key={j} className="text-zinc-400 text-sm">
                            • {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {section.warnings && (
                    <div className="mt-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                      <div className="flex items-center gap-2 text-amber-400 font-medium mb-2">
                        <AlertCircle className="w-5 h-5" />
                        Troubleshooting
                      </div>
                      <ul className="space-y-2">
                        {section.warnings.map((warning, j) => (
                          <li key={j} className="text-zinc-400 text-sm">
                            • {warning}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.section>
              ))}
            </div>

            <div className="mt-12 flex items-center justify-between">
              {doc.prev ? (
                <Link
                  href={`/docs/${doc.prev.slug}`}
                  className="group flex items-center gap-3 p-4 glass rounded-xl border border-zinc-800/50 hover:border-cyan-500/30 transition-all"
                >
                  <ArrowLeft className="w-5 h-5 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                  <div>
                    <div className="text-xs text-zinc-500">Previous</div>
                    <div className="text-white group-hover:text-cyan-400 transition-colors">{doc.prev.title}</div>
                  </div>
                </Link>
              ) : <div />}
              
              {doc.next ? (
                <Link
                  href={`/docs/${doc.next.slug}`}
                  className="group flex items-center gap-3 p-4 glass rounded-xl border border-zinc-800/50 hover:border-cyan-500/30 transition-all"
                >
                  <div className="text-right">
                    <div className="text-xs text-zinc-500">Next</div>
                    <div className="text-white group-hover:text-cyan-400 transition-colors">{doc.next.title}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                </Link>
              ) : <div />}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
