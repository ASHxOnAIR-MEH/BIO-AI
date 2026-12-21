import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://bioai.startupmission.in"
  ),
  title: "Bio-AI Centre of Excellence | Kerala Startup Mission",
  description:
    "Bio-AI Centre of Excellence by Kerala Startup Mission, Digital Hub, Kochi — supporting startups working at the intersection of AI, biotechnology, Ayurveda, spices, biodiversity and life sciences.",
  openGraph: {
    title: "Bio-AI Centre of Excellence | Kerala Startup Mission",
    description:
      "Bio-AI Centre of Excellence by Kerala Startup Mission, Digital Hub, Kochi — supporting startups working at the intersection of AI, biotechnology, Ayurveda, spices, biodiversity and life sciences.",
    siteName: "Kerala Startup Mission — Bio-AI Centre of Excellence",
    images: [
      {
        url: "/ksum-logo.png",
        width: 2362,
        height: 1782,
        alt: "Kerala Startup Mission — Bio-AI Centre of Excellence",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bio-AI Centre of Excellence | Kerala Startup Mission",
    description:
      "Bio-AI Centre of Excellence by Kerala Startup Mission, Digital Hub, Kochi.",
    images: ["/ksum-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans bg-background text-text-primary overflow-x-hidden">{children}</body>
    </html>
  );
}
