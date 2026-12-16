import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Vineet Dhiman | Lead Full Stack AI Engineer",
  description: "Lead Full Stack AI Engineer with 8+ years building secure, scalable web platforms, AI agents, LLM orchestration, MCP integrations, Python, Node.js/TypeScript, React, and AWS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth dark ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className={`${inter.className} bg-[#050508] text-zinc-100 antialiased selection:bg-cyan-400/30 selection:text-cyan-100`}>
        {children}
      </body>
    </html>
  );
}
