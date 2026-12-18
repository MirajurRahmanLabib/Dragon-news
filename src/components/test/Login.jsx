"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginCard() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const validateForm = () => {
        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            return "Email address is required.";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return "Please enter a valid email address.";
        }
        if (!password) {
            return "Password is required.";
        }
        if (password.length < 6) {
            return "Password must be at least 6 characters long.";
        }
        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);
        try {
            // Replace this block with your Firebase / NextAuth / API call
            // Example:
            // const res = await signInWithEmailAndPassword(auth, email.trim(), password);
            await new Promise((resolve) => setTimeout(resolve, 1000));

            if (rememberMe) {
                localStorage.setItem("rememberedEmail", email.trim());
            } else {
                localStorage.removeItem("rememberedEmail");
            }

            setSuccess("Login successful! Redirecting...");
            setTimeout(() => {
                router.push("/");
                router.refresh();
            }, 800);
        } catch (err) {
            setError(
                err?.message || "Invalid email or password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="p-6"></div>


            {/* Login Card */}
            <main className="flex justify-center items-center px-2">
                <div className="w-full max-w-[680px] bg-white rounded-sm px-8 py-12 md:px-20 md:py-16">
                    <h1 className="text-2xl md:text-[32px] font-semibold text-center text-[#403f3f]">
                        Login your account
                    </h1>

                    <hr className="my-9 border-[#e7e7e7]" />

                    {/* Error & Success Alerts */}
                    {error && (
                        <div
                            role="alert"
                            className="mb-6 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-sm"
                        >
                            {error}
                        </div>
                    )}

                    {success && (
                        <div
                            role="status"
                            className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-sm"
                        >
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                        {/* Email Field */}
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
                                autoComplete="email"
                                required
                                disabled={loading}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) setError("");
                                }}
                                placeholder="Enter your email address"
                                className="w-full bg-[#f3f3f3] text-[#403f3f] placeholder-[#9f9f9f] text-sm px-5 py-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#403f3f] disabled:opacity-60"
                            />
                        </div>

                        {/* Password Field with Show/Hide Toggle */}
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-base font-semibold text-[#403f3f] mb-3"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    required
                                    disabled={loading}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (error) setError("");
                                    }}
                                    placeholder="Enter your password"
                                    className="w-full bg-[#f3f3f3] text-[#403f3f] placeholder-[#9f9f9f] text-sm pl-5 pr-12 py-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#403f3f] disabled:opacity-60"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute inset-y-0 right-0 px-4 flex items-center text-[#706f6f] hover:text-[#403f3f] transition cursor-pointer"
                                >
                                    {showPassword ? (
                                        <svg
                                            xmlns="http://w3.org"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.8}
                                            stroke="currentColor"
                                            className="w-5 h-5"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                                            />
                                        </svg>
                                    ) : (
                                        <svg
                                            xmlns="http://w3.org"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.8}
                                            stroke="currentColor"
                                            className="w-5 h-5"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                                            />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="inline-flex items-center gap-2 text-[#706f6f] cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    disabled={loading}
                                    className="w-4 h-4 accent-[#403f3f] rounded-sm cursor-pointer"
                                />
                                <span>Remember me</span>
                            </label>

                            <Link
                                href="/forgot-password"
                                className="text-[#706f6f] hover:text-[#403f3f] hover:underline font-medium"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit Button with Loading Spinner */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#403f3f] hover:bg-neutral-800 disabled:bg-neutral-400 text-white font-semibold py-3.5 rounded-sm transition cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
                        >
                            {loading && (
                                <svg
                                    className="w-5 h-5 animate-spin text-white"
                                    xmlns="http://w3.org"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                    />
                                </svg>
                            )}
                            <span>{loading ? "Logging in..." : "Login"}</span>
                        </button>
                    </form>

                    {/* Register Link */}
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
        </>
    );
}
