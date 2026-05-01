export const Footer = () => (
  <footer className="border-t border-border bg-background">
    <div className="container py-16">
      <div className="grid lg:grid-cols-12 gap-8 mb-16">
        <div className="lg:col-span-5">
          <div className="font-display text-6xl tracking-wider mb-4">
            E-CIG<span className="text-primary">.BOT</span>
          </div>
          <p className="text-muted-foreground max-w-md">
            An open regulatory intelligence platform for the U.S. e-cigarette
            industry. Built on federal APIs, public legislative records, and
            continuous state-level monitoring.
          </p>
        </div>

        <div className="lg:col-span-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
            Surfaces
          </div>
          <ul className="space-y-2 text-sm">
            {["States", "PMTA", "Recalls", "Tax", "Quit", "News"].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="hover:text-primary transition-colors"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
            Sources
          </div>
          <ul className="space-y-2 text-sm font-mono">
            <li>FDA Tobacco</li>
            <li>OpenStates v3</li>
            <li>FDA Recalls</li>
            <li>State Revenue</li>
            <li>News RSS</li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
            Disclosure
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            E-CIG.BOT is informational. Nothing here constitutes legal, medical
            or financial advice. Verify all data against primary sources before
            acting on it.
          </p>
        </div>
      </div>

      <div className="border-t border-border pt-8 flex flex-wrap justify-between items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        <div>© {new Date().getFullYear()} E-CIG.BOT · Issue 042</div>
        <div className="flex items-center gap-4">
          <span className="chip chip-live">Pipeline Live</span>
          <span>Built for operators, regulators & the curious</span>
        </div>
      </div>
    </div>
  </footer>
);
