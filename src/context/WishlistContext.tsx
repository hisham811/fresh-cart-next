"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner"; // استيراد من sonner

const WishlistContext = createContext<any>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [wishlistIds, setWishlistIds] = useState<string[]>([]); 
  const token = (session?.user as any)?.token;

  useEffect(() => {
    if (token) getWishlist();
  }, [token]);

  async function getWishlist() {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
        headers: { token },
      });
      const data = await res.json();
      if (data.status === "success") {
        setWishlistIds(data.data.map((item: any) => item.id || item._id));
      }
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  async function addToWishlist(productId: string) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ productId }),
    });
    const data = await res.json();
    if (data.status === "success") {
      setWishlistIds(data.data);
      toast.success("Added to Wishlist", {
        description: "The product has been added to your favorites.",
      });
    }
  }

  async function removeFromWishlist(productId: string) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
      method: "DELETE",
      headers: { token },
    });
    const data = await res.json();
    if (data.status === "success") {
      setWishlistIds(data.data);
      toast.error("Removed from Wishlist", {
        description: "The product was removed from your favorites.",
      });
    }
  }

  return (
    <WishlistContext.Provider value={{ wishlistIds, addToWishlist, removeFromWishlist, getWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);