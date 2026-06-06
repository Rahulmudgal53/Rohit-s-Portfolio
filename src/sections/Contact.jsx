
import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.24em] text-lime-300">Get in touch</p>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Let’s build something compelling together.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Whether you’re launching a new brand or refreshing an existing product, I’m ready to help you bring your vision to the web.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/90 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Email</p>
                <p className="mt-3 text-lg font-semibold">hello@example.com</p>
              </div>
              <div className="rounded-3xl bg-slate-900/90 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Location</p>
                <p className="mt-3 text-lg font-semibold">Remote / Worldwide</p>
              </div>
            </div>
          </div>
          <form className="space-y-6 rounded-[2rem] border border-slate-700 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/30">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Name</label>
              <input type="text" placeholder="Your name" className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-lime-300" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Email</label>
              <input type="email" placeholder="you@example.com" className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-lime-300" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">Message</label>
              <textarea rows="5" placeholder="Tell me about your project" className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-lime-300" />
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-lime-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lime-400">
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
