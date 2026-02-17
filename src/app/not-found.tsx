"use client";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 pt-20">
      <div className="max-w-xl w-full text-center">
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6 leading-tight">
          Oops! Page <span className="text-blue-600">Not Found</span>
        </h1>

        <p className="text-slate-500 text-lg font-medium mb-12 leading-relaxed">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable. Let's get you back on track!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="w-full sm:w-auto h-14 px-8 bg-slate-900 hover:bg-black text-white rounded-2xl font-bold shadow-xl shadow-slate-200 transition-all active:scale-95"
          >
            <Link href="/">
              <Home className="mr-2" size={20} />
              Back to Home
            </Link>
          </Button>

          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto h-14 px-8 border-2 border-slate-100 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95"
          >
            <ArrowLeft className="mr-2" size={20} />
            Go Backward
          </Button>
        </div>
      </div>
    </div>
  );
}
