import React from "react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-500">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-8 border-b border-slate-800 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-lime-300">Portfolio</p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">
              Crafted with thoughtful design and modern development to make your brand shine online.
            </p>
          </div>
          <p className="text-sm text-slate-400">© 2026 Portfolio. All rights reserved.</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <p className="mt-3 text-sm text-slate-400">hello@example.com</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Location</p>
            <p className="mt-3 text-sm text-slate-400">Remote / Worldwide</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Follow</p>
            <p className="mt-3 text-sm text-slate-400">LinkedIn · Dribbble · Instagram</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
