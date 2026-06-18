"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

// ─── Back Button ──────────────────────────────────────────────────────────────

const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-3 text-gray-500 hover:text-gray-900 transition-colors active:opacity-50"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  </button>
);

// ─── Email Illustration ───────────────────────────────────────────────────────

const EmailIllustration = () => (
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="w-32 h-32 bg-red-50 rounded-full flex items-center justify-center mt-8 mb-2"
  >
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      {/* Envelope body */}
      <motion.rect
        x="6" y="16" width="52" height="36" rx="6"
        stroke="#DC2626" strokeWidth="3" fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
      {/* Envelope flap lines */}
      <motion.path
        d="M6 22l26 18 26-18"
        stroke="#DC2626" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      />
      {/* Checkmark circle */}
      <motion.circle
        cx="48" cy="16" r="10"
        fill="#DC2626"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
      />
      <motion.path
        d="M43 16l3.5 3.5L53 13"
        stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      />
    </svg>
  </motion.div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CheckEmail() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col">

      {/* ── Sticky Header ── */}
      <div className="sticky top-0 z-50 bg-[#FDFDFD]">
        <BackButton onClick={() => router.push("/authorization/forgot-password")} />
      </div>

      {/* ── Content ── */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center px-6 pb-12"
      >
        <EmailIllustration />

        {/* Heading */}
        <div className="text-center mt-4 mb-10">
          <h1 className="text-4xl font-black text-gray-900 leading-tight tracking-tight">
            Check your
            <br />
            <span className="text-red-600">mail</span>
          </h1>
          <p className="mt-4 text-sm text-gray-500 font-medium max-w-[270px] mx-auto leading-relaxed">
            We have just sent instructions to{" "}
            <span className="font-bold text-gray-700">gladys@domain.com</span>
          </p>
        </div>

        {/* Actions */}
        <div className="w-full max-w-sm space-y-4">
          {/* Open email app */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.open("mailto:", "_blank")}
            className="w-full bg-red-600 text-white font-black text-sm tracking-[0.2em] py-5 rounded-2xl shadow-xl shadow-red-200"
          >
            OPEN EMAIL APP
          </motion.button>

          {/* Skip / back to login */}
          <button
            onClick={() => router.push("/authorization/sign-in")}
            className="w-full py-4 rounded-2xl border-2 border-gray-100 text-sm font-bold text-gray-500 hover:border-red-200 hover:text-red-600 transition-all"
          >
            Skip, I'll confirm later
          </button>
        </div>

        {/* Problem link */}
        <p className="mt-8 text-sm text-gray-400 font-medium">
          Having a problem?{" "}
          <button
            onClick={() => router.push("/authorization/forgot-password")}
            className="font-bold text-red-600 hover:underline underline-offset-4"
          >
            Resend email
          </button>
        </p>
      </motion.div>
    </div>
  );
}