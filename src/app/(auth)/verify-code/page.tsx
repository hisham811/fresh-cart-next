"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";

export default function VerifyCode() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        { resetCode: code },
      );
      router.push("/reset-password");
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid code");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-primary text-center">
        <ShieldCheck size={50} className="mx-auto text-primary mb-4" />
        <h2 className="text-2xl font-black text-dark mb-2">Verify Email</h2>
        <p className="text-slate-500 text-sm mb-8 font-medium">
          Enter the 6-digit code we sent you
        </p>
        <form onSubmit={handleVerify} className="space-y-6">
          <input
            type="text"
            placeholder="000000"
            maxLength={6}
            className="w-full p-4 border border-secondary/30 rounded-xl outline-none focus:border-primary text-center text-2xl font-black tracking-[0.5em] text-dark"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          {error && <p className="text-red-600 text-xs font-bold">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white p-4 rounded-xl font-bold hover:bg-secondary transition-all shadow-lg flex items-center justify-center disabled:bg-slate-300"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <span className="text-white">VERIFY CODE</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
