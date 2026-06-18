import type { Metadata } from "next";
import ForgotPassword from "./ForgotPassword";

export const metadata: Metadata = {
  title: "Forgot Password | YourApp",
};

export default function ForgotPasswordPage() {
  return <ForgotPassword />;
}