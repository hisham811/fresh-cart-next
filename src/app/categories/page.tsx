"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, LayoutGrid } from "lucide-react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/categories")
      .then((res) => {
        setCategories(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="container mx-auto pt-32 pb-20 px-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-primary/10 text-primary rounded-2xl">
          <LayoutGrid size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black text-dark">All Categories</h1>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {categories.map((category: any) => (
          <Link
            href={`/categories/${category._id}`}
            key={category._id}
            className="group"
          >
            <Card className="border-none shadow-lg shadow-slate-200/50 rounded-4xl overflow-hidden transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-primary/10">
              <CardContent className="p-0">
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-bold text-dark group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
