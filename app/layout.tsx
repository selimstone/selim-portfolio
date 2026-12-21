
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
metadataBase: new URL("https://selimstone.vercel.app"),

  title: {
    default: "Selim | Developer & Personal Portfolio",
    template: "%s | Selim",
  },

  description:
    "Selim'in kişisel portfolyosu. Web geliştirme, yazılım projeleri ve teknoloji çalışmalarını keşfedin.",

  applicationName: "Selim Portfolio",

  authors: [{ name: "Selim" }],

  openGraph: {
    title: "Selim | Developer & Personal Portfolio",
    description:
      "Web geliştirme, yazılım projeleri ve teknoloji çalışmalarım.",
    siteName: "Selim Portfolio",
    type: "website",
    locale: "tr_TR",
  },

  twitter: {
    card: "summary",
    title: "Selim | Developer & Personal Portfolio",
    description:
      "Web geliştirme, yazılım projeleri ve teknoloji çalışmalarım.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
