import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Plasma from "@/components/Plasma";
import CustomCursor from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Plantiva | AI-Powered Plant Disease Diagnosis",
  description: "Diagnose plant diseases instantly with AI technology and get expert treatment recommendations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body style={{ position: 'relative', cursor: 'none' }}>
        <CustomCursor />
        <Plasma 
          color="#2d6a4f"
          speed={0.3}
          direction="forward"
          scale={0.8}
          opacity={0.4}
          mouseInteractive={true}
        />
        {children}
      </body>
    </html>
  );
}
