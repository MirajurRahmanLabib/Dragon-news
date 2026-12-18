"use client";

import { useState } from "react";
import Link from "next/link";
import LoginCard from "@/components/test/Login";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your authentication logic (Firebase, NextAuth, custom API) here
    console.log({ email, password });
  };

  return (
    <>
      {/* Login Card */}
      <main className="flex justify-center items-center px-2">
        <div className="w-full max-w-170 bg-white rounded-sm px-8 py-12 md:px-20 md:py-16">
          <h1 className="text-2xl md:text-[32px] font-semibold text-center text-[#403f3f]">
            Login your account
          </h1>

          <hr className="my-9 border-[#e7e7e7]" />

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-base font-semibold text-[#403f3f] mb-3"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-[#f3f3f3] text-[#403f3f] placeholder-[#9f9f9f] text-sm px-5 py-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#403f3f]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-base font-semibold text-[#403f3f] mb-3"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-[#f3f3f3] text-[#403f3f] placeholder-[#9f9f9f] text-sm px-5 py-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#403f3f]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#403f3f] hover:bg-neutral-800 text-white font-semibold py-3.5 rounded-sm transition cursor-pointer mt-2"
            >
              Login
            </button>
          </form>

          <p className="mt-7 text-center text-sm font-semibold text-[#706f6f]">
            Dont’t Have An Account ?{" "}
            <Link
              href="/register"
              className="text-[#f75b5f] hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </main>
      <LoginCard></LoginCard>
    </>
  );
}
