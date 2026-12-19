import type { Metadata } from "next";
import { DM_Sans, Noto_Serif_Bengali, Hind_Siliguri, Galada } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Sparkles from "@/components/Sparkles";

const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });
const serif = Noto_Serif_Bengali({ subsets: ["bengali", "latin"], weight: ["500", "600", "700", "800"], variable: "--font-serif", display: "swap" });
const script = Galada({ subsets: ["bengali", "latin"], weight: "400", variable: "--font-script", display: "swap" });
const bn = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["500", "600", "700"], variable: "--font-bn", display: "swap" });

export const metadata: Metadata = {
  title: "PuLace Sneakers — শারদীয়া Durga Puja 2027 Collection",
  description: "আগমনী থেকে দশমী — pandal-hopping comfort, Shashthi deals and fresh Pujo-day sneakers. শুভ শারদীয়া from PuLace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dm.variable} ${serif.variable} ${bn.variable} ${script.variable}`}>
      <body className="font-sans">
        <Sparkles />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
