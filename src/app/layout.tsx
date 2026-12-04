import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import SkipLink from "@/components/SkipLink";
import ScrollProgress from "@/components/ScrollProgress";
import { Toaster } from "@/components/Toaster";
import { createMetadata, createStructuredData } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
    title: "Mfon Francis — Web & Mobile Developer",
    description:
        "Portfolio of Mfon Francis, a Web and Cross-Platform Mobile Developer specializing in modern web apps and mobile experiences.",
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const personStructuredData = createStructuredData("Person");
    const portfolioStructuredData = createStructuredData("Portfolio");

    return (
        <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400&family=Space+Mono:wght@400;700&family=Work+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body
                className="font-body bg-surface text-on-surface antialiased"
                suppressHydrationWarning
            >
                <script
                    key="person-ld"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
                />
                <script
                    key="portfolio-ld"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioStructuredData) }}
                />
                <script
                    key="theme-script"
                    dangerouslySetInnerHTML={{
                        __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'light';
                  var root = document.documentElement;
                  root.classList.remove('light', 'dark');
                  if (theme === 'system') {
                    var systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    root.classList.add(systemTheme);
                  } else {
                    root.classList.add(theme);
                  }
                } catch (e) {}
              })();
            `,
                    }}
                />
                <ThemeProvider key="theme-provider">
                    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
                        <ScrollProgress />
                        <SkipLink />
                        <Navbar />
                        <div id="main-content" className="flex-1 flex flex-col">
                            {children}
                        </div>
                        <Footer />
                        <Toaster />
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
