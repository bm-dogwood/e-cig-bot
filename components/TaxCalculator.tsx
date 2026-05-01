"use client";
import { useMemo, useState } from "react";
import { STATES } from "@/data/regulations";
import podMacro from "@/public/pod.jpeg";

export const TaxCalculator = () => {
  const [stateCode, setStateCode] = useState("CA");
  const [wholesale, setWholesale] = useState(15);
  const [bottleSize, setBottleSize] = useState(30);
  const [units, setUnits] = useState(1);

  const state = useMemo(
    () => STATES.find((s) => s.code === stateCode)!,
    [stateCode]
  );

  const calc = useMemo(() => {
    let excise = 0;
    if (state.taxType === "wholesale")
      excise = (wholesale * state.taxValue) / 100;
    else if (state.taxType === "perML") excise = bottleSize * state.taxValue;
    else if (state.taxType === "retail")
      excise = (wholesale * 1.4 * state.taxValue) / 100;
    const subtotal = wholesale * 1.4; // assume 40% retail markup
    const total = (subtotal + excise) * units;
    return {
      excise: excise * units,
      retail: subtotal * units,
      total,
      perUnit: subtotal + excise,
    };
  }, [state, wholesale, bottleSize, units]);

  return (
    <section
      id="tax"
      className="border-y border-border bg-surface scroll-mt-24"
    >
      <div className="container py-24">
        <header className="grid lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-6">
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-3">
              <span className="font-display text-2xl text-foreground">04</span>
              <span className="h-px flex-1 bg-border" />
              <span>Excise · Wholesale · Per-mL</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl tracking-tight leading-none">
              VAPE TAX
              <br />
              <span className="text-gradient">CALCULATOR</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-12 flex items-end">
            <p className="text-muted-foreground">
              Compute landed cost across jurisdictions. Switches automatically
              between wholesale-percentage, per-mL volumetric, and retail excise
              schemes — the three structures U.S. states actually use.
            </p>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-px bg-border border border-border">
          {/* Inputs */}
          <div className="lg:col-span-5 bg-background p-8 space-y-8">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                Jurisdiction
              </label>
              <div className="grid grid-cols-5 gap-px bg-border border border-border max-h-72 overflow-y-auto">
                {STATES.map((s) => (
                  <button
                    key={s.code}
                    onClick={() => setStateCode(s.code)}
                    className={`bg-background py-3 font-display text-lg tracking-wider transition-all ${
                      stateCode === s.code
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-surface"
                    }`}
                  >
                    {s.code}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-3">
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Wholesale Cost · Per Unit
                </label>
                <span className="font-display text-2xl text-primary">
                  ${wholesale.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="50"
                step="0.5"
                value={wholesale}
                onChange={(e) => setWholesale(parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-3">
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Bottle Size · mL
                </label>
                <span className="font-display text-2xl text-primary">
                  {bottleSize}mL
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="100"
                step="1"
                value={bottleSize}
                onChange={(e) => setBottleSize(parseInt(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-3">
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Quantity
                </label>
                <span className="font-display text-2xl text-primary">
                  {units}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-px bg-border border border-border">
                {[1, 5, 10, 25, 100, 500].map((n) => (
                  <button
                    key={n}
                    onClick={() => setUnits(n)}
                    className={`bg-background py-2 font-mono text-xs transition-all ${
                      units === n
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-surface"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="lg:col-span-7 relative bg-background overflow-hidden">
            <img
              src={podMacro.src}
              alt=""
              width={1280}
              height={1280}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
            <div className="relative p-8 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Computation Output
                  </div>
                  <div className="font-display text-3xl">{state.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Tax Type
                  </div>
                  <div className="font-mono text-sm text-primary uppercase">
                    {state.taxType}
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center space-y-6">
                <div className="border-l-2 border-muted pl-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Retail Subtotal
                  </div>
                  <div className="font-display text-4xl">
                    ${calc.retail.toFixed(2)}
                  </div>
                </div>
                <div className="border-l-2 border-warn pl-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Excise Tax Burden
                  </div>
                  <div className="font-display text-4xl text-warn">
                    + ${calc.excise.toFixed(2)}
                  </div>
                </div>
                <div className="border-l-2 border-primary pl-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Landed Cost · Total
                  </div>
                  <div className="font-display text-7xl text-gradient leading-none">
                    ${calc.total.toFixed(2)}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground mt-2">
                    ${calc.perUnit.toFixed(2)} per unit
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Formula · {state.taxRate} · sourced from state revenue databases
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
