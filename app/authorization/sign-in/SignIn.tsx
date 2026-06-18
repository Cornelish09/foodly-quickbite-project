"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  FacebookAuthProvider,
} from "firebase/auth";
import { auth } from "../../../lib/firebase";

// ─── Detect mobile ────────────────────────────────────────────────────────────
const isMobile = () =>
  typeof window !== "undefined" &&
  /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);

// ─── Logo ─────────────────────────────────────────────────────────────────────
const FoodlyLogo = () => (
  <div className="relative w-36 h-36 flex items-center justify-center mt-12 mb-0">
    <svg width="130" height="130" viewBox="0 0 100 100" fill="none">
      <motion.path d="M25 55C25 68.8071 36.1929 80 50 80C63.8071 80 75 68.8071 75 55H25Z"
        stroke="#DC2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }} />
      <motion.path d="M40 40C40 40 43 33 40 25" stroke="#DC2626" strokeWidth="6" strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }} />
      <motion.path d="M55 40C55 40 58 33 55 25" stroke="#DC2626" strokeWidth="6" strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }} />
      <motion.circle cx="72" cy="35" r="5" fill="#DC2626"
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 200 }} />
    </svg>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="absolute inset-0 bg-red-600 blur-[50px] rounded-full z-[-1]" />
  </div>
);

// ─── Icons ────────────────────────────────────────────────────────────────────
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
  </svg>
);

// ─── Toast ────────────────────────────────────────────────────────────────────
const Toast = ({ message, type }: { message: string; type: "success" | "error" }) => (
  <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
    className={`fixed top-4 left-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl 
      shadow-lg max-w-sm mx-auto ${
      type === "success" ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
    }`}>
    {type === "success" ? (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#10B981"/>
        <path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ) : (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#DC2626"/>
        <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )}
    <span className={`text-sm font-semibold ${
      type === "success" ? "text-green-800" : "text-red-800"
    }`}>{message}</span>
  </motion.div>
);

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function SignIn() {
  const router = useRouter();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [focused, setFocused]   = useState<string | null>(null);
  const [loading, setLoading]   = useState<string | null>(null);
  const [toast, setToast]       = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // ── Handle redirect result setelah balik dari Google (mobile) ───────────────
  useEffect(() => {
    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          showToast(`Selamat datang, ${result.user.displayName}! 🎉`, "success");
          setTimeout(() => router.push("/home-screens/home"), 1000);
        }
      })
      .catch((err) => {
        const code = (err as { code?: string })?.code;
        if (code && code !== "auth/popup-closed-by-user") {
          showToast("Login Google gagal. Coba lagi.", "error");
        }
      });
  }, []);

  // ── Email Sign In ───────────────────────────────────────────────────────────
  const handleEmailSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      showToast("Email dan password harus diisi", "error");
      return;
    }
    setLoading("email");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      showToast("Berhasil masuk! 🎉", "success");
      setTimeout(() => router.push("/home-screens/home"), 1000);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
        showToast("Email atau password salah", "error");
      } else if (code === "auth/too-many-requests") {
        showToast("Terlalu banyak percobaan. Coba lagi nanti.", "error");
      } else if (code === "auth/invalid-email") {
        showToast("Format email tidak valid", "error");
      } else {
        showToast("Login gagal. Coba lagi.", "error");
      }
    } finally {
      setLoading(null);
    }
  };

  // ── Google Sign In (popup di desktop, redirect di mobile) ──────────────────
  const handleGoogleSignIn = async () => {
    setLoading("google");
    try {
      const provider = new GoogleAuthProvider();
      if (isMobile()) {
        // Mobile: pakai redirect, halaman akan reload lalu getRedirectResult di useEffect
        await signInWithRedirect(auth, provider);
      } else {
        // Desktop: tetap pakai popup
        const result = await signInWithPopup(auth, provider);
        showToast(`Selamat datang, ${result.user.displayName}! 🎉`, "success");
        setTimeout(() => router.push("/home-screens/home"), 1000);
      }
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code !== "auth/popup-closed-by-user") {
        showToast("Login Google gagal. Coba lagi.", "error");
      }
    } finally {
      setLoading(null);
    }
  };

  // ── Facebook Sign In ────────────────────────────────────────────────────────
  const handleFacebookSignIn = async () => {
    setLoading("facebook");
    try {
      const provider = new FacebookAuthProvider();
      if (isMobile()) {
        await signInWithRedirect(auth, provider);
      } else {
        const result = await signInWithPopup(auth, provider);
        showToast(`Selamat datang, ${result.user.displayName}! 🎉`, "success");
        setTimeout(() => router.push("/home-screens/home"), 1000);
      }
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code !== "auth/popup-closed-by-user") {
        showToast("Login Facebook gagal. Coba lagi.", "error");
      }
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center p-6">

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} />}
      </AnimatePresence>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-sm flex flex-col items-center">

        <FoodlyLogo />

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="text-center">
          <h1 className="mt-4 text-4xl font-black text-gray-900 leading-tight tracking-tight">
            Sign in, we'll do the<br />
            <span className="text-red-600">cooking...</span>
          </h1>
          <p className="mt-4 text-sm text-gray-500 font-medium">
            Don't have an account?{" "}
            <button onClick={() => router.push("/authorization/sign-up")}
              className="text-red-600 font-bold hover:underline underline-offset-4">
              Sign up
            </button>
          </p>
        </motion.div>

        <div className="mt-10 w-full space-y-5">
          {/* Email */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
            <div className={`flex items-center bg-gray-50 border-2 rounded-2xl px-4 py-4 transition-all duration-300 ${
              focused === "email" ? "border-red-500 bg-white shadow-lg shadow-red-50" : "border-transparent"
            }`}>
              <input type="email" value={email}
                onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent text-gray-800 font-medium outline-none text-sm placeholder:text-gray-300" />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
            <div className={`flex items-center bg-gray-50 border-2 rounded-2xl px-4 py-4 transition-all duration-300 ${
              focused === "password" ? "border-red-500 bg-white shadow-lg shadow-red-50" : "border-transparent"
            }`}>
              <input type="password" value={password}
                onFocus={() => setFocused("password")} onBlur={() => setFocused(null)}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleEmailSignIn()}
                placeholder="Enter your password"
                className="flex-1 bg-transparent text-gray-800 font-medium outline-none text-sm placeholder:text-gray-300" />
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <button onClick={() => router.push("/authorization/forgot-password")}
              className="text-xs font-bold text-gray-400 hover:text-red-600 transition-colors uppercase tracking-tighter">
              Forgot password?
            </button>
          </div>

          {/* Sign In Button */}
          <motion.button
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            onClick={handleEmailSignIn}
            disabled={!!loading}
            className={`w-full text-white font-black text-sm tracking-[0.2em] py-5 rounded-2xl 
              shadow-xl shadow-red-200 flex items-center justify-center gap-3 mt-4 transition-all ${
              loading === "email" ? "bg-red-400 cursor-not-allowed" : "bg-red-600"
            }`}>
            {loading === "email" ? (
              <>
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeOpacity="0.3" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                </svg>
                SIGNING IN...
              </>
            ) : "SIGN IN"}
          </motion.button>
        </div>

        {/* Social Login */}
        <div className="mt-10 w-full">
          <div className="relative flex py-3 items-center">
            <div className="flex-grow border-t border-gray-100" />
            <span className="flex-shrink mx-4 text-xs font-bold text-gray-300 uppercase tracking-widest">
              Or connect with
            </span>
            <div className="flex-grow border-t border-gray-100" />
          </div>

          <div className="mt-6 flex gap-4">
            {/* Google */}
            <button onClick={handleGoogleSignIn} disabled={!!loading}
              className="flex-1 flex items-center justify-center gap-3 border-2 border-gray-50 
                rounded-2xl py-4 hover:bg-gray-50 transition-all disabled:opacity-50">
              {loading === "google" ? (
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeOpacity="0.4" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              ) : <GoogleIcon />}
              <span className="text-sm font-bold text-gray-700">Google</span>
            </button>

            {/* Facebook */}
            <button onClick={handleFacebookSignIn} disabled={!!loading}
              className="flex-1 flex items-center justify-center gap-3 border-2 border-gray-50 
                rounded-2xl py-4 hover:bg-gray-50 transition-all disabled:opacity-50">
              {loading === "facebook" ? (
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeOpacity="0.4" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              ) : <FacebookIcon />}
              <span className="text-sm font-bold text-gray-700">Facebook</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}