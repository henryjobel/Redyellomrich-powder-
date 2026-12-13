import type { Metadata } from "next";
import "./globals.css";
import {CartProvider} from "@/components/CartContext";

export const metadata: Metadata = {
  title: "Waffy — Herbs & Organic Spices",
  description: "Fresh herbs and organic spices for your kitchen. Dried seeds, spicy masalas and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased"><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
