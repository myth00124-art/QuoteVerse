import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuoteVerse | คลังคำคม 2 ภาษา เพื่อทุกความรู้สึก",
  description:
    "รวมคำคมภาษาไทยและภาษาอังกฤษสำหรับความรัก กำลังใจ ชีวิต และช่วงเวลาที่อยากหยุดพักใจ",
  keywords: [
    "คำคม",
    "quote",
    "quotes",
    "คำคมไทย",
    "คำคมอังกฤษ",
    "ความรัก",
    "กำลังใจ",
    "ชีวิต",
    "ก่อนนอน",
    "ตอนเช้า",
  ],
  icons: {
    icon: "/quoteverse-icon.svg",
    shortcut: "/quoteverse-icon.svg",
    apple: "/quoteverse-icon.svg",
  },
  alternates: {
    canonical: "https://quoteverse.example.com",
  },
  openGraph: {
    title: "QuoteVerse | คลังคำคม 2 ภาษา เพื่อทุกความรู้สึก",
    description:
      "รวมคำคมภาษาไทยและภาษาอังกฤษสำหรับความรัก กำลังใจ ชีวิต และช่วงเวลาที่อยากหยุดพักใจ พร้อมระบบ Flower Meaning เพื่อความรู้สึกที่ลึกซึ้งขึ้น",
    type: "website",
    url: "https://quoteverse.example.com",
    siteName: "QuoteVerse",
    images: [
      {
        url: "/quoteverse-icon.svg",
        width: 1200,
        height: 630,
        alt: "QuoteVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QuoteVerse | คลังคำคม 2 ภาษา เพื่อทุกความรู้สึก",
    description:
      "รวมคำคมภาษาไทยและภาษาอังกฤษสำหรับความรัก กำลังใจ ชีวิต และช่วงเวลาที่อยากหยุดพักใจ พร้อมระบบ Flower Meaning เพื่อความรู้สึกที่ลึกซึ้งขึ้น",
    creator: "@quoteverse",
    images: ["/quoteverse-icon.svg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
