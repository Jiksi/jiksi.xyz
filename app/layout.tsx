import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import LayoutWrapper from "@/components/layout/layout-wrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://jiksi.xyz"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Zhicxi Azis Pramana",
    template: "%s | Zhicxi Azis Pramana",
  },
  description: "My portfolio, blog, and personal website.",
  openGraph: {
    title: "Zhicxi Azis Pramana",
    description: "My portfolio, blog, and personal website.",
    url: "https://jiksi.xyz",
    siteName: "Zhicxi Azis Pramana",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zhicxi Azis Pramana",
    description: "My portfolio, blog, and personal website.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className={`${inter.className}`}>
        <body className="antialiased tracking-tight">
          <svg className="pointer-events-none absolute cursor-none">
            <filter id="grainy">
              <feTurbulence type="turbulence" baseFrequency="0.5" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </svg>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </body>
      </html>
    </ViewTransitions>
  );
}
