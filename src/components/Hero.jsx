
import React from "react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-lime-400 via-lime-300 to-white px-6 py-24">
      <div className="absolute inset-x-0 top-0 h-48 bg-slate-950" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6 pt-16 pb-10 lg:pt-24">
            <span className="inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-slate-900/10">
              Design + Development
            </span>
            <h1 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Crafting modern digital experiences for ambitious brands.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-700">
              I help businesses stand out online with polished web design, brand identity, and fast, accessible React websites.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#portfolio" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-slate-800">
                View projects
              </a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-slate-900/10 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-900 hover:bg-slate-100">
                Let's collaborate
              </a>
            </div>
          </div>

          <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-2xl shadow-slate-900/10 backdrop-blur">
            <div className="rounded-[1.75rem] bg-slate-950 p-8 text-white">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Featured Work</p>
              <h2 className="mt-4 text-3xl font-bold">Branding for a digital insurance studio</h2>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                A high-converting website experience with bold color, modern layout, and consistent visual storytelling.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-gradient-to-br from-lime-300 via-lime-200 to-white p-6 text-slate-950 shadow-lg shadow-slate-900/5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-600">Design Systems</p>
                <p className="mt-4 text-2xl font-bold">Design tokens</p>
              </div>
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 text-white shadow-lg shadow-slate-950/20">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Performance</p>
                <p className="mt-4 text-2xl font-bold">Fast & responsive</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
