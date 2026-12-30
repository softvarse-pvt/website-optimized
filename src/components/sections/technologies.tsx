const technologies = [
  "React", "Next.js", "Angular", "Node.js", "TypeScript",
  "Python", "Express.js", "NestJS", "MongoDB", "PostgreSQL",
  "MySQL", "Firebase", "Docker", "AWS", "Tailwind CSS", "GitHub",
];

export function Technologies() {
  return (
    <section
      id="technologies"
      aria-label="Technologies we work with"
      className="py-20 overflow-hidden relative bg-white/75 border-y border-blue-500/10"
    >
      <div className="container mx-auto px-4 mb-8 text-center">
        <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-3">
          <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
          <span className="text-xs font-bold tracking-widest uppercase text-[#0052cc]">
            Tech Stack
          </span>
        </div>
        <h2 className="text-xl font-bold font-heading tracking-widest uppercase text-slate-600">
          Powering Modern Applications
        </h2>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 w-10 sm:w-24 md:w-32 h-full z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(255,255,255,1), transparent)" }}
        />
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-10 sm:w-24 md:w-32 h-full z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, rgba(255,255,255,1), transparent)" }}
        />

        <div className="flex whitespace-nowrap gap-4 items-center py-4 animate-marquee">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="flex items-center justify-center px-7 py-3 rounded-full min-w-max bg-white/95 border border-blue-500/15 shadow-xs"
            >
              <span className="font-bold text-sm" style={{ color: "#0d1f5c" }}>
                {tech}
              </span>
            </div>
          ))}
          {technologies.map((tech) => (
            <div
              key={`dup-${tech}`}
              aria-hidden="true"
              className="flex items-center justify-center px-7 py-3 rounded-full min-w-max bg-white/95 border border-blue-500/15 shadow-xs"
            >
              <span className="font-bold text-sm" style={{ color: "#0d1f5c" }}>
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
