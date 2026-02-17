"use client";
import { useEffect, useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Trash2, HeartOff } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { getWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWishlist();
  }, []);

  async function loadWishlist() {
    setLoading(true);
    const res = await getWishlist();
    if (res?.status === "success") {
      setProducts(res.data);
    }
    setLoading(false);
  }

  const handleRemove = async (id: string) => {
    await removeFromWishlist(id);
    setProducts(products.filter((p) => p._id !== id));
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-20 pt-32 max-w-6xl">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-red-50 rounded-2xl">
          <HeartOff className="text-red-500" size={28} />
        </div>
        <h1 className="text-3xl font-black text-slate-900">My Wishlist</h1>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <p className="text-slate-500 font-bold">
            Your wishlist is empty. Start adding some products!
          </p>
          <Link
            href="/"
            className="inline-block mt-4 text-blue-600 font-bold hover:underline"
          >
            Go to Shop
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {products.map((product) => (
            <div
              key={product._id}
              className="flex flex-col sm:flex-row items-center gap-6 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-32 h-32 relative shrink-0 bg-slate-50 rounded-2xl overflow-hidden p-2">
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* تفاصيل المنتج */}
              <div className="flex-grow text-center sm:text-left">
                <h3 className="font-bold text-slate-800 text-lg mb-1 line-clamp-1">
                  {product.title}
                </h3>
                <p className="text-blue-600 font-black text-xl mb-2">
                  {product.price} EGP
                </p>
                <span className="text-[10px] bg-slate-100 text-slate-500 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  {product.category?.name}
                </span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => addToCart(product._id)}
                  className="flex-grow sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl hover:bg-blue-600 transition-all font-bold text-sm"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>

                <button
                  onClick={() => handleRemove(product._id)}
                  className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-all"
                  title="Remove"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
