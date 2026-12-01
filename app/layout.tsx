import type { Metadata } from "next";
import { JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";

import Navbar from "@/src/shared/Navbar";
import Footer from "@/src/shared/Footer";
import { cn } from "@/lib/utils";
import Theme from "@/src/components/Theme";
import SmoothScroll from "@/src/components/SmoothScroll";
import { Toaster } from "sonner";
import ContactWidget from "@/src/components/ContactWidget";

// Font Configuration
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const JetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Website Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://www.webmdridwan.com"),

  title: {
    default: "Mohammad Ridwan | Full-Stack JavaScript Developer",
    template: "%s | Mohammad Ridwan",
  },

  description:
    "Full-Stack JavaScript Developer building modern, scalable and user-friendly web applications with React, Next.js, TypeScript and Node.js.",

  authors: [
    {
      name: "Mohammad Ridwan",
      url: "https://www.webmdridwan.com",
    },
  ],

  // Search Engine Indexing
  robots: {
    index: true,
    follow: true,
  },

  // Social Media Sharing
  openGraph: {
    title: "Mohammad Ridwan | Full-Stack JavaScript Developer",
    description:
      "Explore my projects, technical skills and professional experience.",
    siteName: "Mohammad Ridwan Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/personal-portfolio.png",
        width: 1200,
        height: 630,
        alt: "Mohammad Ridwan Portfolio",
      },
    ],
  },

  // Twitter / X Sharing
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Ridwan | Full-Stack JavaScript Developer",
    description:
      "Building modern, scalable and user-friendly web applications.",
    images: ["/og-image.png"],
  },
};

// Root Layout
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        JetBrainsMono.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body className="flex flex-col">
        <Theme>
          <SmoothScroll>
            <Navbar />

            {children}
            <ContactWidget />
            <Footer />
          </SmoothScroll>
        </Theme>

        <Toaster
          id="global"
          position="bottom-right"
          richColors
          closeButton
          duration={3500}
        />
      </body>
    </html>
  );
}
