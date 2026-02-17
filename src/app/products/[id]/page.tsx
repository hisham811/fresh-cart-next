"use client"; // Client Component
import { ShoppingCart, Heart, Star, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        Loading product details...
      </div>
    );
  if (!product) return notFound();

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-10 pt-28">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-blue-600 font-semibold text-xs mb-8 transition-colors group"
        >
          <ChevronLeft
            size={16}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
          Back to Collection
        </Link>

        <div className="flex flex-col lg:flex-row gap-12 lg:items-start">
          <div className="w-full lg:w-[45%]">
            <div className="aspect-square bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-8 sm:p-12">
              <img
                src={product.imageCover}
                alt={product.title}
                className="max-h-full w-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>

          <div className="w-full lg:w-[55%] pt-2">
            <div className="space-y-4">
              <span className="inline-block bg-blue-50 text-blue-600 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest">
                {product.category?.name}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                {product.title}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="font-bold text-sm text-slate-700">
                    {product.ratingsAverage}
                  </span>
                </div>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span className="text-slate-400 text-xs font-medium">
                  {product.ratingsQuantity} Reviews
                </span>
              </div>
            </div>

            <div className="my-8">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Description
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xl">
                {product.description}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-8 mt-8">
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-black text-slate-900">
                  {product.price}
                </span>
                <span className="text-sm font-bold text-blue-600 tracking-wide uppercase">
                  EGP
                </span>
              </div>

              <div className="flex gap-3 h-14">
                <button
                  onClick={() => addToCart(product._id)}
                  className="flex-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200 active:scale-[0.98] px-10"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>

                <button className="flex-1 border border-slate-200 text-slate-400 rounded-xl flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all">
                  <Heart size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
