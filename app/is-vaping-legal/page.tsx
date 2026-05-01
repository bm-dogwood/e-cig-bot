import { Metadata } from "next";
import { SEO_PAGES } from "@/lib/seo";
import { buildFAQSchema, buildArticleSchema, buildBreadcrumbSchema, BASE_URL } from "@/lib/schema";
import SEOPageLayout from "@/components/SEOPageLayout";

const PAGE_KEY = "is-vaping-legal";
const seo = SEO_PAGES[PAGE_KEY];

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  alternates: { canonical: seo.canonical },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.canonical,
    siteName: "E-CIG.BOT",
    type: "article",
  },
};

const faqs = [
  {
    question: "Is vaping legal in the United States?",
    answer:
      "Yes, vaping is legal in the United States for adults aged 21 and older. However, individual states and localities impose various restrictions on where vaping is permitted, what products can be sold, and related regulations.",
  },
  {
    question: "Is it illegal to vape in public?",
    answer:
      "Vaping in public is restricted in most states, particularly indoors. Most state clean air laws include e-cigarettes alongside traditional cigarettes, prohibiting vaping in restaurants, bars, workplaces, and government buildings. Outdoor public area restrictions vary widely.",
  },
  {
    question: "Can you vape at 18 legally?",
    answer:
      "No. Since December 2019, the federal minimum age to purchase tobacco and vaping products in the US is 21, raised from 18 under the Tobacco 21 law. There are no exceptions; all retailers — including online stores — must verify age.",
  },
  {
    question: "Is it illegal to vape while driving?",
    answer:
      "Vaping while driving is not explicitly illegal in most states, but it can be cited as distracted driving or reckless driving depending on circumstances and jurisdiction. Some localities have proposed or passed specific vaping-while-driving bans.",
  },
  {
    question: "Is nicotine-free vaping legal everywhere?",
    answer:
      "Nicotine-free vaping occupies an interesting regulatory space. Federally, the FDA regulates products containing nicotine. Zero-nicotine products may not fall under tobacco product regulations, but state laws often apply broadly to all e-cigarettes regardless of nicotine content.",
  },
];

export default function IsVapingLegalPage() {
  const schemas = [
    buildArticleSchema({
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      dateModified: "2025-06-01",
    }),
    buildFAQSchema(faqs),
    buildBreadcrumbSchema([
      { name: "Home", url: BASE_URL },
      { name: "Is Vaping Legal", url: seo.canonical },
    ]),
  ];

  return (
    <SEOPageLayout schemas={schemas}>
      <article className="prose-content">
        <h1>Is Vaping Legal in 2025? A Complete US Vaping Legality Guide</h1>

        <p className="lead">
          Yes — vaping is legal in the United States for adults 21 and older. But the full picture
          is more nuanced than a simple yes or no. Federal law, state statutes, and local ordinances
          create a layered regulatory framework that governs who can vape, where they can vape,
          and what products they can legally buy.
        </p>

        <h2>Federal Law: The Foundation of Vaping Legality</h2>
        <p>
          The FDA regulates e-cigarettes as tobacco products. Under federal law:
        </p>
        <ul>
          <li>Vaping is legal for adults age 21 and older</li>
          <li>All e-cigarette products require FDA marketing authorization (PMTA)</li>
          <li>Retailers cannot sell to anyone under 21</li>
          <li>No federal law currently prohibits vaping in private spaces</li>
          <li>
            Federal buildings and facilities (including airports and federal transit) prohibit
            vaping under federal smoke-free policies
          </li>
        </ul>

        <h2>State Law: The Patchwork of Restrictions</h2>
        <p>
          Each state has its own vaping laws layered on top of federal requirements. The most
          impactful categories are:
        </p>

        <h3>Clean Indoor Air Acts</h3>
        <p>
          Most states have updated their Clean Indoor Air Acts to include e-cigarettes. This means
          vaping is prohibited anywhere smoking is prohibited, which typically includes:
        </p>
        <ul>
          <li>Restaurants and bars</li>
          <li>Offices and workplaces</li>
          <li>Hotels (in common areas)</li>
          <li>Schools and universities</li>
          <li>Healthcare facilities</li>
          <li>Government buildings</li>
          <li>Public transportation vehicles and stations</li>
        </ul>

        <h3>Flavor Bans</h3>
        <p>
          Several states have determined that flavored e-cigarettes — particularly those appealing
          to youth — should be banned from sale entirely. States including Massachusetts, California,
          New York, and New Jersey have enacted statewide flavor bans that make selling flavored
          vapes illegal regardless of the buyer's age.
        </p>

        <h3>Product Authorization Requirements</h3>
        <p>
          Retailers in some states face enhanced obligations to verify that products they stock
          are FDA-authorized. While enforcement varies, selling non-authorized vapes violates
          federal law and, increasingly, state law as well.
        </p>

        <h2>Is Vaping Legal at Work?</h2>
        <p>
          Workplace vaping is largely governed by a combination of state clean air laws and employer
          policy. Even where state law might technically permit it, most employers prohibit vaping
          indoors as a matter of workplace policy. Some states and localities specifically address
          workplace vaping in their legislation, prohibiting it in all shared indoor workspaces.
        </p>

        <h2>Is Vaping Legal in Hotels?</h2>
        <p>
          Individual hotel policies govern in-room vaping. Many hotel chains apply their
          no-smoking policies to vaping as well, with significant fees ($250-$500) for violations
          detected by sensitive smoke/vapor detectors. In states with comprehensive indoor vaping
          bans, hotel rooms may also be subject to those restrictions.
        </p>

        <h2>Is Vaping on Airplanes Legal?</h2>
        <p>
          No. The FAA prohibits vaping on commercial aircraft in the same way it prohibits
          smoking. Fines can be substantial, and some incidents have resulted in criminal charges.
          Traveling with vaping devices is permitted in carry-on baggage (not checked baggage due
          to lithium battery restrictions), but using them during flight is strictly prohibited.
        </p>

        <h2>Legal Gray Areas in Vaping</h2>
        <p>
          Some aspects of vaping legality remain genuinely unsettled:
        </p>
        <ul>
          <li>
            <strong>Nicotine-free vapes:</strong> May not be regulated as "tobacco products" under
            federal law, but state laws may still apply. The regulatory status is evolving.
          </li>
          <li>
            <strong>Cannabis vaping:</strong> Where cannabis is legal, vaping cannabis products
            is subject to cannabis regulations, not tobacco regulations. These are entirely separate
            legal frameworks.
          </li>
          <li>
            <strong>Import and possession of unauthorized products:</strong> While not criminally
            prosecuted for individuals, buying products that haven't been FDA authorized is
            technically supporting an illegal market.
          </li>
        </ul>

        <h2>Penalties for Vaping Where It's Prohibited</h2>
        <p>
          Consequences for vaping in prohibited areas typically include civil fines rather than
          criminal penalties. Fines for violating clean air laws range from $50 to several hundred
          dollars depending on state and locality. Repeat violations or violations in particularly
          sensitive settings (near schools, healthcare facilities) may carry higher penalties.
        </p>

        <h2>Frequently Asked Questions About Vaping Legality</h2>
        <div className="faq-section">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>

        <p className="disclaimer">
          <em>
            Last updated: June 2025. This content is for informational purposes only and does
            not constitute legal advice. Laws vary by jurisdiction and change frequently.
          </em>
        </p>
      </article>
    </SEOPageLayout>
  );
}
