import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SchoolProvider } from "../lib/SchoolContext";
import { UploadProvider } from "../lib/UploadContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
  title: "Rise Academy | The Best Coaching in Gurugram",
  description: "Strong Foundations Today. Successful Futures Tomorrow. Premier coaching academy in Sector 110 Gurugram for School Tuitions (1–12), Spoken English, IELTS, and Practical Computer & Accounting Skills.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full w-full max-w-full overflow-x-hidden flex flex-col" suppressHydrationWarning>
        <SchoolProvider>
          <UploadProvider>
            {children}
          </UploadProvider>
        </SchoolProvider>
      </body>
    </html>
  );
}

