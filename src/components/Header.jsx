"use client";
import { useState, useEffect } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEsc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", closeOnEsc);
    return () => window.removeEventListener("keydown", closeOnEsc);
  }, []);

  const nav = [
    { to: "#about", label: "About" },
    { to: "#philosophy", label: "Philosophy" },
    { to: "#vision", label: "Vision & Mission" },
    { to: "#services", label: "Services" },
    { to: "#team", label: "Team" },
    { to: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <img src="/logo_page.jpg" alt="Logo Armada" className="h-10 w-10 object-contain rounded-md" loading="lazy" />
            <div>
              <div className="text-sm font-semibold text-slate-900">Armada Loktuan Mandiri</div>
              <div className="text-xs text-slate-500">Forwarding &amp; Trucking — Bontang</div>
            </div>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex gap-6 items-center">
            {nav.map((n) => (
              <a key={n.to} href={n.to} className="text-sm font-medium text-slate-700 hover:text-slate-900">
                {n.label}
              </a>
            ))}
            <a href="#contact" className="bg-[#17a2b8] text-white px-4 py-2 rounded-md text-sm font-semibold">
              Get in touch
            </a>
          </div>

          {/* Mobile button */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md bg-white border"
            onClick={() => setOpen((s) => !s)}
            aria-label="Open menu"
          >
            <svg className="h-6 w-6 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-2 pb-4 border-t border-slate-100">
            <div className="flex flex-col gap-2 px-2">
              {nav.map((n) => (
                <a key={n.to} href={n.to} className="py-2 px-3 rounded hover:bg-slate-100">
                  {n.label}
                </a>
              ))}
              <a href="#contact" className="mt-2 inline-block bg-[#17a2b8] text-white px-4 py-2 rounded-md text-sm font-semibold">
                Get in touch
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
