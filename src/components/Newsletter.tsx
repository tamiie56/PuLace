"use client";
import { useState } from "react";
import { MailIcon } from "./Icons";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState("error");
    setState("done");
    setEmail("");
  };

  return (
    <section id="newsletter" className="mt-10 bg-mint">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <MailIcon width={34} height={34} strokeWidth={1.3} />
          <div>
            <p className="text-[11px] font-extrabold uppercase">Subho Pujo — stay in the know</p>
            <p className="mt-0.5 text-[11px]">Pujo drops, exclusive offers, and restock alerts.</p>
          </div>
        </div>
        <form onSubmit={submit} className="flex w-full md:max-w-xl" noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
            placeholder="Enter your email address"
            aria-label="Email address"
            className={`min-w-0 flex-1 border bg-white px-4 py-3 text-xs outline-none ${state === "error" ? "border-red-500" : "border-transparent"}`}
          />
          <button className="bg-ink px-6 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-neutral-800">Subscribe</button>
        </form>
      </div>
      {state !== "idle" && (
        <p className={`pb-3 text-center text-xs font-medium ${state === "done" ? "text-green-700" : "text-red-600"}`}>
          {state === "done" ? "Thanks for subscribing! Check your inbox." : "Please enter a valid email address."}
        </p>
      )}
    </section>
  );
}
