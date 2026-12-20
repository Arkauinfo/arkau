"use client";
import { useState } from "react";
import { submitSignup } from "../lib/signup";
import s from "./site.module.css";

export default function Signup({ source, large = false, label = "Get early access" }: { source: string; large?: boolean; label?: string }) {
  const [email, setEmail] = useState("");
  const [st, setSt] = useState<"idle" | "busy" | "ok" | "err">("idle");

  async function go(e: React.FormEvent) {
    e.preventDefault();
    setSt("busy");
    setSt((await submitSignup(email.trim(), source)) ? "ok" : "err");
  }

  if (st === "ok") return <p className={large ? s.done : s.note} role="status">You're on the list. We'll write when something drops.</p>;
  return (
    <form onSubmit={go} className={large ? s.signupLarge : s.signup}>
      <input className={large ? s.emailLarge : s.email} type="email" required placeholder="your email" aria-label="Email address"
        value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      <button className={s.btn} disabled={st === "busy"}>{st === "busy" ? "Saving…" : label}</button>
      {st === "err" && <p className={s.err} role="alert">That didn't go through. Check the address and try again.</p>}
    </form>
  );
}
