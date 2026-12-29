import type { Metadata } from "next";
import { DM_Sans, Lora, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

function HeaderFallback() {
  return (
    <header
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 h-16 w-full border-b border-white/6 bg-white/7 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="h-9 w-9 animate-pulse rounded-md bg-white/10" />
        <div className="h-8 w-36 animate-pulse rounded-full bg-white/10" />
      </nav>
    </header>
  );
}

export const metadata: Metadata = {
  title: "Forge - AI App Builder",
  description: "Forge - AI App Builder",
  icons: {
    icon: "/logo-short.png"
  }

};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html
        lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
        <body className={`${lora.variable} ${inter.variable} font-sans`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <main>
              <Suspense fallback={<HeaderFallback />}>
                <Header />
              </Suspense>
              {children}
            </main>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
