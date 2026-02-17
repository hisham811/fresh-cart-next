"use client";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/60 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <span className="text-white text-2xl font-black">F</span>
              </div>

              <span className="text-2xl font-[900] tracking-tighter text-slate-900">
                Fresh<span className="text-blue-600">Cart</span>
              </span>
            </Link>
            <p className="text-slate-500 font-medium leading-relaxed max-w-xs">
              Your premium destination for the latest products. We provide
              quality, speed, and trust in every order.
            </p>
          </div>

          <div>
            <h4 className="text-slate-900 font-black uppercase text-xs tracking-widest mb-8">
              Shopping
            </h4>
            <ul className="space-y-4">
              {["Products", "Categories", "Brands"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-slate-500 font-bold hover:text-blue-600 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-black uppercase text-xs tracking-widest mb-8">
              Get in Touch
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-slate-500">
                <MapPin size={18} className="text-blue-600 mt-0.5" />
                <span className="text-sm font-bold">
                  123 Street, Cairo, Egypt
                </span>
              </li>
              <li className="flex items-center gap-3 text-slate-500">
                <Phone size={18} className="text-blue-600" />
                <span className="text-sm font-bold">+20 123 456 789</span>
              </li>
              <li className="flex items-center gap-3 text-slate-500">
                <Mail size={18} className="text-blue-600" />
                <span className="text-sm font-bold">support@freshcart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-slate-400 text-xs font-black uppercase tracking-tighter text-center ">
          © 2026 FRESHCART. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
