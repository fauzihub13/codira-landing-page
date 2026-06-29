import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Codira - Solusi Coding & Software untuk Bisnis Anda",
  description:
    "Codira menyediakan jasa pengembangan website, mobile app, data scraping, dan automation untuk bisnis Anda. Konsultasi gratis sekarang.",
  keywords: [
    "jasa coding",
    "software development",
    "website development",
    "mobile app development",
    "data scraping",
    "automation",
    "Codira",
  ],
  openGraph: {
    title: "Codira - Solusi Coding & Software untuk Bisnis Anda",
    description:
      "Codira menyediakan jasa pengembangan website, mobile app, data scraping, dan automation untuk bisnis Anda.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${openSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
