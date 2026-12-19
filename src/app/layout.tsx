import type { Metadata } from "next";
import { DM_Sans, Oswald, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Sparkles from "@/components/Sparkles";

const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-oswald", display: "swap" });
const bn = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["500", "600", "700"], variable: "--font-bn", display: "swap" });

export const metadata: Metadata = {
  title: "PuLace Sneakers — Durga Puja 2027 Collection",
  description: "Pandal-hopping comfort, Shashthi deals and fresh Pujo-day sneakers. Subho Pujo from PuLace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dm.variable} ${oswald.variable} ${bn.variable}`}>
      <body className="font-sans">
        <Sparkles />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
