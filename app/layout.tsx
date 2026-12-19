import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Drydock — AI Automations & Integrations",
  description: "Practical AI automations and integrations for Shopify businesses and boutique agencies.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F6F7F4] text-[#1B2921]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
