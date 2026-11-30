import type { Metadata } from "next";
import { JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/shared/Navbar";
import Footer from "@/src/shared/Footer";
import { cn } from "@/lib/utils";
import Theme from "@/src/components/Theme";
import SmoothScroll from "@/src/components/SmoothScroll";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const JetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "Personal Portfolio.",
};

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
      <Footer />
    </SmoothScroll>
  </Theme>



      </body>
    </html>
  );
}
