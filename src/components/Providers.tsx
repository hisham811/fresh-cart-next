"use client";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext"; 
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <WishlistProvider> 
        <CartProvider>
          {children}
          <Toaster richColors position="top-center" />
        </CartProvider>
      </WishlistProvider>
    </SessionProvider>
  );
}