import {
  Search,
  FileText,
  Layers,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery",
    desc: "Understanding your vision, users, goals, and core requirements.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Planning",
    desc: "Defining the roadmap, architecture, and right technology stack.",
    Icon: FileText,
  },
  {
    number: "03",
    title: "UI/UX Design",
    desc: "Designing clear, accessible, and responsive product interfaces.",
    Icon: Layers,
  },
  {
    number: "04",
    title: "Development",
    desc: "Building clean, scalable code through transparent agile sprints.",
    Icon: Code2,
  },
  {
    number: "05",
    title: "Testing",
    desc: "Running thorough QA checks for security, speed, and reliability.",
    Icon: ShieldCheck,
  },
  {
    number: "06",
    title: "Deployment",
    desc: "Launching smoothly with cloud infrastructure and monitoring setup.",
    Icon: Rocket,
  },
  {
    number: "07",
    title: "Support",
    desc: "Delivering ongoing maintenance, updates, and new feature work.",
    Icon: Headphones,
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto bg-white"
    >
      {/* Subtle section dividers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div className="absolute bottom-0 left-0 w-full h-px glow-divider" />
        <div className="absolute inset-0 dot-grid opacity-25" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0052cc] mb-3">
            How We Work
          </p>
          <h2
            className="text-3xl md:text-5xl font-extrabold font-heading mb-4 text-balance"
            style={{ color: "#0d1f5c" }}
          >
            Discover, plan, design, <span className="gradient-text">execute.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-slate-600 font-medium">
            A clear, structured engineering flow from initial concept through launch and ongoing support.
          </p>
        </div>

        {/* Desktop wavy horizontal timeline */}
        <div className="hidden lg:block max-w-7xl mx-auto relative pt-4">
          {/* Dashed SVG wave connecting alternating peak (y=16) and valley (y=84) anchors */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1400 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 right-0 top-[104px] h-[100px] w-full"
          >
            <path
              d="M 0 50 C 40 50, 60 16, 100 16 C 180 16, 220 84, 300 84 C 380 84, 420 16, 500 16 C 580 16, 620 84, 700 84 C 780 84, 820 16, 900 16 C 980 16, 1020 84, 1100 84 C 1180 84, 1220 16, 1300 16 C 1340 16, 1360 50, 1400 50"
              fill="none"
              stroke="rgba(0, 82, 204, 0.55)"
              strokeWidth="2.2"
              strokeDasharray="6 6"
              strokeLinecap="round"
              className="process-wave-flow"
            />
          </svg>

          <ol className="relative z-10 grid grid-cols-7 items-start">
            {steps.map((step, index) => {
              const Icon = step.Icon;
              const isDarkNode = index % 2 === 1;

              return (
                <li
                  key={step.number}
                  className={`flex flex-col items-center text-center px-2 ${
                    isDarkNode ? "mt-[68px]" : "mt-0"
                  }`}
                >
                  {/* Circular icon node with numbered badge */}
                  <div className="relative flex items-center justify-center w-[92px] h-[92px] rounded-full bg-slate-100/90 border border-blue-200/70 shadow-xs">
                    <span
                      className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums leading-none shadow-xs ${
                        isDarkNode
                          ? "bg-[#0d1f5c] text-white"
                          : "bg-[#0052cc] text-white"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div
                      className={`w-[68px] h-[68px] rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:-translate-y-0.5 ${
                        isDarkNode
                          ? "bg-[#0d1f5c] text-white border-2 border-[#0d1f5c] shadow-md"
                          : "bg-white text-[#0d1f5c] border-2 border-[#0052cc] shadow-sm"
                      }`}
                    >
                      <Icon className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>

                  {/* Dotted stem dropping to the wave curve */}
                  <div
                    aria-hidden="true"
                    className="h-[12px] border-l-2 border-dotted border-[#0052cc]/60"
                  />
                  <div
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 -mt-[5px] rounded-full bg-white border-2 ${
                      isDarkNode ? "border-[#0d1f5c]" : "border-[#0052cc]"
                    }`}
                  />

                  {/* Title, accent rule, description */}
                  <div className="mt-5 px-1">
                    <h3
                      className="text-base font-bold font-heading"
                      style={{ color: "#0d1f5c" }}
                    >
                      {step.title}
                    </h3>
                    <div
                      aria-hidden="true"
                      className={`w-8 h-0.5 rounded-full mx-auto my-2.5 ${
                        isDarkNode ? "bg-[#0d1f5c]" : "bg-[#0052cc]"
                      }`}
                    />
                    <p className="text-xs leading-relaxed text-slate-600 font-medium">
                      {step.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile / tablet vertical timeline */}
        <ol className="lg:hidden max-w-xl mx-auto relative space-y-6">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[31px] border-l-2 border-dashed border-[#0052cc]/40"
          />

          {steps.map((step, index) => {
            const Icon = step.Icon;
            const isDarkNode = index % 2 === 1;

            return (
              <li key={step.number} className="relative flex items-start gap-4 sm:gap-5">
                <div className="relative shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-slate-100/90 border border-blue-200/70">
                  <span
                    className={`absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums leading-none ${
                      isDarkNode
                        ? "bg-[#0d1f5c] text-white"
                        : "bg-[#0052cc] text-white"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isDarkNode
                        ? "bg-[#0d1f5c] text-white border-2 border-[#0d1f5c]"
                        : "bg-white text-[#0d1f5c] border-2 border-[#0052cc]"
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  </div>
                </div>

                <div className="pt-2">
                  <h3
                    className="text-lg font-bold font-heading"
                    style={{ color: "#0d1f5c" }}
                  >
                    {step.title}
                  </h3>
                  <div
                    aria-hidden="true"
                    className={`w-7 h-0.5 rounded-full my-1.5 ${
                      isDarkNode ? "bg-[#0d1f5c]" : "bg-[#0052cc]"
                    }`}
                  />
                  <p className="text-sm leading-relaxed text-slate-600 font-medium">
                    {step.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
