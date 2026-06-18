"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../../lib/firebase";  // sesuaikan path jika beda

// ─── Logo ─────────────────────────────────────────────────────────────────────
const FoodlyLogo = () => (
  <div className="relative w-28 h-28 flex items-center justify-center mt-8 mb-2">
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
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
  </div>
);

// ─── Back Button ──────────────────────────────────────────────────────────────
const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick}
    className="flex items-center gap-2 px-4 py-3 text-gray-500 hover:text-gray-900 transition-colors">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  </button>
);

// ─── Toast ────────────────────────────────────────────────────────────────────
const Toast = ({ message, type }: { message: string; type: "success" | "error" }) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
    className={`fixed top-4 left-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl 
      shadow-lg max-w-sm mx-auto ${
      type === "success" ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
    }`}
  >
    {type === "success" ? (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#10B981" />
        <path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) : (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#DC2626" />
        <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )}
    <span className={`text-sm font-semibold ${
      type === "success" ? "text-green-800" : "text-red-800"
    }`}>{message}</span>
  </motion.div>
);

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail]     = useState("");
  const [focused, setFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast]     = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async () => {
    if (!email.trim()) {
      showToast("Masukkan alamat email dulu ya!", "error");
      return;
    }
    if (!email.includes("@")) {
      showToast("Format email tidak valid", "error");
      return;
    }

    setLoading(true);
    try {
      // ✅ Firebase kirim email reset password otomatis
      await sendPasswordResetEmail(auth, email);
      showToast("Link reset terkirim! Cek inbox kamu 📧", "success");
      setTimeout(() => router.push("/authorization/check-email"), 1500);
    } catch (err: unknown) {
      // Handle error code dari Firebase
      const code = (err as { code?: string })?.code;
      if (code === "auth/user-not-found") {
        showToast("Email tidak terdaftar di sistem kami", "error");
      } else if (code === "auth/invalid-email") {
        showToast("Format email tidak valid", "error");
      } else if (code === "auth/too-many-requests") {
        showToast("Terlalu banyak percobaan. Coba lagi nanti.", "error");
      } else {
        showToast("Gagal mengirim email. Coba lagi.", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col">

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} />}
      </AnimatePresence>

      <div className="sticky top-0 z-40 bg-[#FDFDFD]">
        <BackButton onClick={() => router.push("/authorization/sign-in")} />
      </div>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center px-6 pb-12">

        <FoodlyLogo />

        <div className="text-center mt-2 mb-10">
          <h1 className="text-4xl font-black text-gray-900 leading-tight tracking-tight">
            Password reset<br /><span className="text-red-600">link</span>
          </h1>
          <p className="mt-4 text-sm text-gray-500 font-medium max-w-[260px] mx-auto leading-relaxed">
            Enter your email and we'll send you the reset link
          </p>
        </div>

        <div className="w-full max-w-sm space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
              Email
            </label>
            <div className={`flex items-center bg-gray-50 border-2 rounded-2xl px-4 py-4 
              transition-all duration-300 ${
              focused ? "border-red-500 bg-white shadow-lg shadow-red-50" : "border-transparent"
            }`}>
              <input
                type="email"
                value={email}
                placeholder="Enter your email"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                disabled={loading}
                className="flex-1 bg-transparent text-gray-800 font-medium outline-none 
                  text-sm placeholder:text-gray-300 disabled:opacity-50"
              />
            </div>
          </div>

          <motion.button
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full text-white font-black text-sm tracking-[0.2em] py-5 rounded-2xl 
              shadow-xl shadow-red-200 flex items-center justify-center gap-3 transition-all ${
              loading ? "bg-red-400 cursor-not-allowed" : "bg-red-600"
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeOpacity="0.3" strokeWidth="3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </svg>
                SENDING...
              </>
            ) : "SEND RESET LINK"}
          </motion.button>
        </div>

        <button onClick={() => router.push("/authorization/sign-in")}
          className="mt-8 text-sm font-medium text-gray-400 hover:text-red-600 transition-colors">
          Remember password?{" "}
          <span className="font-bold text-red-600">Login</span>
        </button>
      </motion.div>
    </div>
  );
}