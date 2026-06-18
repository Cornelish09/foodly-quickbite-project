"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../../lib/firebase";  // sesuaikan path jika beda
import Link from "next/link";

// ─── Icons ────────────────────────────────────────────────────────────────────
const AtIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M16 8C16 8 14.5 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12V10.5C17 9.67157 17.6716 9 18.5 9C19.3284 9 20 9.67157 20 10.5V12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4H16"
      stroke="#9a9a9a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="3" stroke="#9a9a9a" strokeWidth="1.8"/>
  </svg>
);

const CloudIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M17.5 19C19.433 19 21 17.433 21 15.5C21 13.567 19.433 12 17.5 12C17.4346 12 17.3697 12.0019 17.3054 12.0055C16.8906 8.62478 14.0041 6 10.5 6C7.02705 6 4.19535 8.52047 3.73145 11.834C2.17646 12.3592 1 13.7997 1 15.5C1 17.433 2.567 19 4.5 19H17.5Z"
      stroke="#9a9a9a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="11" width="14" height="9" rx="2" stroke="#9a9a9a" strokeWidth="1.8"/>
    <path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11"
      stroke="#9a9a9a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="15.5" r="1.5" fill="#9a9a9a"/>
  </svg>
);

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

// ─── Field Component ──────────────────────────────────────────────────────────
function Field({ label, type = "text", value, placeholder, icon, focused, onFocus, onBlur, onChange }: {
  label: string; type?: string; value: string; placeholder?: string;
  icon: React.ReactNode; focused: boolean;
  onFocus: () => void; onBlur: () => void; onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">{label}</label>
      <div className={`flex items-center bg-gray-50 border-2 rounded-2xl px-4 py-4 transition-all duration-300 ${
        focused ? "border-red-500 bg-white shadow-lg shadow-red-50" : "border-transparent"
      }`}>
        <input type={type} value={value} placeholder={placeholder}
          onFocus={onFocus} onBlur={onBlur} onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent text-gray-800 font-medium outline-none text-sm placeholder:text-gray-300" />
        <span className="ml-3 shrink-0">{icon}</span>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function SignUp() {
  const router   = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [focused, setFocused]   = useState<string | null>(null);
  const [loading, setLoading]   = useState<string | null>(null);
  const [toast, setToast]       = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // ── Email Register ────────────────────────────────────────────────────────
  const handleSignUp = async () => {
    if (!username.trim()) { showToast("Username harus diisi", "error"); return; }
    if (!email.trim())    { showToast("Email harus diisi", "error"); return; }
    if (password.length < 6) { showToast("Password minimal 6 karakter", "error"); return; }

    setLoading("email");
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // Simpan display name
      await updateProfile(cred.user, { displayName: username });
      showToast("Akun berhasil dibuat! 🎉", "success");
      setTimeout(() => router.push("/home-screens/home"), 1000);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/email-already-in-use") {
        showToast("Email sudah digunakan. Coba login.", "error");
      } else if (code === "auth/weak-password") {
        showToast("Password terlalu lemah. Min 6 karakter.", "error");
      } else if (code === "auth/invalid-email") {
        showToast("Format email tidak valid", "error");
      } else {
        showToast("Registrasi gagal. Coba lagi.", "error");
      }
    } finally {
      setLoading(null);
    }
  };

  // ── Google Register ───────────────────────────────────────────────────────
  const handleGoogleSignUp = async () => {
    setLoading("google");
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      showToast(`Selamat datang, ${result.user.displayName}! 🎉`, "success");
      setTimeout(() => router.push("/home-screens/home"), 1000);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code !== "auth/popup-closed-by-user") {
        showToast("Login Google gagal. Coba lagi.", "error");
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

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-center mb-8">
          <h1 className="text-4xl font-black text-gray-900 leading-tight tracking-tight">
            Sign up, Your meal<br /><span className="text-gray-900">awaits</span>
          </h1>
          <p className="mt-4 text-sm text-gray-500 font-medium">
            Have an account?{" "}
            <Link href="/authorization/sign-in"
              className="text-red-600 font-bold hover:underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </motion.div>

        <div className="w-full space-y-5">
          <Field label="Username" value={username} icon={<AtIcon />}
            focused={focused === "username"} onFocus={() => setFocused("username")}
            onBlur={() => setFocused(null)} onChange={setUsername} />
          <Field label="Email address" type="email" value={email} icon={<CloudIcon />}
            focused={focused === "email"} onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)} onChange={setEmail} />
          <Field label="Password" type="password" value={password}
            placeholder="Min. 6 karakter" icon={<LockIcon />}
            focused={focused === "password"} onFocus={() => setFocused("password")}
            onBlur={() => setFocused(null)} onChange={setPassword} />

          <motion.button
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            onClick={handleSignUp} disabled={!!loading}
            className={`w-full text-white font-black text-sm tracking-[0.2em] py-5 rounded-2xl 
              shadow-xl shadow-red-200 flex items-center justify-center gap-3 mt-2 transition-all ${
              loading === "email" ? "bg-red-400 cursor-not-allowed" : "bg-red-600"
            }`}>
            {loading === "email" ? (
              <>
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeOpacity="0.3" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                </svg>
                CREATING...
              </>
            ) : "SIGN UP"}
          </motion.button>
        </div>

        <div className="mt-10 w-full">
          <div className="relative flex py-3 items-center">
            <div className="flex-grow border-t border-gray-100" />
            <span className="flex-shrink mx-4 text-xs font-bold text-gray-300 uppercase tracking-widest">
              Or connect with
            </span>
            <div className="flex-grow border-t border-gray-100" />
          </div>

          <div className="mt-6 flex gap-4">
            <button onClick={handleGoogleSignUp} disabled={!!loading}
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
            <button disabled
              className="flex-1 flex items-center justify-center gap-3 border-2 border-gray-50 
                rounded-2xl py-4 opacity-40 cursor-not-allowed">
              <FacebookIcon />
              <span className="text-sm font-bold text-gray-700">Facebook</span>
            </button>
          </div>

          <p className="mt-8 text-center text-xs text-gray-400 font-medium leading-relaxed">
            By signing up, you have agreed to our <br />
            <a href="#" className="text-red-500 font-bold hover:underline underline-offset-2">Terms</a>
            {" "}&amp;{" "}
            <a href="#" className="text-red-500 font-bold hover:underline underline-offset-2">Privacy policy</a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}