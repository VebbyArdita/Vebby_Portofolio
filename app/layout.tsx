import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vebby Ardita Manalu | IT, Web Development & Administration Portfolio",
  description:
    "Vebby Ardita Manalu - Information Systems graduate from Universitas Sam Ratulangi (GPA 3.96), BNSP Certified Junior Web Developer, Unity Game Developer, & Production Admin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" translate="no" className="notranslate scroll-smooth">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased selection:bg-[#7A1F35] selection:text-white">
        {children}
      </body>
    </html>
  );
}
