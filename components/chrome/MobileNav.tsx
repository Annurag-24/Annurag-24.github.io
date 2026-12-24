"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "./nav";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[15px] font-semibold hover:border-cream/40"
      >
        <span aria-hidden className="grid gap-[5px]">
          <span className={`block h-0.5 w-4 bg-cream transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-0.5 w-4 bg-cream transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-4 bg-cream transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </span>
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="absolute inset-x-0 top-full border-b border-line bg-ink px-4 pb-5 pt-2 shadow-[0_24px_40px_-24px_rgb(23_24_29/0.25)] sm:px-6"
        >
          <ul className="grid">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-lg font-semibold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#contact" onClick={() => setOpen(false)} className="flex min-h-12 items-center text-lg font-semibold text-coral">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
