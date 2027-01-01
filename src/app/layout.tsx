import type { Metadata, Viewport } from "next";
import { Outfit, Syne, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { GradientMesh } from "@/components/effects/gradient-mesh";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/lib/data";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: `${siteConfig.name} Portfolio`,
  category: "technology",
  referrer: "origin-when-cross-origin",
  title: {
    default: `${siteConfig.name} — ${siteConfig.title} | Founder of SWABHIMAN`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Rohit Hiwrale",
    "rohithiwrale.in",
    "Full Stack Developer",
    "Full Stack Developer Pune",
    "Full Stack Developer India",
    "MERN Stack Developer",
    "Software Engineer",
    "SWABHIMAN",
    "SWABHIMAN App",
    "NewRa Grids",
    "NewRa Lens",
    "NewRa Atlas",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Prisma ORM",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Chhatrapati Sambhajinagar",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: siteConfig.url,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.title} | Founder of SWABHIMAN`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.title} | Founder of SWABHIMAN`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.title} | Founder of SWABHIMAN`,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${syne.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen font-sans antialiased">
        <JsonLd />
        <MotionConfig reducedMotion="user">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange={false}
          >
            <SmoothScroll>
              <ScrollProgress />
              <GradientMesh />
              <Navbar />
              <main>{children}</main>
              <Footer />
            </SmoothScroll>
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
