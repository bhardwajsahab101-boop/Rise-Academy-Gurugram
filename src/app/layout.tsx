import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SchoolProvider } from "../lib/SchoolContext";
import { UploadProvider } from "../lib/UploadContext";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Rise Academy | Speak with Confidence. Rise with Excellence.",
  description: "English Language, Personal Development, School Tuitions (Classes 1–12), IELTS & Practical Computer Skills at Rise Academy, Sector 110, Gurugram.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full w-full max-w-full overflow-x-hidden flex flex-col font-sans bg-[#08090b] text-[#f5f2eb]" suppressHydrationWarning>
        <SchoolProvider>
          <UploadProvider>
            {children}
          </UploadProvider>
        </SchoolProvider>
      </body>
    </html>
  );
}

