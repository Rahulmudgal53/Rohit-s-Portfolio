import React from "react";
import { projects } from "../data/projects.js";

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-slate-50 py-24 text-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Portfolio</p>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Selected projects that showcase strategy, design, and growth.</h2>
          <p className="text-lg leading-8 text-slate-600">
            Every project begins with a clear goal and a strong visual direction. Here are examples of work built for modern brands.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-950 via-slate-800 to-slate-900 p-6 text-white">
                <div className="flex h-full flex-col justify-between">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{project.category}</p>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
              </div>
              <div className="space-y-4 p-6">
                <p className="text-sm leading-6 text-slate-600">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
