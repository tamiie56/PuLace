"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageShell from "@/components/PageShell";
import { useStore } from "@/lib/store";
import LanternString from "@/components/LanternString";
import { Lantern } from "@/components/Decor";

export default function LoginPage() {
  const router = useRouter();
  const { user, login, logout, notify, wishlist, cartCount } = useStore();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "up" && name.trim().length < 2) return setError("Please enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email address.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    setError("");
    const display = mode === "up" ? name.trim() : email.split("@")[0];
    login({ name: display, email });
    notify(mode === "up" ? "Account created. Welcome!" : "Welcome back!");
    router.push("/");
  };

  const field = "w-full border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-ink";

  return (
    <PageShell>
      <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10">
        <div className="arch-top relative overflow-hidden rounded-2xl bg-white/80 px-6 pb-8 pt-24 shadow-lg sm:px-8">
        <LanternString className="pointer-events-none absolute inset-x-0 top-8 h-[40px] w-full" />
        <div className="pointer-events-none absolute right-5 top-0 flex gap-3" aria-hidden="true">
          <Lantern id="l1" color="#c1121f" len={18} className="swing" /><Lantern id="l2" color="#ffb02e" len={34} className="swing [animation-delay:-1.4s]" />
        </div>
        {user ? (
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-ink font-display text-3xl font-bold uppercase text-lime">{user.name[0]}</div>
            <h1 className="mt-5 font-display text-3xl font-bold uppercase">Hi, {user.name}</h1>
            <p className="mt-1 text-sm text-neutral-600">{user.email}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs font-bold uppercase">
              <Link href="/wishlist" className="border border-ink py-3 hover:bg-ink hover:text-white">Wishlist ({wishlist.length})</Link>
              <Link href="/cart" className="border border-ink py-3 hover:bg-ink hover:text-white">Cart ({cartCount})</Link>
            </div>
            <button onClick={() => { logout(); notify("Logged out"); }} className="mt-4 w-full bg-ink py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-neutral-800">Log out</button>
          </div>
        ) : (
          <>
            <h1 className="text-center font-display text-4xl font-bold uppercase">{mode === "in" ? "Welcome back" : "Join PuLace Club"} 🪔</h1>
            <p className="mt-2 text-center text-sm text-neutral-600">{mode === "in" ? "Sign in to access your wishlist and orders." : "Get Pujo rewards, early access and Pujo drops."}</p>

            <div className="mt-8 grid grid-cols-2 border-b">
              {(["in", "up"] as const).map((m) => (
                <button key={m} onClick={() => { setMode(m); setError(""); }} className={`pb-3 text-xs font-bold uppercase tracking-wider ${mode === m ? "border-b-2 border-ink" : "text-neutral-400"}`}>
                  {m === "in" ? "Sign In" : "Create Account"}
                </button>
              ))}
            </div>

            <form onSubmit={submit} noValidate className="mt-6 space-y-4">
              {mode === "up" && <input className={field} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />}
              <input className={field} type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              <input className={field} type="password" placeholder="Password (min 6 characters)" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "in" ? "current-password" : "new-password"} />
              {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
              <button className="w-full bg-ink py-4 text-xs font-bold uppercase tracking-wider text-lime transition hover:brightness-125">{mode === "in" ? "Sign In" : "Create Account"}</button>
            </form>
            <p className="mt-5 text-center text-[11px] text-neutral-500">Demo login — any valid email and a 6+ character password works.</p>
          </>
        )}
        </div>
      </section>
    </PageShell>
  );
}
