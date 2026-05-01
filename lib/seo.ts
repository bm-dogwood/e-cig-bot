export const BASE_URL = "https://e-cig.bot";

export interface PageSEO {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
}

export const SEO_PAGES: Record<string, PageSEO> = {
  "vape-laws-by-state": {
    title: "Vape Laws by State 2025 | E-Cigarette Regulations Guide | E-CIG.BOT",
    description:
      "Complete guide to vape laws by state in 2025. Find out where vaping is legal, restricted, or banned. State-by-state e-cigarette regulations, flavor bans, and compliance info.",
    keywords: [
      "vape laws by state",
      "e-cigarette regulations",
      "state vaping laws 2025",
      "vaping restrictions",
      "vape ban by state",
    ],
    canonical: `${BASE_URL}/vape-laws-by-state`,
  },
  "fda-approved-vapes": {
    title: "FDA Approved Vapes & E-Cigarettes 2025 | Full PMTA List | E-CIG.BOT",
    description:
      "See which vapes and e-cigarettes are FDA approved via PMTA in 2025. Full list of authorized tobacco products, what FDA approval means, and how it affects consumers.",
    keywords: [
      "fda approved vapes",
      "FDA authorized e-cigarettes",
      "PMTA approved vapes",
      "fda approved vape products",
      "FDA vaping",
    ],
    canonical: `${BASE_URL}/fda-approved-vapes`,
  },
  "vape-tax-by-state": {
    title: "Vape Tax by State 2025 | E-Cigarette & Nicotine Tax Rates | E-CIG.BOT",
    description:
      "Compare vape tax rates by state in 2025. Learn how e-cigarette taxes are calculated, which states have the highest nicotine taxes, and how taxes affect vape prices.",
    keywords: [
      "vape tax by state",
      "e-cigarette tax",
      "nicotine tax",
      "vape excise tax",
      "state vaping taxes 2025",
    ],
    canonical: `${BASE_URL}/vape-tax-by-state`,
  },
  "is-vaping-legal": {
    title: "Is Vaping Legal? 2025 US Vaping Legality Guide | E-CIG.BOT",
    description:
      "Is vaping legal in the US in 2025? Understand federal and state laws on e-cigarettes, where vaping is banned in public, and the legal status of different vape products.",
    keywords: [
      "is vaping legal",
      "is vaping legal in the US",
      "vaping laws 2025",
      "is e-cigarette legal",
      "vaping public ban",
    ],
    canonical: `${BASE_URL}/is-vaping-legal`,
  },
  "juul-ban-update": {
    title: "JUUL Ban Update 2025 | Is JUUL Still Banned? Latest News | E-CIG.BOT",
    description:
      "Latest JUUL ban update for 2025. Is JUUL still banned or available? Follow the FDA's rulings, court decisions, and what's changed for JUUL availability in the US.",
    keywords: [
      "juul ban update",
      "is juul banned",
      "juul fda ruling",
      "juul 2025",
      "juul legal status",
    ],
    canonical: `${BASE_URL}/juul-ban-update`,
  },
  "how-to-quit-vaping": {
    title: "How to Quit Vaping in 2025 | Proven Tips & Resources | E-CIG.BOT",
    description:
      "Evidence-based guide on how to quit vaping in 2025. NRT options, withdrawal timeline, apps, and tips to stop using e-cigarettes for good.",
    keywords: [
      "how to quit vaping",
      "quit vaping tips",
      "stop vaping",
      "nicotine withdrawal vaping",
      "quit e-cigarettes",
    ],
    canonical: `${BASE_URL}/how-to-quit-vaping`,
  },
  "vape-age-requirements": {
    title: "Vape Age Requirements by State 2025 | Legal Age to Buy Vapes | E-CIG.BOT",
    description:
      "What is the legal age to buy vapes in 2025? Federal and state age requirements for purchasing e-cigarettes and vaping products in the US.",
    keywords: [
      "vape age requirement",
      "legal age to buy vapes",
      "minimum age vaping",
      "21 to buy vapes",
      "vape age law",
    ],
    canonical: `${BASE_URL}/vape-age-requirements`,
  },
};
