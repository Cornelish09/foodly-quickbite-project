import type { Metadata } from "next";
import SignUp from "./SignUp";

export const metadata: Metadata = {
  title: "Sign Up | YourApp",
  description: "Create a new account",
};

export default function SignUpPage() {
  return <SignUp />;
}
