import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, wedding } from "@/lib/wedding-details";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${wedding.bride} & ${wedding.groom} — Wedding Celebration`;
const description = `Join us on ${wedding.dateLabel}. Church service at ${wedding.church.time}, ${wedding.church.name}, Abuja; reception follows at ${wedding.reception.name}, Utako.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [{ url: "/Blessing%20%26%20Gideon.jpeg", width: 1024, height: 1536, alt: "Blessing & Gideon wedding invitation" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/Blessing%20%26%20Gideon.jpeg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
