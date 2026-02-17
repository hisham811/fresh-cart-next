"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Award } from "lucide-react";

export default function BrandsPage() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/brands")
      .then((res) => {
        setBrands(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="container mx-auto pt-32 pb-20 px-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
          <Award size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900">Our Brands</h1>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {brands.map((brand: any) => (
          <Link href={`/brands/${brand._id}`} key={brand._id}>
            <Card className="group border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-500 rounded-4xl overflow-hidden cursor-pointer bg-white">
              <CardContent className="p-8 flex flex-col items-center justify-center aspect-square">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
