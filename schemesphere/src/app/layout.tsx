import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { AccessibilityBar } from "@/components/common/AccessibilityBar";
import { ChatBubble } from "@/components/chat/ChatBubble";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: { default: "SchemeSphere", template: "%s | SchemeSphere" },
  description: "AI-powered multilingual government and private scheme finder platform for India.",
  openGraph: {
    title: "SchemeSphere",
    description: "Find eligible government schemes, scholarships, grants, and subsidies in India.",
    images: ["/og.png"]
  }
};

export const viewport: Viewport = {
  themeColor: "#020617"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <NextIntlClientProvider locale="en" messages={{}}>
          <Navbar />
          <main id="main-content" className="mx-auto min-h-screen max-w-7xl px-4 py-8 pb-28 md:pb-10">
            {children}
          </main>
          <Footer />
          <MobileNav />
          <AccessibilityBar />
          <ChatBubble />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
