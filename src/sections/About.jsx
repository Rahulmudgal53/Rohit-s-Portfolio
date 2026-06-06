
import React from "react";

const skills = ["React", "Tailwind CSS", "UI/UX", "Web Performance", "Branding", "Accessibility"];

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">About Me</p>
            <h2 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Building elegant websites that feel polished, personal, and powerful.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-700">
              I create digital experiences for companies and creatives who want a website that reflects their brand, converts visitors, and performs exceptionally across devices.
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {skills.map((skill) => (
                <span key={skill} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-slate-950 p-10 text-white shadow-2xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Quick stats</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/90 p-6">
                <p className="text-3xl font-bold">12+</p>
                <p className="mt-2 text-sm text-slate-400">Years of experience</p>
              </div>
              <div className="rounded-3xl bg-lime-300 p-6 text-slate-950">
                <p className="text-3xl font-bold">80+</p>
                <p className="mt-2 text-sm">Projects delivered</p>
              </div>
              <div className="rounded-3xl bg-slate-900/90 p-6">
                <p className="text-3xl font-bold">24/7</p>
                <p className="mt-2 text-sm text-slate-400">Reliable support</p>
              </div>
              <div className="rounded-3xl bg-lime-300 p-6 text-slate-950">
                <p className="text-3xl font-bold">98%</p>
                <p className="mt-2 text-sm">Client satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
