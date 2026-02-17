"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ShoppingCart, Star, Heart, Loader2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function CategoryProducts() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); 
  const { addToCart } = useCart();
  const { wishlistIds, addToWishlist, removeFromWishlist } = useWishlist();

  useEffect(() => {
    async function getProducts() {
      setLoading(true); 
      try {
        const { data } = await axios.get(
          `https://ecommerce.routemisr.com/api/v1/products?category[in]=${id}`,
        );
        setProducts(data.data);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    }
    getProducts();
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-white min-h-screen pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center py-24 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
          <ShoppingBag className="mx-auto text-slate-300 mb-4" size={60} />
          <p className="text-slate-500 text-xl font-bold">
            No products found in this category.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Category <span className="text-blue-600">Products</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product: any) => {
            const isFav = wishlistIds.includes(product._id);
            return (
              <div key={product._id} className="group flex flex-col">
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-4xl bg-slate-50 border border-slate-100 mb-5">
                  <Link href={`/products/${product._id}`}>
                    <img
                      src={product.imageCover}
                      alt={product.title}
                      className="h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                    />
                  </Link>
                  <button
                    onClick={() =>
                      isFav
                        ? removeFromWishlist(product._id)
                        : addToWishlist(product._id)
                    }
                    className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-sm transition-all active:scale-90 z-10"
                  >
                    <Heart
                      size={20}
                      className={`transition-colors ${isFav ? "fill-red-500 text-red-500" : "text-slate-400"}`}
                    />
                  </button>
                </div>

                <div className="flex flex-col flex-grow px-2">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">
                    {product.category?.name}
                  </p>
                  <Link href={`/products/${product._id}`}>
                    <h3 className="text-sm font-bold text-slate-800 hover:text-blue-600 transition-colors line-clamp-2 h-10 leading-tight">
                      {product.title}
                    </h3>
                  </Link>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <span className="text-xl font-black text-slate-900">
                        {product.price} EGP
                      </span>
                      <div className="flex items-center gap-1 text-yellow-500 mt-1">
                        <Star size={14} fill="currentColor" />
                        <span className="text-[11px] font-bold text-slate-400">
                          {product.ratingsAverage}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart(product._id)}
                      className="p-3.5 bg-slate-900 text-white rounded-2xl hover:bg-blue-600 transition-all active:scale-95"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
