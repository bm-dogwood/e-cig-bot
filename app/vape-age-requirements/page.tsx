import { Metadata } from "next";
import { SEO_PAGES } from "@/lib/seo";
import { buildFAQSchema, buildArticleSchema, buildBreadcrumbSchema, BASE_URL } from "@/lib/schema";
import SEOPageLayout from "@/components/SEOPageLayout";

const PAGE_KEY = "vape-age-requirements";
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
    question: "What is the legal age to buy vapes in the US?",
    answer:
      "The federal minimum age to purchase e-cigarettes and all tobacco products in the United States is 21. This law — the Tobacco 21 Act — was signed in December 2019 and applies in all 50 states, superseding any previous state laws that allowed purchases at 18.",
  },
  {
    question: "Can you vape at 18 if you're in the military?",
    answer:
      "No. The federal Tobacco 21 law has no military exemption. While some states previously exempted active-duty military from their age-18 tobacco laws, the federal Tobacco 21 law eliminated any military exception nationwide.",
  },
  {
    question: "Do you need an ID to buy vapes online?",
    answer:
      "Yes. Online vape retailers are required by law to verify buyer age. Most use third-party age verification services that check against public records. Additionally, the PACT Act requires age verification at the point of delivery for online purchases.",
  },
  {
    question: "Can a 21-year-old buy vapes for someone under 21?",
    answer:
      "No. Purchasing tobacco or vaping products for a minor (straw purchasing) is illegal under both federal law and most state laws. Retailers are also prohibited from knowingly selling to adults buying on behalf of minors.",
  },
  {
    question: "What is the penalty for selling vapes to a minor?",
    answer:
      "Retailers who sell vaping products to minors face civil monetary penalties from the FDA, which can reach thousands of dollars per violation and escalate significantly for repeat violations. Continued violations can result in no-tobacco-sale orders, effectively prohibiting a retailer from selling any tobacco products.",
  },
];

const ENFORCEMENT = [
  {
    type: "1st Violation",
    penalty: "Up to $10,957",
    notes: "Warning letters typical for first-time technical violations",
  },
  {
    type: "Subsequent Violations",
    penalty: "Up to $10,957 per violation",
    notes: "Escalating penalties; no-tobacco-sale orders possible",
  },
  {
    type: "No-Tobacco-Sale Order",
    penalty: "Prohibition on all tobacco sales",
    notes: "Issued after repeated violations; devastating for retailers",
  },
];

export default function VapeAgeRequirementsPage() {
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
      { name: "Vape Age Requirements", url: seo.canonical },
    ]),
  ];

  return (
    <SEOPageLayout schemas={schemas}>
      <article className="prose-content">
        <h1>Vape Age Requirements 2025: Legal Age to Buy E-Cigarettes by State</h1>

        <p className="lead">
          The legal age to buy vapes in the United States is 21 — federally, in every state,
          with no exceptions. Here is a comprehensive guide to vape age requirements, how
          Tobacco 21 is enforced, what retailers must do to comply, and what happens when
          the rules are broken.
        </p>

        <h2>The Federal Standard: Tobacco 21</h2>
        <p>
          On December 20, 2019, President Trump signed the Further Consolidated Appropriations
          Act of 2020, which included the Tobacco 21 provision. This raised the federal
          minimum age to purchase all tobacco products — including e-cigarettes, vapes, cigars,
          cigarettes, and smokeless tobacco — from 18 to 21.
        </p>
        <p>
          The law took effect immediately upon signing. Retailers were required to comply
          beginning the day it was signed. It applies to all sellers in all 50 states,
          US territories, and the District of Columbia.
        </p>

        <h2>How Tobacco 21 Changed State Laws</h2>
        <p>
          Prior to the federal Tobacco 21 law, several states had already independently raised
          their tobacco purchasing age to 21 — including California (2016), New Jersey (2017),
          Oregon (2017), and Hawaii (2016). The federal law rendered state-level 18-year-old
          purchasing minimums invalid. Where state law conflicted with federal law by allowing
          younger purchases, federal law prevails.
        </p>
        <p>
          Some states have laws that go beyond the federal standard in other ways — for example,
          age verification requirements, restrictions on vending machine sales, or prohibitions
          on online sales to out-of-state buyers. The federal age floor of 21 is the baseline
          that all states must meet or exceed.
        </p>

        <h2>Does Tobacco 21 Apply to Online Vape Sales?</h2>
        <p>
          Yes. Online retailers selling e-cigarettes must:
        </p>
        <ul>
          <li>
            Verify buyer age at time of purchase using a commercially reasonable age verification
            method (typically a third-party service checking against public databases)
          </li>
          <li>
            Require adult signature upon delivery for all shipments — a direct adult signature,
            not just an adult in the household
          </li>
          <li>
            Register with the ATF and state tax administrators under the PACT Act
          </li>
          <li>
            Collect and remit applicable state excise taxes
          </li>
        </ul>
        <p>
          These requirements have led most major shipping carriers (UPS, FedEx, USPS, DHL) to
          refuse to ship vaping products, creating significant logistical challenges for online
          vape retailers and making direct-to-consumer online sales far more difficult than they
          were before 2021.
        </p>

        <h2>Retailer Age Verification Requirements</h2>
        <p>
          The FDA requires all tobacco retailers to:
        </p>
        <ul>
          <li>
            <strong>Check photo ID</strong> for anyone who appears to be under 27 years old
            (the FDA's recommended best practice, though the legal requirement is simply to
            not sell to anyone under 21)
          </li>
          <li>
            <strong>Accept only government-issued ID:</strong> Driver's license, state ID,
            passport, or military ID
          </li>
          <li>
            <strong>Not accept expired IDs</strong>
          </li>
          <li>
            <strong>Train all staff</strong> on age verification procedures
          </li>
          <li>
            <strong>Post FDA-required signage</strong> about the minimum purchase age at the
            point of sale
          </li>
        </ul>

        <h2>FDA Enforcement: What Happens When Retailers Violate Age Laws</h2>
        <p>
          The FDA conducts regular compliance checks at retail locations — often using young-looking
          adults under 27 as undercover shoppers. Violations result in escalating penalties:
        </p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Violation Type</th>
                <th>Maximum Penalty</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {ENFORCEMENT.map((row) => (
                <tr key={row.type}>
                  <td>{row.type}</td>
                  <td>{row.penalty}</td>
                  <td>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Youth Vaping: The Public Health Context</h2>
        <p>
          Tobacco 21 was motivated largely by data on youth vaping rates. Between 2017 and 2019,
          e-cigarette use among high school students more than doubled, with JUUL driving much of
          the increase. The FDA and public health advocates argued that raising the purchase age to
          21 would reduce access for high school students, whose social networks typically don't
          include many adults over 21.
        </p>
        <p>
          Early data suggests Tobacco 21 has contributed to declining youth vaping rates, though
          researchers note that multiple factors — including the COVID-19 pandemic, increased
          parental monitoring, and changing social dynamics — also played a role.
        </p>

        <h2>Vape Age Requirements for Travelers</h2>
        <p>
          If you travel internationally with vaping products, be aware that age requirements
          vary significantly by country:
        </p>
        <ul>
          <li><strong>United Kingdom:</strong> 18 minimum age for vape purchases</li>
          <li><strong>Canada:</strong> 18 or 19 depending on province</li>
          <li><strong>Australia:</strong> Requires a prescription for nicotine vaping products</li>
          <li><strong>India, Brazil, Thailand:</strong> Vaping products are banned entirely</li>
          <li><strong>European Union:</strong> Generally 18, with significant variation by country</li>
        </ul>

        <h2>Frequently Asked Questions About Vape Age Requirements</h2>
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
            Last updated: June 2025. Age requirement laws apply to all retailers and are
            strictly enforced by the FDA. Retailers should consult legal counsel to ensure
            full compliance with all applicable age verification requirements.
          </em>
        </p>
      </article>
    </SEOPageLayout>
  );
}
