"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BusFront,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        setError(error.message || "Invalid email or password");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#061712] px-4 py-12 text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="pointer-events-none absolute -left-40 top-10 size-[450px] rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[450px] rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">

        {/* Left Content */}
        <div className="hidden lg:block">
          <Link href="/" className="mb-12 inline-flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-800 shadow-lg shadow-teal-900/40">
              <BusFront className="size-6 text-white" />
            </div>

            <div>
              <h2 className="text-xl font-bold">Nazora</h2>
              <p className="text-[10px] font-bold tracking-[0.35em] text-teal-300">
                EXPRESS
              </p>
            </div>
          </Link>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/5 px-4 py-2 text-xs font-semibold tracking-wider text-teal-300">
            <span className="size-2 animate-pulse rounded-full bg-teal-400" />
            YOUR JOURNEY STARTS HERE
          </div>

          <h1 className="max-w-xl text-6xl font-bold leading-[1.12] tracking-tight">
            Welcome
            <br />
            <span className="bg-gradient-to-r from-emerald-200 via-teal-300 to-teal-500 bg-clip-text text-transparent">
              Back Aboard.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-8 text-[#9BB7AC]">
            Your next journey is just a few clicks away.
            Sign in to discover routes, book your favourite
            seats and travel comfortably with Nazora Express.
          </p>

          <div className="mt-10 flex items-center gap-3 text-sm text-[#9BB7AC]">
            <ShieldCheck className="size-5 text-teal-400" />
            Secure and comfortable travel booking
          </div>
        </div>

        {/* Sign In Card */}
        <div className="mx-auto w-full max-w-md">

          <Link
            href="/"
            className="mb-7 inline-flex items-center gap-2 text-sm text-[#9BB7AC] transition hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <div className="rounded-[28px] border border-white/10 bg-[#0b211a]/80 p-7 shadow-[0_30px_100px_-35px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-9">

            <div className="mb-8 lg:hidden">
              <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-800">
                <BusFront className="size-6" />
              </div>
              <h2 className="text-xl font-bold">Nazora Express</h2>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-xs font-bold tracking-[0.2em] text-teal-400">
                ACCOUNT LOGIN
              </p>

              <h2 className="text-3xl font-bold tracking-tight">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#9BB7AC]">
                Welcome back! Enter your details to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-medium text-[#D5E6DE]">
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-white/10 bg-[#061712]/70 transition focus-within:border-teal-400/60 focus-within:ring-2 focus-within:ring-teal-400/10">
                  <Mail className="ml-4 size-5 text-teal-400" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full bg-transparent px-4 py-4 text-sm text-white outline-none placeholder:text-[#60786E]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#D5E6DE]">
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-white/10 bg-[#061712]/70 transition focus-within:border-teal-400/60 focus-within:ring-2 focus-within:ring-teal-400/10">
                  <LockKeyhole className="ml-4 size-5 text-teal-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full bg-transparent px-4 py-4 text-sm text-white outline-none placeholder:text-[#60786E]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="mr-4 text-[#78968A] hover:text-teal-300"
                  >
                    {showPassword ? (
                      <EyeOff className="size-5" />
                    ) : (
                      <Eye className="size-5" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-teal-500 via-emerald-600 to-emerald-800 py-4 font-semibold text-white shadow-lg shadow-emerald-950/50 transition hover:-translate-y-0.5 hover:shadow-teal-900/40 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"}

                {!loading && (
                  <ArrowUpRight className="size-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                )}
              </button>
            </form>

            <div className="mt-8 border-t border-white/10 pt-6 text-center">
              <p className="text-sm text-[#9BB7AC]">
                Don't have an account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-teal-300 transition hover:text-yellow-300"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[#60786E]">
            © 2026 Nazora Express. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}