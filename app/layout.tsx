import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import { SiteNav } from "./components/site-nav";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const body = Source_Sans_3({ variable: "--font-source-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "novionics — Proyek Air", template: "%s | novionics" },
  description: "Filter air sederhana, monitoring kualitas air berbasis ESP32, dan dokumentasi tentang air.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <SiteNav />
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">{children}</main>
        <footer className="border-t border-mist">
          <p className="mx-auto max-w-5xl px-5 py-6">Dibuat oleh novionics.</p>
        </footer>
      </body>
    </html>
  );
}
