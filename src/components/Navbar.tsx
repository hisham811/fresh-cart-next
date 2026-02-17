"use client";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import {
  ShoppingCart,
  Heart,
  User,
  LogOut,
  Package,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function Navbar() {
  const { data: session } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { numOfCartItems } = useCart();
  const { wishlistIds } = useWishlist();

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-gray-100 shadow-sm py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-10 h-10 bg-[#007bff] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100 transition-transform group-hover:scale-110">
            F
          </div>
          <span className="text-2xl font-black text-[#002147] tracking-tighter hidden sm:block">
            Fresh<span className="text-[#007bff]">Cart</span>
          </span>
        </Link>

        <div className="hidden md:flex grow justify-center items-center gap-8 text-sm font-bold text-[#002147]/70 uppercase tracking-widest">
          <Link
            href="/products"
            className="hover:text-[#007bff] transition-colors"
          >
            Products
          </Link>
          <Link
            href="/categories"
            className="hover:text-[#007bff] transition-colors"
          >
            Categories
          </Link>
          <Link
            href="/brands"
            className="hover:text-[#007bff] transition-colors"
          >
            Brands
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {session && (
            <>
              <Link
                href="/wishlist"
                className="relative p-2 text-slate-600 hover:text-red-500 transition-colors"
              >
                <Heart size={24} strokeWidth={2.5} />
                {wishlistIds?.length > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold min-w-4.5 h-4.5 flex items-center justify-center rounded-full border-2 border-white px-1">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                className="relative p-2 text-slate-600 hover:text-[#007bff] transition-colors"
              >
                <ShoppingCart size={24} strokeWidth={2.5} />
                {numOfCartItems > 0 && (
                  <span className="absolute top-1 right-1 bg-[#007bff] text-white text-[10px] font-bold min-w-4.5 h-4.5 flex items-center justify-center rounded-full border-2 border-white px-1">
                    {numOfCartItems}
                  </span>
                )}
              </Link>
            </>
          )}

          <div className="ml-2 border-l pl-4 border-gray-100 flex items-center">
            {session ? (
              <div className="relative group">
                <button className="w-10 h-10 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center text-[#002147] font-bold hover:border-[#007bff] transition-all">
                  <User size={20} />
                </button>

                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2 z-60">
                  <div className="px-3 py-2 border-b border-gray-50 mb-1">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      Signed in as
                    </p>
                    <p className="text-sm font-bold text-[#002147] truncate">
                      {session.user?.name}
                    </p>
                  </div>

                  <Link
                    href="/profile"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <User size={16} /> My Profile
                  </Link>
                  <Link
                    href="/allorders"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <Package size={16} /> My Orders
                  </Link>

                  <button
                    onClick={() => signOut()}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-bold mt-1"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-[#002147] font-bold text-sm px-2"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-[#002147] text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-[#007bff] transition-all"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#002147] hover:bg-gray-50 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-100 transition-opacity md:hidden ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 transform ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"} p-6`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-10">
            <span className="font-black text-xl text-[#002147]">Menu</span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-400 hover:text-black"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-5 text-lg font-bold text-[#002147]">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/products" onClick={() => setIsMobileMenuOpen(false)}>
              Products
            </Link>
            <Link href="/categories" onClick={() => setIsMobileMenuOpen(false)}>
              Categories
            </Link>
            <Link href="/brands" onClick={() => setIsMobileMenuOpen(false)}>
              Brands
            </Link>
          </nav>

          {!session && (
            <div className="mt-10 pt-10 border-t border-gray-100 flex flex-col gap-3">
              <Link
                href="/login"
                className="w-full py-3 border border-[#002147] text-[#002147] rounded-xl text-center font-bold"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="w-full py-3 bg-[#007bff] text-white rounded-xl text-center font-bold shadow-lg shadow-blue-100"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
