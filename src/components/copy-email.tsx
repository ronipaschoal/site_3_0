"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

type Props = { label: string; copiedLabel: string };

export default function CopyEmail({ label, copiedLabel }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is on screen and can be selected.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-12 cursor-pointer rounded-full bg-sun px-6 font-bold text-ground hover:bg-white"
    >
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
