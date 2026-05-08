"use client";

import { useState } from "react";

interface NewsletterFormProps {
  inputClassName?: string;
  dark?: boolean;
}

export function NewsletterForm({ dark = false }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  if (submitted) {
    return (
      <p className={`text-sm font-medium ${dark ? "text-[#a8e6a0]" : "text-[#4A7043]"}`}>
        ✓ Thank you! You&apos;re subscribed to our wellness newsletter.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className={`flex-1 md:w-64 px-4 py-2.5 rounded-full text-sm outline-none transition-colors ${
          dark
            ? "bg-[#2a4a2a] border border-[#3a5a3a] text-white placeholder-[#6B8F6B] focus:border-[#4A7043]"
            : "bg-white border border-[#E5D9C2] text-[#2C2C2C] placeholder-[#a0a09a] focus:border-[#4A7043]"
        }`}
      />
      <button
        type="submit"
        className="px-5 py-2.5 rounded-full bg-[#C17A3F] text-white text-sm font-semibold hover:bg-[#a36534] transition-colors whitespace-nowrap"
      >
        Subscribe
      </button>
    </form>
  );
}
