import { Activity, Database, Search } from "lucide-react";

export const Nav = () => {
  return (
    <nav className="sticky top-12 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative">
            <div className="h-8 w-8 border border-primary bg-surface flex items-center justify-center">
              <div className="h-3 w-1 bg-accent shadow-[0_0_10px_hsl(var(--accent))]" />
            </div>
            <div className="absolute -inset-px border border-primary/30 -z-10 translate-x-0.5 translate-y-0.5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-wider">
              E-CIG<span className="text-primary">.BOT</span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
              Regulatory Intelligence
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8 text-sm">
          {[
            "Dashboard",
            "States",
            "PMTA",
            "Recalls",
            "Tax",
            "Quit",
            "News",
          ].map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="group relative font-mono uppercase text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="text-primary mr-1.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 border border-border hover:border-primary/50 transition-colors text-xs font-mono uppercase">
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Search</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground hover:bg-primary-glow transition-colors text-xs font-mono uppercase tracking-widest">
            <Activity className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Live Feed</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
