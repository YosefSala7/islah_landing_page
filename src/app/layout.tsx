import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.nameArabic} | ${siteConfig.name} - تطبيق إسلامي شامل`,
    template: `%s | ${siteConfig.nameArabic}`,
  },
  description: siteConfig.description,
  keywords: [
    "إصلاح",
    "تطبيق إسلامي",
    "قرآن كريم",
    "أوقات الصلاة",
    "أذكار",
    "قبلة",
    "تقويم هجري",
    "Islamic app",
    "Quran",
    "Prayer times",
  ],
  authors: [{ name: "Islah Team" }],
  creator: "Islah",
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: siteConfig.url,
    title: `${siteConfig.nameArabic} | تطبيق إسلامي شامل`,
    description: siteConfig.description,
    siteName: siteConfig.nameArabic,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.nameArabic} | تطبيق إسلامي شامل`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f4e8" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1f14" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-arabic antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
