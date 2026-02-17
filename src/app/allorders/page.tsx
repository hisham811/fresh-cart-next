"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { Package, CheckCircle2, Clock } from "lucide-react";

export default function AllOrders() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = (session?.user as any)?.token;

      if (!token) {
        if (status !== "loading") setLoading(false);
        return;
      }

      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const userId = payload.id;

        if (userId) {
          const res = await fetch(
            `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
          );
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session, status]);

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="container mx-auto px-6 py-20 pt-32 max-w-5xl">
      <h1 className="text-3xl font-black text-slate-900 mb-10 flex items-center gap-3">
        <Package className="text-blue-600" size={32} /> My Orders History
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <p className="text-slate-500 font-bold">No orders found yet.</p>
        </div>
      ) : (
        <div className="grid gap-8">
          {orders.map((order: any) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden"
            >
              <div className="bg-slate-50/50 p-6 flex flex-wrap justify-between items-center gap-4 border-b border-slate-100">
                <div className="flex gap-8">
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">
                      Date
                    </p>
                    <p className="font-bold text-sm text-slate-700">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">
                      Total Amount
                    </p>
                    <p className="font-black text-sm text-blue-600 uppercase">
                      {order.totalOrderPrice} EGP
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span
                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold ${order.isPaid ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}
                  >
                    {order.isPaid ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <Clock size={14} />
                    )}
                    {order.isPaid ? "Paid" : "Cash on Delivery"}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {order.cartItems.map((item: any) => (
                    <div
                      key={item._id}
                      className="flex gap-4 items-center p-3 rounded-2xl border border-slate-50 hover:bg-slate-50/50 transition-colors"
                    >
                      <div className="relative w-16 h-16 shrink-0 bg-white rounded-xl border border-slate-100 p-1">
                        <Image
                          src={item.product.imageCover}
                          alt={item.product.title}
                          fill
                          className="object-contain"
                          unoptimized
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-800 truncate mb-1">
                          {item.product.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {item.count} ×{" "}
                          <span className="text-blue-600 font-bold">
                            {item.price} EGP
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
