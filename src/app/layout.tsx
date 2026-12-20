import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "React UI Kit — Accessible components for React & Next.js",
  description:
    "A small, accessible component library built with React, Next.js, TypeScript and Tailwind CSS. Keyboard support, ARIA patterns, dark mode and tests.",
};

// Applies the saved or system theme before paint, so there is no flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
