import { useState } from "react";

const STEPS = [
  ["Problem discovery", "Understanding the real problem before choosing the technology."],
  ["Product thinking", "Defining the solution and the experience it should create."],
  ["System architecture", "Designing systems that can be maintained and extended."],
  ["Development", "Building frontend, backend and database components."],
  ["Testing & security", "Validating functionality, reliability and security."],
  ["Deployment", "Shipping the product into the real world."],
  ["Optimization", "Improving performance and the user experience."],
] as const;

export function Lifecycle() {
  const [active, setActive] = useState(0);
  const current = STEPS[active] ?? STEPS[0];
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        <span className="absolute left-4 right-4 top-6 hidden h-px bg-gradient-to-r from-primary/10 via-primary/60 to-accent/10 lg:block" aria-hidden />
        {STEPS.map(([title], index) => (
          <li key={title} className="relative">
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={`flex w-full flex-col items-center gap-3 rounded-xl p-2 text-center text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active === index ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              <span className={`relative z-10 grid size-12 place-items-center rounded-full border font-mono text-sm transition-colors ${active === index ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-card"}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              {title}
            </button>
          </li>
        ))}
      </ol>
      <div className="rounded-2xl border border-border bg-card/60 p-6" aria-live="polite">
        <p className="font-mono text-xs text-primary">STEP {String(active + 1).padStart(2, "0")} / 07</p>
        <h3 className="mt-3 font-display text-2xl font-semibold">{current[0]}</h3>
        <p className="mt-2 text-muted-foreground">{current[1]}</p>
      </div>
    </div>
  );
}