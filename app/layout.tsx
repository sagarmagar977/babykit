import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Babykit — Maternity, Postpartum & Baby Care Essentials",
  description:
    "Pediatrician-vetted pregnancy care, postpartum recovery kits, organic baby apparel, feeding nutrition, OTC health care, and early learning toys.",
  icons: {
    icon: "/images/favicon/favicon.png?v=2",
    shortcut: "/images/favicon/favicon.png?v=2",
    apple: "/images/favicon/favicon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable} style={{ colorScheme: "light" }}>
      <body className="flex min-h-screen flex-col bg-white text-[#111111] antialiased">
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
        </StoreProvider>
      </body>
    </html>
  );
}

