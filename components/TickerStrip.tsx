// Marquee headlines/tags strip
const items = [
  "FDA AUTHORIZES MENTHOL VUSE",
  "MA SENATE BILL 2841 INTRODUCED",
  "NJOY MENTHOL APPROVED — JUNE 21",
  "ELF BAR FACING IMPORT BAN",
  "CA SB 793 ENFORCEMENT EXPANDS",
  "NEW PMTA QUEUE: 312 PRODUCTS",
  "TX RETAINS NO-EXCISE STATUS",
  "RECALL F-2024-2841 ESCO BARS",
  "MN WHOLESALE 95% — HIGHEST",
  "FDA INTERCEPTS 1.4M DISPOSABLES",
];

export const TickerStrip = () => (
  <div className="border-y border-border bg-surface relative overflow-hidden">
    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
    <div className="marquee py-3">
      {[0, 1].map((dup) => (
        <div className="marquee-track" key={dup} aria-hidden={dup === 1}>
          {items.map((t, i) => (
            <div
              key={`${dup}-${i}`}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground whitespace-nowrap"
            >
              <span className="text-primary">◆</span>
              <span className="text-foreground">{t}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);
