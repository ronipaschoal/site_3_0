"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Stays at the top while the page scrolls. Clear over the sunset, then solid,
 * so it reads over both the night and the morning sections.
 */
export default function HeaderBar({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-300 ${
        scrolled ? "bg-ground text-pale" : "text-ground"
      }`}
    >
      {children}
    </header>
  );
}
