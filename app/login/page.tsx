"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, LogIn, ShieldCheck } from "lucide-react";

type AuthMode = "otp" | "password";

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>("otp");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [signedInUser, setSignedInUser] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;

    if (mode === "otp" && !otpSent) {
      setOtpSent(true);
      return;
    }

    setSignedInUser(identifier.trim());
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Exact Zookti 2-Col Split Auth Card */}
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">
        {/* Left: Instant Sign In */}
        <div className="p-8 sm:p-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-black">
            <LogIn className="h-5 w-5" />
          </div>

          <h1 className="mt-5 text-2xl font-black tracking-tight text-black">
            Instant Sign In
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Login or Register with a one-time code.
          </p>

          {signedInUser ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                <CheckCircle2 className="h-5 w-5" />
                Signed in (Phase 1 Prototype)
              </div>
              <p className="mt-1.5 text-xs text-emerald-700">
                Welcome back, <span className="font-bold">{signedInUser}</span>.
                Live authentication will be wired in Phase 2.
              </p>
              <div className="mt-4 flex gap-2.5">
                <Link
                  href="/shop"
                  className="rounded-lg bg-black px-4 py-2 text-xs font-bold text-white"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSignedInUser(null);
                    setOtpSent(false);
                    setOtpCode("");
                  }}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-black"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Segmented Toggle: Login with OTP | Password */}
              <div className="mt-6 grid grid-cols-2 rounded-full bg-gray-100 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setMode("otp");
                    setOtpSent(false);
                  }}
                  className={`rounded-full py-2 transition-colors ${
                    mode === "otp"
                      ? "bg-[#0A0A0A] text-white shadow-xs"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  Login with OTP
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("password");
                    setOtpSent(false);
                  }}
                  className={`rounded-full py-2 transition-colors ${
                    mode === "password"
                      ? "bg-[#0A0A0A] text-white shadow-xs"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  Password
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase">
                    Email or Phone
                  </label>
                  <div className="mt-1.5 flex overflow-hidden rounded-xl border border-gray-300 bg-white focus-within:border-black">
                    <span className="flex items-center border-r border-gray-200 bg-gray-50 px-3 text-xs font-bold text-gray-700">
                      +977
                    </span>
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="email@example.com or phone number"
                      className="w-full px-3 py-2.5 text-sm text-black placeholder:text-gray-400 focus:outline-none"
                    />
                  </div>
                </div>

                {mode === "password" && (
                  <div>
                    <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-black placeholder:text-gray-400 focus:border-black focus:outline-none"
                    />
                  </div>
                )}

                {mode === "otp" && otpSent && (
                  <div>
                    <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase">
                      6-Digit Verification Code (Simulated: any 6 digits)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="123456"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-center font-mono text-sm tracking-[0.4em] text-black focus:border-black focus:outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0A0A0A] py-3 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
                >
                  {mode === "password"
                    ? "Sign In"
                    : otpSent
                    ? "Verify & Sign In"
                    : "Send Verification Code"}
                </button>
              </form>
            </>
          )}
        </div>

        {/* Right: Connected Access — Exact Zookti Soft Gray Panel */}
        <div className="flex flex-col justify-between border-t border-gray-200 bg-[#F8F9FA] p-8 sm:p-10 md:border-t-0 md:border-l">
          <div>
            <span className="inline-block rounded-full bg-gray-200/80 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-gray-700 uppercase">
              Enterprise Security
            </span>
            <h2 className="mt-3 text-xl font-black tracking-tight text-black">
              Connected Access
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              Join thousands of parents using Babykit Store to manage hospital
              bags, stage bundles, and repeat baby care orders with one-click
              access.
            </p>

            <button
              type="button"
              onClick={() => setSignedInUser("Google Parent Account")}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-[#0A0A0A] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
            >
              Google
            </button>
          </div>

          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-black uppercase">
              <ShieldCheck className="h-4 w-4 text-black" />
              Military Grade
            </div>
            <p className="mt-2 text-xs leading-relaxed text-gray-500 italic">
              &ldquo;Babykit Store uses modern encryption and WebAuthn-ready
              standards to keep your family&apos;s order history and health
              preferences private.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

