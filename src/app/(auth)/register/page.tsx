"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rePassword: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const data = await res.json();

      if (res.ok) {
        router.push("/login");
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      setError("Check your internet connection");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 mt-8">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-primary">
        <h2 className="text-3xl font-bold text-dark mb-8 text-center">
          Create Account
        </h2>
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm mb-4 text-center border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 border border-secondary/30 rounded-lg outline-none focus:border-primary text-dark transition-all"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 border border-secondary/30 rounded-lg outline-none focus:border-primary text-dark transition-all"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-3 border border-secondary/30 rounded-lg outline-none focus:border-primary text-dark transition-all"
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-secondary/30 rounded-lg outline-none focus:border-primary text-dark transition-all"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 border border-secondary/30 rounded-lg outline-none focus:border-primary text-dark transition-all"
            onChange={(e) =>
              setFormData({ ...formData, rePassword: e.target.value })
            }
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white p-3 rounded-lg font-bold hover:bg-secondary transition-all shadow-lg active:scale-95 disabled:bg-slate-400"
          >
            {isLoading ? "Processing..." : "SIGN UP"}
          </button>
        </form>

        <p className="mt-6 text-center text-dark text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-primary font-bold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
