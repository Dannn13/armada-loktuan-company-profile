"use client";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-slate-200 mt-10 text-slate-500 text-sm max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center">
      <div>
        <strong>PT ARMADA LOKTUAN MANDIRI</strong><br />
        <span>All rights reserved © {new Date().getFullYear()}</span>
      </div>
      <div>NPWP: 0912 66921572 4000 • NIB: 9120206662443</div>
    </footer>
  );
}
