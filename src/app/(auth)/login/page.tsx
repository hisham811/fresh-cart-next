"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false, 
      });

      if (result?.error) {
        setError("Invalid email or password");
        setIsLoading(false);
      } else {
        router.push("/");
        router.refresh(); 
      }
    } catch (err) {
      setError("Check your internet connection");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-primary">
        <h2 className="text-3xl font-bold text-dark text-center mb-8">
          Welcome Back
        </h2>
        
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm mb-4 text-center border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 border border-secondary/30 rounded-lg outline-none focus:border-primary text-dark transition-all"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          
          <div className="space-y-2">
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border border-secondary/30 rounded-lg outline-none focus:border-primary text-dark transition-all"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
            
            <div className="flex justify-end">
              <Link 
                href="/forgot-password" 
                className="text-xs font-bold text-primary hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white p-3 rounded-lg font-bold hover:bg-secondary transition-all shadow-lg active:scale-95 disabled:bg-slate-400"
          >
            {isLoading ? "Processing..." : "LOGIN"}
          </button>
        </form>

        <p className="mt-6 text-center text-dark text-sm">
          Do not have an account?{" "}
          <Link
            href="/register"
            className="text-primary font-bold hover:underline"
          >
            Register Now
          </Link>
        </p>
      </div>
    </div>
  );
}