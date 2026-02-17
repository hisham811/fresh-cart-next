"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface CartContextType {
  cartDetails: any;
  numOfCartItems: number;
  loadingId: string | null;
  isGlobalLoading: boolean;
  addToCart: (productId: string) => Promise<any>; 
  updateCount: (productId: string, count: number) => Promise<any>;
  removeItem: (productId: string) => Promise<any>;
  clearCart: () => Promise<any>;
  createCashOrder: (shippingAddress: any) => Promise<any>;
  createOnlineOrder: (shippingAddress: any) => Promise<any>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartDetails, setCartDetails] = useState<any>(null);
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isGlobalLoading, setIsGlobalLoading] = useState(false);
  
  const { data: session, status } = useSession();
  const router = useRouter();

  const BASE_URL = "https://ecommerce.routemisr.com/api/v1/cart";
  const token = session?.user?.token as string;

  const handleResponse = (data: any) => {
    if (data.status === "success" || data.message === "success") {
      setCartDetails(data.data || null);
      setNumOfCartItems(data.numOfCartItems || 0);
      return true;
    }
    return false;
  };

  const getCart = async () => {
    if (!token) return;
    setIsGlobalLoading(true);
    try {
      const res = await fetch(BASE_URL, { headers: { token } });
      const data = await res.json();
      handleResponse(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGlobalLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated" && token) {
      getCart();
    } else if (status === "unauthenticated") {
      setCartDetails(null);
      setNumOfCartItems(0);
    }
  }, [token, status]);

  const addToCart = async (productId: string) => {
    if (!token) return toast.error("Please login first");
    setLoadingId(productId);
    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (handleResponse(data)) toast.success("Product added successfully! 🛒");
    } catch (error) {
      toast.error("Failed to add product");
    } finally {
      setLoadingId(null);
    }
  };

  const updateCount = async (productId: string, count: number) => {
    if (count < 1) return;
    setLoadingId(productId);
    try {
      const res = await fetch(`${BASE_URL}/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ count }),
      });
      const data = await res.json();
      handleResponse(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingId(null);
    }
  };

  const removeItem = async (productId: string) => {
    setLoadingId(productId);
    try {
      const res = await fetch(`${BASE_URL}/${productId}`, {
        method: "DELETE",
        headers: { token },
      });
      const data = await res.json();
      if (handleResponse(data)) toast.info("Item removed from cart");
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingId(null);
    }
  };

  const clearCart = async () => {
    setIsGlobalLoading(true);
    try {
      const res = await fetch(BASE_URL, { method: "DELETE", headers: { token } });
      const data = await res.json();
      if (data.message === "success") {
        setCartDetails(null);
        setNumOfCartItems(0);
        toast.success("Cart cleared");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGlobalLoading(false);
    }
  };

  const createCashOrder = async (shippingAddress: any) => {
    if (!cartDetails?._id) return;
    setIsGlobalLoading(true);
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartDetails._id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ shippingAddress }),
      });
      const data = await res.json();
      if (data.status === "success") {
        toast.success("Order Placed Successfully!");
        setCartDetails(null);
        setNumOfCartItems(0);
        router.push("/allorders"); 
      }
    } catch (error) {
      toast.error("Failed to create order");
    } finally {
      setIsGlobalLoading(false);
    }
  };

  const createOnlineOrder = async (shippingAddress: any) => {
    if (!cartDetails?._id) return;
    setIsGlobalLoading(true);
    try {
      const url = `${window.location.origin}`;
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartDetails._id}?url=${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ shippingAddress }),
      });
      const data = await res.json();
      if (data.status === "success") {
        window.location.href = data.session.url; 
      }
    } catch (error) {
      toast.error("Failed to start payment process");
    } finally {
      setIsGlobalLoading(false);
    }
  };

  return (
    <CartContext.Provider value={{ 
      cartDetails, numOfCartItems, loadingId, isGlobalLoading, 
      addToCart, updateCount, removeItem, clearCart,
      createCashOrder, createOnlineOrder
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};