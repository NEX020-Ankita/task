import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "NebulaFinserv - Modern Financial Services",
  description: "Your trusted partner in financial services and solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <Chatbot />
        <BackToTop />
      </body>
    </html>
  );
}
