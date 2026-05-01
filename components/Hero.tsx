import heroDevice from "@/public/hero.jpeg";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

const tickerStats = [
  { label: "Authorized Products", value: "34", delta: "+2", trend: "up" },
  { label: "Active Recalls", value: "6", delta: "+1", trend: "up" },
  { label: "States w/ Flavor Ban", value: "7", delta: "0", trend: "flat" },
  { label: "Avg. Excise Tax", value: "38.4%", delta: "+1.2", trend: "up" },
  { label: "PMTA Decisions YTD", value: "1.2M", delta: "—", trend: "flat" },
  { label: "Pending Litigation", value: "23", delta: "-2", trend: "down" },
];

export const Hero = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,hsl(var(--primary)/0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,hsl(var(--accent)/0.10),transparent_60%)]" />

      {/* Hero image — behind everything, more present */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={heroDevice.src}
          alt="Regulated e-cigarette device under analysis"
          width={1536}
          height={1536}
          className="absolute inset-0 h-full w-full object-cover opacity-90 contrast-125 saturate-150"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 70% at 50% 45%, black 45%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 70% at 50% 45%, black 45%, transparent 85%)",
          }}
        />
        {/* Cyan tint overlay to integrate with theme without hiding the image */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.25),transparent_70%)] mix-blend-overlay" />
        {/* Light vignette so text stays legible, but much less aggressive */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/80" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
        {/* Crosshair over image */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-primary/25" />
          <div className="absolute top-0 bottom-0 left-1/2 w-px bg-primary/25" />
        </div>
      </div>

      <div className="container relative z-10 pt-16 pb-0">
        {/* Top metadata strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-12 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>ISSUE 042</span>
            <span className="h-3 w-px bg-border" />
            <span>VOL. III · {new Date().getFullYear()}</span>
            <span className="h-3 w-px bg-border" />
            <span className="text-foreground">DASHBOARD / OVERVIEW</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="chip chip-live">DATA LIVE</span>
            <span className="chip">FDA · OPENSTATES · GOOGLE NEWS</span>
          </div>
        </div>

        {/* Centered hero content */}
        <div className="relative flex flex-col items-center text-center pb-20 pt-8">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3">
            <span className="h-px w-12 bg-primary" />
            <span>The Regulatory Operating System</span>
            <span className="h-px w-12 bg-primary" />
          </div>

          <h1 className="font-display text-[clamp(3.5rem,12vw,12rem)] leading-[0.85] tracking-tight">
            <span className="block drop-shadow-[0_0_30px_hsl(var(--background))]">
              EVERY LAW.
            </span>
            <span className="block text-stroke">EVERY STATE.</span>
            <span className="block drop-shadow-[0_0_30px_hsl(var(--background))]">
              ONE <span className="text-gradient">DASHBOARD</span>.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base text-muted-foreground leading-relaxed">
            E-CIG.BOT pipes the FDA Tobacco database, OpenStates legislative
            feeds, recall alerts and per-state tax tables into one
            operator-grade interface. No fluff, no marketing copy — just the
            regulatory reality, refreshed every fourteen minutes.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="#dashboard"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-4 font-mono text-xs uppercase tracking-widest hover:bg-primary-glow transition-all"
            >
              Enter Dashboard
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href="#pmta"
              className="group inline-flex items-center gap-3 border border-border hover:border-primary px-6 py-4 font-mono text-xs uppercase tracking-widest transition-all backdrop-blur-sm bg-background/40"
            >
              PMTA Lookup
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Live ticker grid */}
        <div className="border-t border-border -mx-6 lg:-mx-0">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y md:divide-y-0 divide-border">
            {tickerStats.map((s) => (
              <div
                key={s.label}
                className="p-5 hover:bg-surface-elevated transition-colors group cursor-default"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                  {s.label}
                </div>
                <div className="flex items-baseline justify-between">
                  <div className="font-display text-4xl tracking-tight group-hover:text-primary transition-colors">
                    {s.value}
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs font-mono ${
                      s.trend === "up"
                        ? "text-warn"
                        : s.trend === "down"
                        ? "text-safe"
                        : "text-muted-foreground"
                    }`}
                  >
                    {s.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : s.trend === "down" ? (
                      <ArrowDownRight className="h-3 w-3" />
                    ) : (
                      <Minus className="h-3 w-3" />
                    )}
                    {s.delta}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
