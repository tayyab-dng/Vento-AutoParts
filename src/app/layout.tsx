import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google"; // Switched to more premium fonts
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

// Premium Font Setup
const sansFont = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const headingFont = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: '%s | AutoParts Pro',
    default: 'AutoParts Pro - Premium Auto Parts & Accessories',
  },
  description: "Your trusted source for OEM and aftermarket auto parts. Find compatible parts for your vehicle with our VIN decoder and live fitment check.",
  keywords: ["auto parts", "car parts", "aftermarket", "maintenance", "repair", "vin decoder"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sansFont.variable} ${headingFont.variable} font-sans antialiased flex flex-col min-h-screen`}
      >
        <CartProvider>
          {children}
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
