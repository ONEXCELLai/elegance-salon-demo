import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // Footer එක import කළා

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Elegance | Soft & Elegant Beauty Clinic",
  description: "A sanctuary of beauty and tranquility for women.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
        className={`${inter.variable} ${playfair.variable} font-sans bg-[#FDF1F4] text-gray-900 antialiased min-h-screen flex flex-col selection:bg-pink-200`}
      >
        <Navbar />
        <main className="grow">
          {children}
        </main>
        <Footer /> {/* මුළු site එකටම Footer එක දාලා තියෙන්නේ */}
      </body>
    </html>
  );
}