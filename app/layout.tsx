import "./global.css";
import { Red_Hat_Text } from "next/font/google"; // BARU: Panggil Google Font

// Setup font Red Hat Text
const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-red-hat", // Kita simpan di variabel CSS
});

export const metadata = {
  title: `QuickBite - Modern Food Delivery`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* BARU: Pasang variabel font di body agar bisa dibaca Tailwind */}
      <body 
        className={`${redHatText.variable} font-sans`} 
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}