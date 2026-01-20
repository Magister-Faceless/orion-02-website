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
        {children}
      </body>
    </html>
  );
}
