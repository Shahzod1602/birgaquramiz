import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { satoshi } from "./fonts";

export const metadata: Metadata = {
  title: "Birga Quramiz",
  description: "Платформа для строительных материалов",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${satoshi.className} font-sans antialiased`}>
        <main className="w-full">
          <Navbar />
          <div>{children}</div>
        </main>
      </body>
    </html>
  );
}
