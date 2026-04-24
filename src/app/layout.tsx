import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SHA Improvement System — Academic Portal",
  description:
    "A unified academic web portal consolidating attendance, registration, assessments, communication, and academic tools for students and instructors.",
  keywords: ["university", "academic", "portal", "student", "attendance", "registration"],
  authors: [{ name: "SHA University" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
