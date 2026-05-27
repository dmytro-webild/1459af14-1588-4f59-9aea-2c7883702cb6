import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Samuel Incorporated | Next-Gen Educational Infrastructure',
  description: 'Samuel Incorporated designs and deploys scalable educational infrastructure frameworks, integrating financing, technology, and strategic partnerships for institutional transformation.',
  openGraph: {
    "title": "Samuel Incorporated | Next-Gen Educational Infrastructure",
    "description": "Samuel Incorporated designs and deploys scalable educational infrastructure frameworks, integrating financing, technology, and strategic partnerships for institutional transformation.",
    "url": "https://www.samuelinc.com",
    "siteName": "Samuel Incorporated",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/network-concept-with-yellow-squares_23-2148999199.jpg",
        "alt": "Futuristic operational dashboard for educational infrastructure"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Samuel Incorporated | Next-Gen Educational Infrastructure",
    "description": "Samuel Incorporated designs and deploys scalable educational infrastructure frameworks, integrating financing, technology, and strategic partnerships for institutional transformation.",
    "images": [
      "http://img.b2bpic.net/free-photo/network-concept-with-yellow-squares_23-2148999199.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
