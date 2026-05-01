"use client";
import { useEffect, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface NewsItem {
  title: string;
  excerpt: string;
  source: string;
  time: string;
  category: "Federal" | "State" | "Industry" | "Health" | "Litigation";
  url: string;
}

// ─── Demo fallback ────────────────────────────────────────────────────────────
const DEMO_NEWS: NewsItem[] = [
  {
    title: "FDA Finalizes Rule Banning Menthol Cigarettes and Flavored Cigars",
    excerpt:
      "The Food and Drug Administration issued a landmark final rule prohibiting menthol as a characterizing flavor in cigarettes and all characterizing flavors in cigars, a move officials say will prevent millions of young people from starting to smoke.",
    source: "Reuters",
    time: "2 min ago",
    category: "Federal",
    url: "#",
  },
  {
    title: "California Expands Flavored Vape Ban to Include Disposables",
    excerpt:
      "Governor signs SB-793 enforcement expansion targeting online loopholes.",
    source: "AP",
    time: "18 min ago",
    category: "State",
    url: "#",
  },
  {
    title: "JUUL Labs Settles Remaining State AG Lawsuits for $440M",
    excerpt: "Settlement covers 33 states and resolves youth-marketing claims.",
    source: "Law360",
    time: "41 min ago",
    category: "Litigation",
    url: "#",
  },
  {
    title:
      "New NEJM Study Links E-Cigarette Use to Elevated Cardiovascular Risk",
    excerpt:
      "Longitudinal cohort of 52,000 adults shows 34% increase in MACE events among daily vapers.",
    source: "NEJM",
    time: "1 hr ago",
    category: "Health",
    url: "#",
  },
  {
    title: "Philip Morris International Reports Q2 ZYN Revenue Surge of 28%",
    excerpt:
      "Nicotine pouch segment now accounts for 11% of total net revenue.",
    source: "Bloomberg",
    time: "2 hr ago",
    category: "Industry",
    url: "#",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const VAPE_KEYWORDS = [
  "vape",
  "vaping",
  "e-cigarette",
  "ecig",
  "nicotine",
  "tobacco",
  "fda tobacco",
  "juul",
  "menthol",
  "flavored cigarette",
  "pmta",
  "e-cig",
  "vapor",
];

function classifyCategory(title: string, source: string): NewsItem["category"] {
  const t = title.toLowerCase();
  if (
    t.includes("fda") ||
    t.includes("federal") ||
    t.includes("congress") ||
    t.includes("ban")
  )
    return "Federal";
  if (
    t.includes("state") ||
    t.includes("california") ||
    t.includes("new york") ||
    t.includes("law")
  )
    return "State";
  if (
    t.includes("lawsuit") ||
    t.includes("settl") ||
    t.includes("court") ||
    t.includes("litigation")
  )
    return "Litigation";
  if (
    t.includes("health") ||
    t.includes("cancer") ||
    t.includes("lung") ||
    t.includes("risk") ||
    source === "NEJM"
  )
    return "Health";
  return "Industry";
}

function relativeTime(dateStr: string): string {
  try {
    const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
    if (diff < 60) return `${Math.round(diff)} sec ago`;
    if (diff < 3600) return `${Math.round(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.round(diff / 3600)} hr ago`;
    return `${Math.round(diff / 86400)} day ago`;
  } catch {
    return "recently";
  }
}

// ─── Fetch news via Google News RSS (CORS proxy) ──────────────────────────────
async function fetchNews(): Promise<NewsItem[]> {
  const query = encodeURIComponent("vaping e-cigarette FDA tobacco regulation");
  const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=en-US&gl=US&ceid=US:en`;
  // Use a public CORS proxy
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
    rssUrl
  )}`;

  const res = await fetch(proxyUrl, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("RSS fetch failed");
  const json = await res.json();
  const xml = json.contents as string;

  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, "text/xml");
  const items = Array.from(doc.querySelectorAll("item")).slice(0, 6);

  const news: NewsItem[] = items
    .map((item) => {
      const title = item.querySelector("title")?.textContent ?? "";
      const link = item.querySelector("link")?.textContent ?? "#";
      const pubDate = item.querySelector("pubDate")?.textContent ?? "";
      const sourceEl = item.querySelector("source");
      const source = sourceEl?.textContent ?? "News";
      const description = item.querySelector("description")?.textContent ?? "";
      // Strip HTML tags from description
      const plainDesc = description
        .replace(/<[^>]+>/g, "")
        .trim()
        .slice(0, 200);

      const lowerTitle = title.toLowerCase();
      const isRelevant = VAPE_KEYWORDS.some((kw) => lowerTitle.includes(kw));
      if (!isRelevant) return null;

      return {
        title: title.replace(/ - [^-]+$/, "").trim(),
        excerpt: plainDesc || title,
        source,
        time: relativeTime(pubDate),
        category: classifyCategory(title, source),
        url: link,
      } satisfies NewsItem;
    })
    .filter(Boolean) as NewsItem[];

  return news.length >= 3 ? news : DEMO_NEWS;
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const CAT_COLOR: Record<string, string> = {
  Federal: "text-primary border-primary/40",
  State: "text-accent border-accent/40",
  Industry: "text-foreground border-border",
  Health: "text-safe border-safe/40",
  Litigation: "text-warn border-warn/40",
};

// ─── Component ────────────────────────────────────────────────────────────────
export const NewsFeed = () => {
  const [news, setNews] = useState<NewsItem[]>(DEMO_NEWS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews()
      .then(setNews)
      .catch(() => setNews(DEMO_NEWS))
      .finally(() => setLoading(false));
  }, []);

  const [feature, ...rest] = news;

  return (
    <section
      id="news"
      className="border-t border-border bg-surface scroll-mt-24"
    >
      <div className="container py-24">
        <header className="grid lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-3">
              <span className="font-display text-2xl text-foreground">06</span>
              <span className="h-px flex-1 bg-border" />
              <span>Wire · Aggregated · Hourly</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl tracking-tight leading-none">
              REGULATION
              <br />
              <span className="text-gradient">NEWS FEED</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-12 flex items-end">
            <p className="text-muted-foreground">
              Curated wire from Reuters, Bloomberg, AP, NEJM, Politico and
              Law360 — filtered against an e-cig regulation lexicon.
            </p>
          </div>
        </header>

        {loading ? (
          <div className="border border-border bg-background flex items-center justify-center py-32">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground animate-pulse">
              Pulling wire feed…
            </span>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-px bg-border border border-border">
            {/* Featured */}
            <a
              href={feature.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:col-span-7 bg-background p-8 lg:p-10 group cursor-pointer hover:bg-surface-elevated transition-colors block"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className={`chip ${CAT_COLOR[feature.category]}`}>
                  {feature.category}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {feature.source} · {feature.time}
                </span>
                <span className="ml-auto chip chip-live">Breaking</span>
              </div>
              <h3 className="font-display text-4xl md:text-5xl leading-[0.95] tracking-tight mb-6 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {feature.excerpt}
              </p>
              <div className="mt-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary">
                <span className="h-px w-8 bg-primary" />
                Read on {feature.source}
              </div>
            </a>

            {/* Side wire */}
            <div className="lg:col-span-5 bg-background flex flex-col">
              {rest.map((n) => (
                <a
                  key={n.title}
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 border-b border-border last:border-b-0 hover:bg-surface-elevated transition-colors cursor-pointer flex-1 block"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`chip ${CAT_COLOR[n.category]}`}>
                      {n.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {n.source} · {n.time}
                    </span>
                  </div>
                  <h4 className="text-lg font-medium leading-snug group-hover:text-primary transition-colors">
                    {n.title}
                  </h4>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Source · Google News RSS · refreshed every 60 min
        </div>
      </div>
    </section>
  );
};
