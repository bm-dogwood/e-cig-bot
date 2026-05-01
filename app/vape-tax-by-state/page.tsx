import { Metadata } from "next";
import { SEO_PAGES } from "@/lib/seo";
import { buildFAQSchema, buildArticleSchema, buildBreadcrumbSchema, BASE_URL } from "@/lib/schema";
import SEOPageLayout from "@/components/SEOPageLayout";

const PAGE_KEY = "vape-tax-by-state";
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
    question: "How is vape tax calculated?",
    answer:
      "Vape taxes are calculated differently by state. Some states apply a percentage of the wholesale price (e.g., 95% in Minnesota), while others charge a fixed rate per milliliter of e-liquid (e.g., $0.05/mL in some states), and others use a combination of both approaches.",
  },
  {
    question: "Which state has the highest vape tax?",
    answer:
      "Minnesota has one of the highest vape taxes in the US at 95% of the wholesale price, making it among the most expensive states to buy vaping products. Washington DC and Vermont also have very high vape excise taxes.",
  },
  {
    question: "Do all states tax vaping products?",
    answer:
      "No. As of 2025, approximately 35 states have enacted specific e-cigarette excise taxes. The remaining states either rely on general sales tax only or have not yet passed dedicated vaping tax legislation.",
  },
  {
    question: "Are vape taxes the same for disposables and e-liquids?",
    answer:
      "Not always. Some states tax closed-system devices (like pods and disposables) differently from open-system e-liquids. Disposable vapes are often taxed per device or per milliliter, while bottled e-liquid may be taxed as a percentage of wholesale price.",
  },
  {
    question: "How do vape taxes affect the price I pay?",
    answer:
      "Vape taxes are typically embedded in the retail price and passed on to consumers. In high-tax states like Minnesota or Washington, you may pay 40-60% more for the same product compared to low-tax or no-tax states.",
  },
];

const TAX_RATES = [
  { state: "Minnesota", taxType: "% Wholesale", rate: "95%", perML: "—" },
  { state: "Washington DC", taxType: "% Retail", rate: "80%", perML: "—" },
  { state: "Vermont", taxType: "% Wholesale", rate: "92%", perML: "—" },
  { state: "California", taxType: "% Wholesale", rate: "63.49%", perML: "—" },
  { state: "Delaware", taxType: "Per mL", rate: "—", perML: "$0.05/mL" },
  { state: "North Carolina", taxType: "Per mL", rate: "—", perML: "$0.05/mL" },
  { state: "Louisiana", taxType: "Per mL", rate: "—", perML: "$0.05/mL" },
  { state: "Georgia", taxType: "No specific vape tax", rate: "—", perML: "General sales tax only" },
];

export default function VapeTaxByStatePage() {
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
      { name: "Vape Tax by State", url: seo.canonical },
    ]),
  ];

  return (
    <SEOPageLayout schemas={schemas}>
      <article className="prose-content">
        <h1>Vape Tax by State 2025: Complete E-Cigarette & Nicotine Tax Rate Guide</h1>

        <p className="lead">
          State-level vape taxes can dramatically affect the cost of e-cigarettes and e-liquids.
          This guide breaks down every state's vaping tax structure, rates, and how they compare —
          so consumers, retailers, and policymakers can understand what they're dealing with.
        </p>

        <h2>How States Tax Vaping Products</h2>
        <p>
          Unlike cigarettes, which are taxed uniformly per pack at both state and federal levels,
          e-cigarette taxation is highly varied. States have adopted three primary approaches:
        </p>
        <ul>
          <li>
            <strong>Percentage of Wholesale Price (Ad Valorem):</strong> The most common model.
            States apply a percentage tax to the manufacturer or distributor's price before
            retail markup. Minnesota (95%), Vermont (92%), and California (~63%) use this approach.
          </li>
          <li>
            <strong>Per-Milliliter (Volume) Tax:</strong> States charge a fixed amount per mL of
            e-liquid. This is simpler to administer and more predictable for consumers. Common
            rates range from $0.01 to $0.10 per mL.
          </li>
          <li>
            <strong>Per-Unit or Per-Device Tax:</strong> Some states tax closed-system disposables
            or pod packs as a per-unit cost rather than by volume or price.
          </li>
        </ul>

        <h2>State Vape Tax Rate Comparison 2025</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>State</th>
                <th>Tax Type</th>
                <th>Ad Valorem Rate</th>
                <th>Per-mL Rate</th>
              </tr>
            </thead>
            <tbody>
              {TAX_RATES.map((row) => (
                <tr key={row.state}>
                  <td>{row.state}</td>
                  <td>{row.taxType}</td>
                  <td>{row.rate}</td>
                  <td>{row.perML}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Highest Vape Tax States</h2>
        <p>
          <strong>Minnesota</strong> leads the nation with a 95% wholesale price tax on all vapor
          products. This makes Minnesota one of the most expensive places in the country to purchase
          e-cigarettes. A device retailing for $20 in another state may effectively cost significantly
          more when Minnesota's tax burden is factored in at the distribution level.
        </p>
        <p>
          <strong>Vermont</strong> (92% wholesale) and <strong>Washington DC</strong> (80% retail
          price) are close behind. <strong>California</strong>'s rate fluctuates annually — it's
          tied to the state's cigarette tax equivalency calculation.
        </p>

        <h2>States with No Dedicated Vape Tax</h2>
        <p>
          A handful of states have not enacted specific e-cigarette excise taxes as of 2025. These
          include states like Georgia, Missouri, and others where vaping products are subject only
          to standard retail sales tax. This creates significant price differentials that drive
          cross-border purchasing in high-tax regions.
        </p>

        <h2>Federal Vape Tax: What You Should Know</h2>
        <p>
          As of 2025, there is no federal excise tax on e-cigarettes or vaping products specifically.
          Several federal proposals have been introduced over the years — most recently as part of
          reconciliation packages — but none have passed. Federal tobacco taxes apply to traditional
          cigarettes and smokeless tobacco but currently do not extend to vapor products.
        </p>

        <h2>How Vape Taxes Affect Retail Prices</h2>
        <p>
          In high-tax states, vape taxes are largely invisible to consumers because they're embedded
          in the wholesale price and passed through the supply chain. However, the effects are real:
        </p>
        <ul>
          <li>
            A 30mL bottle of e-liquid priced at $20 retail in a no-tax state could cost $30+ in
            a state with a 95% wholesale tax.
          </li>
          <li>
            Disposable vapes priced at $15 nationwide may vary by $5-8 in high-tax markets due
            to the embedded tax burden.
          </li>
          <li>
            Online purchases from out-of-state are supposed to include appropriate state taxes,
            but compliance varies significantly.
          </li>
        </ul>

        <h2>Vape Tax Revenue: What Do States Do With It?</h2>
        <p>
          States that collect e-cigarette tax revenue generally direct it toward general funds,
          tobacco prevention programs, or healthcare. A few states have specifically earmarked
          vape tax revenue for youth tobacco prevention campaigns or smoking cessation programs,
          though the practice is not universal.
        </p>

        <h2>Frequently Asked Questions About Vape Taxes</h2>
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
            Last updated: June 2025. Tax rates change frequently with state legislative sessions.
            Verify current rates with your state revenue department or a tax professional.
          </em>
        </p>
      </article>
    </SEOPageLayout>
  );
}
