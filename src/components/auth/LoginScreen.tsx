"use client";

import { FormEvent, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { useAppDispatch } from "@/store/hooks";
import { signIn } from "@/store/slices/authSlice";

export function LoginScreen() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Enter a name and an email to continue.");
      return;
    }
    if (!email.includes("@")) {
      setError("That doesn't look like a valid email.");
      return;
    }
    dispatch(signIn({ name: name.trim(), email: email.trim() }));
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="obsidian-card w-full max-w-sm rounded-2xl p-8"
        style={{ "--glow-color": "rgba(45, 212, 191, 0.4)", "--glow-x": "90%", "--glow-y": "0%" } as CSSProperties}
      >
        <div className="mb-6 flex items-center gap-2">
          <div className="neon-text flex h-9 w-9 items-center justify-center rounded-lg border border-[color:var(--neon-teal)] text-[color:var(--neon-teal)] shadow-[var(--glow-teal)]">
            C
          </div>
          <span className="neon-text text-lg font-semibold text-foreground">ContentHub</span>
        </div>

        <h1 className="text-xl font-semibold text-foreground">Sign in to continue</h1>
        <p className="mt-1 text-sm text-foreground/60">
          No real account needed for this demo - any name and email will get you in.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-border-color bg-transparent px-3 py-2 text-sm outline-none focus:border-[color:var(--neon-teal)] focus:shadow-[var(--glow-teal)]"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="text"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className="w-full rounded-lg border border-border-color bg-transparent px-3 py-2 text-sm outline-none focus:border-[color:var(--neon-teal)] focus:shadow-[var(--glow-teal)]"
            />
          </div>

          {error && <p className="text-sm text-[color:var(--neon-pink)]">{error}</p>}

          <button
            type="submit"
            className="neon-text mt-2 w-full rounded-lg border border-[color:var(--neon-teal)] bg-[color:var(--neon-teal)]/10 px-4 py-2 text-sm font-medium text-[color:var(--neon-teal)] shadow-[var(--glow-teal)] transition hover:bg-[color:var(--neon-teal)]/20"
          >
            Continue
          </button>
        </form>
      </motion.div>
    </div>
  );
}
