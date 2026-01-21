import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orion - AI-Powered Project Manager",
  description: "An AI-powered IDE designed for long-horizon cognitive tasks. Hierarchical AI agents, 80+ specialized tools, and visual content generation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="bg-yellow-500/10 border-b border-yellow-500/30 text-yellow-400 px-4 py-2 text-center text-sm">
          ⚠️ <strong>Experimental Application:</strong> Orion is in active development. Use with caution and expect bugs and frequent changes.
        </div>
        {children}
      </body>
    </html>
  );
}
