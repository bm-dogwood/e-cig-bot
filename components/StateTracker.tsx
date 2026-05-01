"use client";
import { useEffect, useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
export interface StateRegulation {
  code: string;
  name: string;
  status: "strict" | "moderate" | "lenient";
  flavorBan: "full" | "partial" | "none";
  onlineSales: "banned" | "restricted" | "allowed";
  minAge: number;
  taxRate: string;
  pmtaRequired: boolean;
  notes: string;
  lastUpdate: string;
}

// ─── Demo data ────────────────────────────────────────────────────────────────
const DEMO_STATES: StateRegulation[] = [
  {
    code: "CA",
    name: "California",
    status: "strict",
    flavorBan: "full",
    onlineSales: "banned",
    minAge: 21,
    taxRate: "12.5% wholesale",
    pmtaRequired: true,
    notes:
      "SB-793 enacted a comprehensive statewide flavored tobacco ban in 2022, covering all retail categories. Online sales are prohibited under the STAKE Act. Excise is levied at wholesale and compounds with local business taxes in San Francisco and Los Angeles.",
    lastUpdate: "2024-03-01",
  },
  {
    code: "NY",
    name: "New York",
    status: "strict",
    flavorBan: "full",
    onlineSales: "banned",
    minAge: 21,
    taxRate: "$5.85/cartridge",
    pmtaRequired: true,
    notes:
      "New York levies the highest per-unit vape excise in the nation at $5.85 per cartridge, with additional NYC surtax of $1.50. All flavors except tobacco were banned in 2020. Mail-order and online delivery to consumers is prohibited.",
    lastUpdate: "2024-02-15",
  },
  {
    code: "MA",
    name: "Massachusetts",
    status: "strict",
    flavorBan: "full",
    onlineSales: "banned",
    minAge: 21,
    taxRate: "75% wholesale",
    pmtaRequired: true,
    notes:
      "The first state to enact a statewide flavor ban in 2020. Excise of 75% of wholesale is among the highest ad-valorem rates nationally. Online sales are banned and the state maintains an active enforcement task force.",
    lastUpdate: "2024-01-20",
  },
  {
    code: "NJ",
    name: "New Jersey",
    status: "strict",
    flavorBan: "full",
    onlineSales: "restricted",
    minAge: 21,
    taxRate: "10% retail",
    pmtaRequired: true,
    notes:
      "Comprehensive flavor ban passed in 2021. Online sales are restricted to licensed dealers only with mandatory age verification. State participates in FDA's multi-state enforcement initiative.",
    lastUpdate: "2024-02-01",
  },
  {
    code: "TX",
    name: "Texas",
    status: "lenient",
    flavorBan: "none",
    onlineSales: "allowed",
    minAge: 21,
    taxRate: "None (preempted)",
    pmtaRequired: false,
    notes:
      "Texas has preempted local flavor ordinances and levies no state excise on e-cigarettes. Online sales are unrestricted beyond federal age-verification requirements. PMTA compliance is left to federal enforcement.",
    lastUpdate: "2024-01-05",
  },
  {
    code: "FL",
    name: "Florida",
    status: "lenient",
    flavorBan: "none",
    onlineSales: "allowed",
    minAge: 21,
    taxRate: "None",
    pmtaRequired: false,
    notes:
      "Florida has not enacted statewide flavor restrictions and levies no excise on vaping products. The state has preempted local governments from enacting their own flavor bans.",
    lastUpdate: "2024-01-10",
  },
  {
    code: "WA",
    name: "Washington",
    status: "moderate",
    flavorBan: "partial",
    onlineSales: "restricted",
    minAge: 21,
    taxRate: "9¢/mL",
    pmtaRequired: true,
    notes:
      "Washington bans all flavors except tobacco and menthol. Online sales require a licensed retailer and are subject to PACT Act compliance. The per-milliliter excise applies to open and closed systems.",
    lastUpdate: "2024-02-10",
  },
  {
    code: "CO",
    name: "Colorado",
    status: "moderate",
    flavorBan: "partial",
    onlineSales: "allowed",
    minAge: 21,
    taxRate: "56% MLP",
    pmtaRequired: false,
    notes:
      "Flavored products are restricted in certain localities including Denver, but no statewide ban is in effect. The 56% manufacturer's list price excise applies to all vapor products.",
    lastUpdate: "2024-01-15",
  },
  {
    code: "IL",
    name: "Illinois",
    status: "moderate",
    flavorBan: "none",
    onlineSales: "restricted",
    minAge: 21,
    taxRate: "15% wholesale",
    pmtaRequired: false,
    notes:
      "No statewide flavor ban, though Chicago enacted a municipal ordinance. Online sales require retailer licensure. The 15% wholesale excise was adopted in 2019 as part of a broader tobacco tax package.",
    lastUpdate: "2024-01-25",
  },
  {
    code: "OR",
    name: "Oregon",
    status: "moderate",
    flavorBan: "partial",
    onlineSales: "restricted",
    minAge: 21,
    taxRate: "65% wholesale",
    pmtaRequired: true,
    notes:
      "Oregon bans flavors in cartridge products but permits flavored open-system e-liquids. Online sales are restricted to licensed dealers. The 65% wholesale excise is among the highest ad-valorem rates.",
    lastUpdate: "2024-02-20",
  },
];

// ─── Status config ─────────────────────────────────────────────────────────────
const STATUS_CFG = {
  strict: {
    label: "STRICT",
    color: "text-warn",
    bar: "bg-warn",
    glow: "shadow-[0_0_12px_hsl(var(--warn)/0.6)]",
  },
  moderate: {
    label: "MODERATE",
    color: "text-accent",
    bar: "bg-accent",
    glow: "shadow-[0_0_12px_hsl(var(--accent)/0.5)]",
  },
  lenient: {
    label: "LENIENT",
    color: "text-safe",
    bar: "bg-safe",
    glow: "shadow-[0_0_12px_hsl(var(--safe)/0.5)]",
  },
} as const;

// ─── OpenStates API helpers ────────────────────────────────────────────────────
const OPENSTATES_KEY = process.env.NEXT_PUBLIC_OPENSTATES_API_KEY ?? "";

const STATE_MAP: Record<string, string> = {
  CA: "ca",
  NY: "ny",
  MA: "ma",
  NJ: "nj",
  TX: "tx",
  FL: "fl",
  WA: "wa",
  CO: "co",
  IL: "il",
  OR: "or",
};

async function fetchOpenStatesBills(stateCode: string): Promise<string> {
  if (!OPENSTATES_KEY) return "";
  const jurisdiction = STATE_MAP[stateCode];
  if (!jurisdiction) return "";
  const url = `https://v3.openstates.org/bills?jurisdiction=${jurisdiction}&q=vapor+vape+e-cigarette&sort=updated_desc&per_page=1&apikey=${OPENSTATES_KEY}`;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return "";
    const json = await res.json();
    const bill = json.results?.[0];
    if (!bill) return "";
    const updated = new Date(bill.updated_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    return `Latest bill: ${bill.identifier} — ${bill.title} (updated ${updated}).`;
  } catch {
    return "";
  }
}

// ─── Component ────────────────────────────────────────────────────────────────
export const StateTracker = () => {
  const [states, setStates] = useState<StateRegulation[]>(DEMO_STATES);
  const [filter, setFilter] = useState<
    "all" | "strict" | "moderate" | "lenient"
  >("all");
  const [selected, setSelected] = useState<StateRegulation>(DEMO_STATES[0]);
  const [billNote, setBillNote] = useState<string>("");
  const [loading, setLoading] = useState(false);

  // Fetch live bill info when selection changes
  useEffect(() => {
    setBillNote("");
    let cancelled = false;
    fetchOpenStatesBills(selected.code).then((note) => {
      if (!cancelled) setBillNote(note);
    });
    return () => {
      cancelled = true;
    };
  }, [selected.code]);

  const list = useMemo(
    () => states.filter((s) => filter === "all" || s.status === filter),
    [states, filter]
  );

  return (
    <section id="states" className="container py-24 scroll-mt-24">
      <header className="grid lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-4">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-3">
            <span className="font-display text-2xl text-foreground">01</span>
            <span className="h-px flex-1 bg-border" />
            <span>Regulation Atlas</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl tracking-tight leading-none">
            STATE-BY-STATE
            <br />
            <span className="text-gradient">VAPE LAW</span> TRACKER
          </h2>
        </div>
        <div className="lg:col-span-8 lg:pl-12 flex flex-col justify-end">
          <p className="text-muted-foreground max-w-2xl mb-6">
            Live regulatory posture across {states.length} priority
            jurisdictions. Click any state to inspect flavor bans, online sales
            status, excise structure and the latest legislative movement.
          </p>
          <div className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-widest">
            {(["all", "strict", "moderate", "lenient"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 border transition-all ${
                  filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {f === "all"
                  ? `All · ${states.length}`
                  : `${f} · ${states.filter((s) => s.status === f).length}`}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-px bg-border border border-border">
        {/* List */}
        <div className="lg:col-span-5 bg-background max-h-[640px] overflow-y-auto">
          {list.map((s) => {
            const cfg = STATUS_CFG[s.status];
            const isSelected = selected.code === s.code;
            return (
              <button
                key={s.code}
                onClick={() => setSelected(s)}
                className={`group w-full flex items-center gap-4 px-5 py-4 border-b border-border text-left transition-all ${
                  isSelected ? "bg-surface-elevated" : "hover:bg-surface"
                }`}
              >
                <div
                  className={`w-1 h-12 ${cfg.bar} ${
                    isSelected ? cfg.glow : ""
                  } transition-all`}
                />
                <div className="font-display text-3xl tracking-wider w-12">
                  {s.code}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{s.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {s.taxRate} · Min {s.minAge}
                  </div>
                </div>
                <div
                  className={`font-mono text-[10px] uppercase tracking-widest ${cfg.color}`}
                >
                  {cfg.label}
                </div>
                <ChevronRight
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    isSelected
                      ? "translate-x-1 text-primary"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Detail */}
        <div className="lg:col-span-7 bg-background relative">
          <div className="bg-grid-sm opacity-40 absolute inset-0 pointer-events-none" />
          <div className="relative p-8">
            <div className="flex items-start justify-between mb-8">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  JURISDICTION FILE · UPDATED {selected.lastUpdate}
                </div>
                <h3 className="font-display text-7xl leading-none tracking-tight">
                  {selected.name}
                </h3>
              </div>
              <div className="font-display text-9xl text-stroke leading-none">
                {selected.code}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border mb-8">
              {[
                {
                  l: "Flavor Ban",
                  v: selected.flavorBan.toUpperCase(),
                  accent:
                    selected.flavorBan === "full"
                      ? "warn"
                      : selected.flavorBan === "partial"
                      ? "accent"
                      : "safe",
                },
                {
                  l: "Online Sales",
                  v: selected.onlineSales.toUpperCase(),
                  accent:
                    selected.onlineSales === "banned"
                      ? "warn"
                      : selected.onlineSales === "restricted"
                      ? "accent"
                      : "safe",
                },
                { l: "Min Age", v: `${selected.minAge}+`, accent: "primary" },
                {
                  l: "PMTA Req.",
                  v: selected.pmtaRequired ? "YES" : "NO",
                  accent: "primary",
                },
              ].map((m) => (
                <div key={m.l} className="bg-surface p-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                    {m.l}
                  </div>
                  <div className={`font-display text-2xl text-${m.accent}`}>
                    {m.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-l-2 border-primary pl-5 mb-8">
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">
                Excise Structure
              </div>
              <div className="text-2xl font-medium">{selected.taxRate}</div>
            </div>

            <div className="border border-border bg-surface p-5 mb-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                Field Notes
              </div>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {selected.notes}
              </p>
            </div>

            {/* Live OpenStates bill note */}
            {billNote && (
              <div className="border border-primary/30 bg-primary/5 p-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">
                  OpenStates · Live Bill Activity
                </div>
                <p className="text-sm text-foreground/80">{billNote}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
