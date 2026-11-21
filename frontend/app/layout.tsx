import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Praveen Prakash | AI Engineer & Full Stack Developer",
  description:
    "Personal portfolio of Praveen Prakash. B.Tech Computer Science (Data Science) graduate from Malla Reddy University. Specializing in Java Spring Boot, React, Next.js, Python, Vision Transformers, and Machine Learning.",
  keywords: [
    "Praveen Prakash",
    "Full Stack Developer",
    "AI Engineer",
    "Software Developer",
    "Java Spring Boot",
    "Next.js",
    "React",
    "Machine Learning",
    "Data Science",
    "Hyderabad"
  ],
  authors: [{ name: "Praveen Prakash" }],
  creator: "Praveen Prakash",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://praveen-prakash.dev",
    title: "Praveen Prakash | AI Engineer & Full Stack Developer",
    description:
      "Explore the portfolio, machine learning applications, and full-stack software projects engineered by Praveen Prakash.",
    siteName: "Praveen Prakash Portfolio",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-[#0a0b0d] text-[#f4f4f5] antialiased flex flex-col selection:bg-[#ccff00] selection:text-black">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
