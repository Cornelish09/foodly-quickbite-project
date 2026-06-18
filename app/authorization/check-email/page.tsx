import type { Metadata } from "next";
import CheckEmail from "./CheckEmail";

export const metadata: Metadata = {
  title: "Check Your Email | YourApp",
};

export default function CheckEmailPage() {
  return <CheckEmail />;
}