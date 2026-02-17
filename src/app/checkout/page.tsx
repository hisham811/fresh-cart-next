"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import {
  CreditCard,
  Truck,
  MapPin,
  Phone,
  Building,
  Loader2,
} from "lucide-react";

export default function CheckoutPage() {
  const { createCashOrder, createOnlineOrder, isGlobalLoading } = useCart();

  const [shippingAddress, setShippingAddress] = useState({
    details: "",
    phone: "",
    city: "",
  });

  const handleCheckout = (type: "cash" | "online") => {
    if (
      !shippingAddress.details ||
      !shippingAddress.phone ||
      !shippingAddress.city
    ) {
      alert("Please fill in all shipping details");
      return;
    }

    if (type === "cash") {
      createCashOrder(shippingAddress);
    } else {
      createOnlineOrder(shippingAddress);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-12">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-900 mb-2">Checkout</h1>
          <p className="text-slate-500 font-medium">
            Please enter your shipping information
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 p-8 border border-slate-100">
          <div className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                <Building size={16} className="text-blue-600" /> City
              </label>
              <input
                value={shippingAddress.city}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    city: e.target.value,
                  })
                }
                type="text"
                placeholder="e.g. Cairo"
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                <Phone size={16} className="text-blue-600" /> Phone Number
              </label>
              <input
                value={shippingAddress.phone}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    phone: e.target.value,
                  })
                }
                type="tel"
                placeholder="01xxxxxxxxx"
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                <MapPin size={16} className="text-blue-600" /> Detailed Address
              </label>
              <textarea
                value={shippingAddress.details}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    details: e.target.value,
                  })
                }
                placeholder="Street name, Building number, Apartment..."
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium h-32 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <button
                disabled={isGlobalLoading}
                onClick={() => handleCheckout("cash")}
                className="flex items-center justify-center gap-3 bg-slate-900 text-white p-4 rounded-2xl font-bold hover:bg-slate-800 transition-all disabled:opacity-50"
              >
                {isGlobalLoading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <Truck size={20} />
                )}
                Cash on Delivery
              </button>

              <button
                disabled={isGlobalLoading}
                onClick={() => handleCheckout("online")}
                className="flex items-center justify-center gap-3 bg-blue-600 text-white p-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 disabled:opacity-50"
              >
                {isGlobalLoading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <CreditCard size={20} />
                )}
                Pay with Card
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-xs mt-8 font-medium">
          All payments are secured and encrypted.
        </p>
      </div>
    </div>
  );
}
