import { Metadata } from "next";
import { SEO_PAGES } from "@/lib/seo";
import { buildFAQSchema, buildArticleSchema, buildBreadcrumbSchema, BASE_URL } from "@/lib/schema";
import SEOPageLayout from "@/components/SEOPageLayout";

const PAGE_KEY = "juul-ban-update";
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
    question: "Is JUUL banned in the US?",
    answer:
      "JUUL is not fully banned. The FDA issued a Marketing Denial Order in June 2022, but JUUL obtained a stay through the courts. As of 2025, select JUUL tobacco-flavored products are available with modified authorization, while menthol and other flavors remain unauthorized.",
  },
  {
    question: "Why did the FDA try to ban JUUL?",
    answer:
      "The FDA's 2022 Marketing Denial Order cited insufficient toxicological data in JUUL's PMTA — specifically concerns about potentially harmful chemicals that JUUL didn't adequately characterize in its application, and concerns about youth appeal.",
  },
  {
    question: "Can I still buy JUUL products?",
    answer:
      "Yes. Tobacco-flavored JUUL pods and devices are currently available at many retailers. JUUL's legal battles resulted in partial authorization that allows continued sale of some products. Availability varies by state due to local regulations.",
  },
  {
    question: "What happened to JUUL menthol pods?",
    answer:
      "JUUL menthol pods do not currently have FDA marketing authorization. In states that also prohibit menthol e-cigarettes (like Massachusetts), JUUL menthol was effectively banned at both the state and federal level.",
  },
  {
    question: "Did JUUL lose the lawsuit against the FDA?",
    answer:
      "JUUL's legal battle with the FDA was complex. JUUL successfully stayed the initial ban. Over time, JUUL and the FDA negotiated a path toward partial authorization while JUUL also faced massive civil lawsuits related to youth marketing, eventually settling for billions of dollars.",
  },
];

const TIMELINE = [
  { year: "2019", event: "FDA deadline for PMTAs announced; JUUL files extensive application" },
  { year: "2021", event: "JUUL PMTA review deadline passes; FDA continues review amid controversy" },
  { year: "Jun 2022", event: "FDA issues Marketing Denial Order (MDO) for all JUUL products" },
  { year: "Jun 2022", event: "JUUL obtains federal court stay, allowing continued sales" },
  { year: "2023", event: "JUUL settles multibillion-dollar youth marketing lawsuits" },
  { year: "2024", event: "FDA and JUUL reach partial authorization agreement for tobacco flavors" },
  { year: "2025", event: "JUUL tobacco-flavor products available; menthol and flavors remain unauthorized" },
];

export default function JuulBanUpdatePage() {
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
      { name: "JUUL Ban Update", url: seo.canonical },
    ]),
  ];

  return (
    <SEOPageLayout schemas={schemas}>
      <article className="prose-content">
        <h1>JUUL Ban Update 2025: Is JUUL Still Banned? Everything You Need to Know</h1>

        <p className="lead">
          JUUL's regulatory saga is one of the most dramatic in US consumer product history.
          From market domination to an FDA ban to court battles to partial reinstatement —
          here is the complete, up-to-date picture of JUUL's legal status in 2025.
        </p>

        <h2>JUUL's Rise and Fall</h2>
        <p>
          At its peak around 2018, JUUL commanded nearly 75% of the US e-cigarette market.
          Its sleek design and high-nicotine salt formula made it enormously popular — but also
          drew fierce criticism for what regulators and advocates called an epidemic of youth vaping.
          The subsequent regulatory and legal scrutiny fundamentally changed the company.
        </p>

        <h2>The 2022 FDA Marketing Denial Order</h2>
        <p>
          In June 2022, the FDA issued a Marketing Denial Order (MDO) for all JUUL e-cigarette
          products. The FDA's stated reasons included:
        </p>
        <ul>
          <li>
            Insufficient and conflicting data in JUUL's PMTA regarding potentially harmful chemicals
          </li>
          <li>
            Concerns about genotoxicity studies that showed inconsistent results
          </li>
          <li>
            The FDA could not determine that the products were appropriate for the protection
            of public health given the data gaps
          </li>
        </ul>
        <p>
          The MDO did not specifically cite youth marketing concerns as a scientific basis —
          though those concerns were central to the political environment surrounding the decision.
        </p>

        <h2>The Court Battle and Stay</h2>
        <p>
          JUUL immediately appealed the MDO and obtained an emergency stay from the US Court of
          Appeals for the District of Columbia Circuit. This stay allowed JUUL products to remain
          on store shelves while the appeal proceeded — preventing the de facto overnight ban
          that the MDO would have created.
        </p>
        <p>
          The stay was a significant victory for JUUL, signaling that the court found a substantial
          legal question about whether the FDA had followed proper administrative process. Critics
          argued the FDA's decision may have been politically motivated given congressional pressure.
        </p>

        <h2>JUUL Status Timeline</h2>
        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-event">{item.event}</div>
            </div>
          ))}
        </div>

        <h2>The Lawsuit Settlements</h2>
        <p>
          Parallel to its FDA battles, JUUL faced an enormous wave of civil litigation from states,
          school districts, municipalities, and individual plaintiffs alleging that JUUL deliberately
          marketed its products to minors. JUUL ultimately settled these cases for approximately
          $1.7 billion across multiple settlement agreements, one of the largest consumer product
          liability settlements in recent history.
        </p>

        <h2>Where Does JUUL Stand in 2025?</h2>
        <p>
          As of 2025, JUUL's regulatory status can be summarized as:
        </p>
        <ul>
          <li>
            <strong>Tobacco-flavored JUUL products:</strong> Available with modified FDA authorization
            at many retail locations
          </li>
          <li>
            <strong>Menthol JUUL pods:</strong> Not FDA authorized; unavailable legally
          </li>
          <li>
            <strong>Flavored JUUL pods (mango, mint, etc.):</strong> Long discontinued; not authorized
          </li>
          <li>
            <strong>JUUL company:</strong> Significantly smaller, having sold a majority stake and
            undergone major restructuring following its legal and regulatory troubles
          </li>
        </ul>

        <h2>Who Owns JUUL Now?</h2>
        <p>
          Altria Group (the parent company of Marlboro maker Philip Morris USA) originally invested
          $12.8 billion for a 35% stake in JUUL in 2018. That investment was written down nearly
          entirely as JUUL's market share and valuation collapsed. By 2023, JUUL was operating
          as a much smaller, independently focused company with significantly reduced retail presence
          and employee headcount.
        </p>

        <h2>What This Means for Consumers</h2>
        <p>
          If you're a current JUUL user or considering the brand:
        </p>
        <ul>
          <li>Tobacco-flavored pods are available at many convenience stores and vape shops</li>
          <li>Availability may vary significantly by state, especially where flavor bans exist</li>
          <li>The product line is significantly smaller than it once was</li>
          <li>Many longtime JUUL users have migrated to other pod systems or disposables</li>
        </ul>

        <h2>Frequently Asked Questions About the JUUL Ban</h2>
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
            Last updated: June 2025. JUUL's regulatory and legal status has changed frequently.
            Check current FDA authorization databases for the most up-to-date product status.
          </em>
        </p>
      </article>
    </SEOPageLayout>
  );
}
