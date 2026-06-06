import React from "react";

const services = [
  {
    title: "Web Design",
    description: "Create polished site layouts with strong visual hierarchy, typography, and brand expression.",
  },
  {
    title: "React Development",
    description: "Build responsive, accessible React apps with modern UI patterns and performance in mind.",
  },
  {
    title: "Brand Strategy",
    description: "Develop messaging, color systems, and digital identities that make brands memorable.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm uppercase tracking-[0.24em] text-lime-300">What I do</p>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Services built for growing businesses and digital brands.</h2>
          <p className="text-lg leading-8 text-slate-300">
            From product launches to full brand systems, I deliver modern digital experiences designed to captivate your audience.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/30">
              <p className="text-lg font-semibold text-white">{service.title}</p>
              <p className="mt-4 text-slate-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
