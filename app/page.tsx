"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const FoodlyLogo = () => (
  <div className="relative w-48 h-48 flex items-center justify-center mb-8">
    <svg
      width="160"
      height="160"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Mangkuk Minimalis - Main Element */}
      <motion.path
        d="M20 55C20 71.5685 33.4315 85 50 85C66.5685 85 80 71.5685 80 55H20Z"
        stroke="#DC2626"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
      />

      {/* Steam / Uap Panas 1 */}
      <motion.path
        d="M42 40C42 40 46 32 42 22"
        stroke="#DC2626"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      />

      {/* Steam / Uap Panas 2 */}
      <motion.path
        d="M58 40C58 40 62 32 58 22"
        stroke="#DC2626"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      />

      {/* Modern Accent Dot */}
      <motion.circle
        cx="78"
        cy="35"
        r="6"
        fill="#DC2626"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.2, type: "spring", stiffness: 200 }}
      />
    </svg>

    {/* Subtle Background Glow */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.2, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
      className="absolute inset-0 bg-red-600 blur-[60px] rounded-full z-[-1]"
    />
  </div>
);

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // Timer 3.5 detik untuk pindah ke onboarding
    const timer = setTimeout(() => {
      router.push("/unboarding/onboarding1"); 
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 overflow-hidden">
      <FoodlyLogo />
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-center"
      >
        <h1 className="text-5xl font-black text-gray-900 tracking-tighter">
          Food<span className="text-red-600">ly</span>
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-3 text-gray-400 font-bold uppercase tracking-[0.3em] text-xs"
        >
          Premium Delivery
        </motion.p>
      </motion.div>
    </div>
  );
}