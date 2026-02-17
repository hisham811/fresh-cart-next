"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";

export default function ResetPassword() {
  const [formData, setFormData] = useState({ email: "", newPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await axios.put(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        formData,
      );
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-primary">
        <Lock size={40} className="mx-auto text-primary mb-4" />
        <h2 className="text-2xl font-black text-dark text-center mb-8">
          New Password
        </h2>
        <form onSubmit={handleReset} className="space-y-4">
          <input
            type="email"
            placeholder="Confirm Email"
            className="w-full p-3 border border-secondary/30 rounded-xl outline-none focus:border-primary text-dark"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <input
            type="password"
            placeholder="New Password"
            className="w-full p-3 border border-secondary/30 rounded-xl outline-none focus:border-primary text-dark"
            onChange={(e) =>
              setFormData({ ...formData, newPassword: e.target.value })
            }
            required
          />
          {error && (
            <p className="text-red-600 text-xs font-bold text-center">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white p-4 rounded-xl font-bold hover:bg-secondary transition-all shadow-lg flex items-center justify-center disabled:bg-slate-300"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <span className="text-white">RESET PASSWORD</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
