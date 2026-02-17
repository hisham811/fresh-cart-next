"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ShoppingCart, Heart, Loader2, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function BrandProducts() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { wishlistIds, addToWishlist, removeFromWishlist } = useWishlist();

  useEffect(() => {
    async function getBrandProducts() {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `https://ecommerce.routemisr.com/api/v1/products?brand=${id}`,
        );
        setProducts(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    getBrandProducts();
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
      <div className="bg-white min-h-screen pt-24 pb-12 text-center py-24 px-4">
        <div className="max-w-md mx-auto bg-slate-50 rounded-[3rem] p-12 border-2 border-dashed border-slate-200">
          <Tag className="mx-auto text-slate-300 mb-4" size={60} />
          <p className="text-slate-500 text-xl font-bold">
            This brand has no products.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-slate-900 mb-12 tracking-tight">
          Brand <span className="text-blue-600">Collection</span>
        </h1>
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
                    className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full"
                  >
                    <Heart
                      size={20}
                      className={
                        isFav ? "fill-red-500 text-red-500" : "text-slate-400"
                      }
                    />
                  </button>
                </div>
                <div className="px-2">
                  <p className="text-[10px] font-black text-blue-600 uppercase mb-1">
                    {product.brand?.name}
                  </p>
                  <Link href={`/products/${product._id}`}>
                    <h3 className="text-sm font-bold text-slate-800 line-clamp-2 h-10">
                      {product.title}
                    </h3>
                  </Link>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-xl font-black">
                      {product.price} EGP
                    </span>
                    <button
                      onClick={() => addToCart(product._id)}
                      className="p-3.5 bg-slate-900 text-white rounded-2xl"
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
