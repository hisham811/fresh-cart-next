"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Loader2, Mail, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        { email },
      );
      if (data.statusMsg === "success") {
        router.push("/verify-code");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-primary">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center">
            <Mail size={32} />
          </div>
        </div>
        <h2 className="text-2xl font-black text-dark text-center mb-2">
          Forgot Password?
        </h2>
        <p className="text-slate-500 text-center text-sm mb-8 font-medium">
          Enter your registered email below
        </p>
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs mb-6 text-center border border-red-100 font-bold">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 border border-secondary/30 rounded-xl outline-none focus:border-primary text-dark transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white p-4 rounded-xl font-bold hover:bg-secondary transition-all shadow-lg flex items-center justify-center disabled:bg-slate-300"
          >
            {loading ? (
              <Loader2 className="animate-spin mr-2" size={20} />
            ) : (
              <span className="text-white">SEND RESET CODE</span>
            )}
          </button>
        </form>
        <Link
          href="/login"
          className="mt-8 flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors"
        >
          <ArrowLeft size={16} /> Back to Login
        </Link>
      </div>
    </div>
  );
}
