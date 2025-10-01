import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My CV",
  description: "Personal CV built with Next.js and TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv" className="scroll-smooth">
      <body className="bg-sky-300 text-black-950">{children}</body>
    </html>
  );
}
