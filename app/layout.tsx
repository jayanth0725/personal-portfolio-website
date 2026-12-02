import type { Metadata } from "next";
import { Hanken_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_PROFILE } from "@/lib/site-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_PROFILE.name} | Systems & Software Engineering`,
    template: `%s | ${SITE_PROFILE.name}`,
  },
  description:
    "Personal portfolio of Jayanth Raveendra, a Computer Science undergraduate at IIIT Hyderabad focusing on systems programming, software architecture, and full-stack engineering.",
  openGraph: {
    title: `${SITE_PROFILE.name} | Software Engineering Portfolio`,
    description:
      "Systems programming in C/Rust, software architecture, and full-stack projects by Jayanth Raveendra.",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `
(() => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
      return;
    }
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = prefersDark ? "dark" : "light";
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main
          id="main-content"
          className="mx-auto w-full max-w-[1240px] flex-1 px-6 py-10 lg:px-12"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
