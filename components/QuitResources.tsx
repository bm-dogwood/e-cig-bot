import { QUIT_RESOURCES } from "@/data/regulations";
import { ArrowUpRight } from "lucide-react";

export const QuitResources = () => {
  return (
    <section id="quit" className="container py-24 scroll-mt-24">
      <header className="grid lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-7">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-safe mb-4 flex items-center gap-3">
            <span className="font-display text-2xl text-foreground">05</span>
            <span className="h-px flex-1 bg-border" />
            <span>Cessation Network</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl tracking-tight leading-none">
            QUIT-VAPING
            <br />
            <span className="text-gradient">RESOURCES</span>
          </h2>
        </div>
        <div className="lg:col-span-5 lg:pl-12 flex items-end">
          <p className="text-muted-foreground">
            Vetted, evidence-backed cessation channels. Every program below has
            clinical or federal backing — no gimmick apps, no influencer
            "methods".
          </p>
        </div>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
        {QUIT_RESOURCES.map((r, i) => (
          <article
            key={r.name}
            className="group relative bg-background p-7 hover:bg-surface-elevated transition-all"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="font-display text-5xl text-stroke">
                {String(i + 1).padStart(2, "0")}
              </div>
              <span
                className={`chip ${
                  r.free
                    ? "border-safe/40 text-safe"
                    : "border-accent/40 text-accent"
                }`}
              >
                {r.free ? "Free" : "Clinical"}
              </span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
              {r.type}
            </div>
            <h3 className="font-display text-2xl mb-3 group-hover:text-primary transition-colors">
              {r.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-6 min-h-[60px]">
              {r.description}
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="font-mono text-xs text-primary">
                {r.contact}
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
