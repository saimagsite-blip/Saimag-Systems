"use client";

import React from "react";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import LiquidBackground from "@/components/LiquidBackground";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans text-white antialiased min-h-screen relative overflow-x-hidden`}>
        {/* Layer 1: Base Navy (set in globals.css) */}
        
        {/* Layer 2: Liquid Motion Blobs (Z-40) */}
        <LiquidBackground />

        {/* Layer 3: Noise Texture Overlay (Z-30) */}
        <div 
          className="fixed inset-0 -z-30 pointer-events-none opacity-[0.10]"
          style={{ 
            backgroundImage: "url('/bg-green.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            mixBlendMode: "overlay"
          }}
        />

        {/* Layer 4: Dark Vignette / Smoke Overlay (Z-20) */}
        <div className="fixed inset-0 -z-20 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/60" />

        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
