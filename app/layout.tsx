import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nabil Map Interactive Directory",
  description: "Explore the global entrepreneurship ecosystem across talent, funding, support, growth, and networking.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
