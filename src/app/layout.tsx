import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";

const plusJakarta = localFont({
  src: [
    { path: "../../public/fonts/PJS-400.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/PJS-500.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/PJS-600.ttf", weight: "600", style: "normal" },
    { path: "../../public/fonts/PJS-700.ttf", weight: "700", style: "normal" },
    { path: "../../public/fonts/PJS-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-sans-var",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "../../public/fonts/IS-400.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/IS-400-italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-serif-var",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../../public/fonts/JBM-400.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/JBM-500.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/JBM-600.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-mono-var",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Gagan — Full-Stack Software Engineer | Next.js, Node.js, C++ & Cloud DevOps",
  description:
    "Personal portfolio of Gagan, B.Tech Computer Science and Engineering undergraduate at Lovely Professional University. Full-stack development (Next.js 15, React.js, Node.js, MongoDB, MySQL), C++/DSA (5-Star HackerRank, 200+ problems), and DevOps (Docker, AWS EC2, Terraform, Ansible, CI/CD).",
  keywords: [
    "Gagan",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "Node.js",
    "C++",
    "Docker",
    "AWS EC2",
    "Terraform",
    "Lovely Professional University",
  ],
  authors: [{ name: "Gagan" }],
  openGraph: {
    title: "Gagan — Full-Stack Software Engineer · B.Tech CSE",
    description:
      "Full-stack web applications, geospatial REST APIs, C++ problem solving, and containerized AWS infrastructure.",
    type: "website",
    locale: "en_IN",
    siteName: "Gagan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gagan — Full-Stack Software Engineer",
    description:
      "Full-stack web applications, geospatial REST APIs, C++ problem solving, and containerized AWS infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#f5f3ee] text-[#141413] antialiased selection:bg-[#1f5eff] selection:text-[#f5f3ee]">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
