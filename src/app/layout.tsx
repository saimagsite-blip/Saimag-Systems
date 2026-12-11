import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ClientShell from "@/components/ClientShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import WhatsAppButton from "@/components/WhatsAppButton";
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Saimag Systems - Enterprise IT Rental Solutions",
  description: "Reliable IT rental solutions for businesses of all sizes. Delivered overnight. Supported on site.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-634329442"
        />
        <Script
          id="google-tag-aw-634329442"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-634329442');
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className={`${jetbrainsMono.variable} font-sans text-[var(--foreground)] antialiased min-h-screen bg-[var(--brand-navy)] transition-colors duration-700`}>
        <ThemeProvider>
          <ClientShell>
            {children}
            <WhatsAppButton />
          </ClientShell>
        </ThemeProvider>
        <Script
          src="https://crm.zoho.in/crm/javascript/zcga.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
