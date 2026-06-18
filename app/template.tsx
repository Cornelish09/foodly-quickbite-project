"use client";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      // Animasi pas halaman muncul
      initial={{ y: 0.95, opacity: 0 }} 
      animate={{ y: 1, opacity: 1 }}
      // Animasi transisi yang halus
      transition={{ ease: "easeInOut", duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}