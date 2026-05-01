"use client";

import { useEffect, useState } from "react";

export const TopBar = () => {
  const [utc, setUtc] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const time = now.toUTCString().split(" ").slice(4, 5)[0];
      setUtc(time);
    };

    updateTime();

    const id = setInterval(updateTime, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="container flex h-12 items-center justify-between text-[11px] font-mono uppercase tracking-widest">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-safe shadow-[0_0_8px_hsl(var(--safe))] animate-blink" />
            <span className="text-muted-foreground">SYSTEM</span>
            <span className="text-foreground">OPERATIONAL</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="text-muted-foreground">FDA FEED</span>
            <span className="text-primary">SYNCED</span>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <span className="text-muted-foreground">OPENSTATES</span>
            <span className="text-primary">v3</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:block text-muted-foreground">
            DATA REFRESH 00:14:22
          </div>

          <div className="text-foreground">
            {utc ? `${utc} UTC` : "--:--:-- UTC"}
          </div>
        </div>
      </div>
    </div>
  );
};
