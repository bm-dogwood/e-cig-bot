export const Dashboard = () => {
  const sources = [
    {
      name: "FDA Tobacco API",
      endpoint: "api.fda.gov/tobacco",
      status: "ONLINE",
      latency: "142ms",
    },
    {
      name: "OpenStates",
      endpoint: "v3.openstates.org",
      status: "ONLINE",
      latency: "201ms",
    },
    {
      name: "FDA Recalls",
      endpoint: "api.fda.gov/food/enforcement",
      status: "ONLINE",
      latency: "98ms",
    },
    {
      name: "State Tax DBs",
      endpoint: "scrape · 50 jurisdictions",
      status: "SYNCING",
      latency: "2.4s",
    },
    {
      name: "Google News RSS",
      endpoint: "news.google.com/rss",
      status: "ONLINE",
      latency: "187ms",
    },
  ];

  return (
    <section id="dashboard" className="container py-24 scroll-mt-24">
      <header className="mb-12 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-3">
            <span className="font-display text-2xl text-foreground">00</span>
            <span className="h-px flex-1 bg-border" />
            <span>Source Bus</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl tracking-tight leading-none">
            DATA
            <br />
            PIPELINE
          </h2>
        </div>
        <div className="lg:col-span-7 lg:pl-12 flex items-end">
          <p className="text-muted-foreground">
            Five live sources feed every metric on this dashboard. No
            editorialization, no opinion — just the underlying federal and state
            data, exposed.
          </p>
        </div>
      </header>

      <div className="border border-border">
        <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-border bg-surface font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <div className="col-span-1">#</div>
          <div className="col-span-4">Source</div>
          <div className="col-span-4">Endpoint</div>
          <div className="col-span-2">Latency</div>
          <div className="col-span-1 text-right">Status</div>
        </div>
        {sources.map((s, i) => (
          <div
            key={s.name}
            className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-border last:border-b-0 hover:bg-surface transition-colors items-center"
          >
            <div className="col-span-1 font-display text-2xl text-muted-foreground">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="col-span-4 font-medium">{s.name}</div>
            <div className="col-span-4 font-mono text-xs text-primary">
              {s.endpoint}
            </div>
            <div className="col-span-2 font-mono text-xs">{s.latency}</div>
            <div className="col-span-1 flex items-center justify-end gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  s.status === "ONLINE"
                    ? "bg-safe shadow-[0_0_8px_hsl(var(--safe))] animate-blink"
                    : "bg-accent shadow-[0_0_8px_hsl(var(--accent))]"
                }`}
              />
              <span
                className={`font-mono text-[10px] uppercase tracking-widest ${
                  s.status === "ONLINE" ? "text-safe" : "text-accent"
                }`}
              >
                {s.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
