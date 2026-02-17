"use client";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const {
    cartDetails,
    updateCount,
    removeItem,
    clearCart,
    numOfCartItems,
    loadingId,
  } = useCart();

  if (!cartDetails || numOfCartItems === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <ShoppingBag size={80} className="text-gray-200" />
        <h2 className="text-2xl font-bold text-[#002147]">
          Your cart is empty
        </h2>
        <Link
          href="/products"
          className="bg-[#007bff] text-white px-6 py-2 rounded-xl font-bold hover:bg-[#002147] transition-all"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-10 mt-15">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-[#002147]">Shopping Cart</h1>
        <button
          onClick={clearCart}
          className="text-red-500 hover:text-red-700 font-bold text-sm flex items-center gap-1"
        >
          <Trash2 size={16} /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {cartDetails.products.map((item: any) => (
            <div
              key={item.product._id || item.product.id} 
              className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md"
            >
              <div className="relative w-24 h-24 shrink-0">
                <Image
                  src={item.product.imageCover}
                  alt={item.product.title}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>

              <div className="grow">
                <h3 className="font-bold text-[#002147] line-clamp-1">
                  {item.product.title}
                </h3>
                <p className="text-[#007bff] font-black mt-1">
                  {item.price} EGP
                </p>

                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-9">
                    <button
                      disabled={loadingId === item.product._id}
                      onClick={() =>
                        updateCount(item.product._id, item.count - 1)
                      }
                      className="px-3 h-full hover:bg-gray-50 text-gray-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="px-3 font-bold text-sm min-w-8 text-center">
                      {loadingId === item.product._id ? (
                        <Loader2
                          size={14}
                          className="animate-spin text-blue-600 inline"
                        />
                      ) : (
                        item.count
                      )}
                    </span>

                    <button
                      disabled={loadingId === item.product._id}
                      onClick={() =>
                        updateCount(item.product._id, item.count + 1)
                      }
                      className="px-3 h-full hover:bg-gray-50 text-[#007bff] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    disabled={loadingId === item.product._id}
                    onClick={() => removeItem(item.product._id)}
                    className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-30"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-6 rounded-3xl h-fit border border-gray-100 sticky top-28">
          <h3 className="text-xl font-bold text-[#002147] mb-4">
            Order Summary
          </h3>
          <div className="space-y-3 pb-4 border-b border-gray-200">
            <div className="flex justify-between text-gray-600">
              <span>Items</span>
              <span>{numOfCartItems}</span>
            </div>
            <div className="flex justify-between font-black text-lg text-[#002147]">
              <span>Total Price</span>
              <span>{cartDetails.totalCartPrice} EGP</span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="block w-full text-center bg-[#002147] text-white py-4 rounded-2xl font-bold mt-6 hover:bg-[#007bff] transition-all shadow-lg shadow-blue-100"
          >
            Checkout Now
          </Link>
        </div>
      </div>
    </div>
  );
}
