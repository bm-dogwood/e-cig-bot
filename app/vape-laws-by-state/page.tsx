import { Metadata } from "next";
import { SEO_PAGES } from "@/lib/seo";
import { buildFAQSchema, buildArticleSchema, buildBreadcrumbSchema, BASE_URL } from "@/lib/schema";
import SEOPageLayout from "@/components/SEOPageLayout";

const PAGE_KEY = "vape-laws-by-state";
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
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
};

const faqs = [
  {
    question: "Are vapes legal in all 50 states?",
    answer:
      "Vaping is technically legal in all 50 states for adults 21+, but individual states impose their own restrictions on flavored vapes, sales channels, and where vaping is permitted in public.",
  },
  {
    question: "Which states have banned flavored vapes?",
    answer:
      "Massachusetts, New Jersey, New York, California, and several others have enacted statewide bans or severe restrictions on flavored e-cigarette products, including menthol in some cases.",
  },
  {
    question: "Can cities have stricter vaping laws than the state?",
    answer:
      "Yes. Many cities and counties enforce rules stricter than state law—San Francisco, Chicago, and Boston, for example, have imposed additional local restrictions on vape sales.",
  },
  {
    question: "Do vaping laws apply to disposable vapes the same way?",
    answer:
      "Generally yes. Disposable vapes fall under the same regulatory umbrella as refillable devices and pods for purposes of age verification, flavor bans, and sales restrictions.",
  },
  {
    question: "Where can I vape in public legally?",
    answer:
      "Public vaping rules vary by state and locality. Most states treat vaping identically to smoking in indoor public spaces. Always check local ordinances, as many cities prohibit vaping in parks, bars, restaurants, and government buildings.",
  },
];

const STATE_LAWS = [
  { state: "California", flavorBan: "Yes (statewide)", minAge: 21, publicBan: "Yes" },
  { state: "New York", flavorBan: "Yes (statewide)", minAge: 21, publicBan: "Yes" },
  { state: "Massachusetts", flavorBan: "Yes (statewide)", minAge: 21, publicBan: "Yes" },
  { state: "Texas", flavorBan: "No", minAge: 21, publicBan: "Partial" },
  { state: "Florida", flavorBan: "No", minAge: 21, publicBan: "Partial" },
  { state: "Illinois", flavorBan: "No", minAge: 21, publicBan: "Yes" },
  { state: "New Jersey", flavorBan: "Yes (statewide)", minAge: 21, publicBan: "Yes" },
  { state: "Virginia", flavorBan: "No", minAge: 21, publicBan: "Yes" },
];

export default function VapeLawsByStatePage() {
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
      { name: "Vape Laws by State", url: seo.canonical },
    ]),
  ];

  return (
    <SEOPageLayout schemas={schemas}>
      <article className="prose-content">
        <h1>Vape Laws by State 2025: A Complete Guide to E-Cigarette Regulations</h1>

        <p className="lead">
          Understanding vape laws by state is essential for retailers, consumers, and policy advocates
          alike. E-cigarette regulations in the United States are a patchwork of federal rules,
          state statutes, and local ordinances — and they change frequently. This guide covers every
          major dimension of vaping law across all 50 states as of 2025.
        </p>

        <h2>Federal Baseline: What the FDA Controls</h2>
        <p>
          At the federal level, the FDA regulates e-cigarettes as tobacco products under the Family
          Smoking Prevention and Tobacco Control Act. The key federal rules that apply nationally include:
        </p>
        <ul>
          <li>
            <strong>Minimum purchase age of 21:</strong> The Tobacco 21 law, enacted in December 2019,
            raised the federal minimum age to purchase all tobacco and vaping products to 21.
          </li>
          <li>
            <strong>No sales to minors:</strong> Retailers must verify age at point of sale, whether
            in-store or online.
          </li>
          <li>
            <strong>PMTA requirement:</strong> All e-cigarette products sold after August 8, 2016 must
            have an FDA marketing authorization (PMTA) to remain on the market legally.
          </li>
          <li>
            <strong>No characterizing flavors in cartridge-based products:</strong> The FDA has
            enforcement priorities around flavored cartridges, though a comprehensive ban has not
            been finalized federally.
          </li>
        </ul>

        <h2>State-by-State Overview of Key Vaping Laws</h2>
        <p>
          While all states must comply with federal minimums, many have added their own restrictions.
          Here is a snapshot of important state-level rules:
        </p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>State</th>
                <th>Flavor Ban</th>
                <th>Min Age</th>
                <th>Public Vaping Ban</th>
              </tr>
            </thead>
            <tbody>
              {STATE_LAWS.map((row) => (
                <tr key={row.state}>
                  <td>{row.state}</td>
                  <td>{row.flavorBan}</td>
                  <td>{row.minAge}</td>
                  <td>{row.publicBan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>States with Complete Flavor Bans</h2>
        <p>
          Several states have gone further than the federal government by banning all flavored
          e-cigarette products, including menthol and tobacco flavors:
        </p>
        <ul>
          <li>
            <strong>Massachusetts:</strong> The first state to ban all flavored tobacco and vaping
            products in 2020. Sales of any flavored vape product, including menthol, are prohibited.
          </li>
          <li>
            <strong>California:</strong> Proposition 31, approved by voters in 2022, upheld the state's
            ban on flavored tobacco products statewide, including all vape flavors.
          </li>
          <li>
            <strong>New Jersey:</strong> Enacted a comprehensive flavor ban covering all e-cigarette
            products, including menthol.
          </li>
          <li>
            <strong>New York:</strong> Statewide ban on flavored e-cigarettes has been in effect since
            2020.
          </li>
        </ul>

        <h2>States with Partial Restrictions</h2>
        <p>
          Many states restrict flavored vapes only in certain categories (e.g., cartridge-based pods)
          or limit sales to adult-only stores. States like Rhode Island, Utah, and Hawaii have enacted
          partial measures. Others have introduced legislation but not yet passed comprehensive bans.
        </p>

        <h2>Public Vaping Laws: Where Can You Vape?</h2>
        <p>
          Most states treat vaping the same as smoking for indoor public spaces. This typically means
          e-cigarettes are prohibited in:
        </p>
        <ul>
          <li>Restaurants and bars</li>
          <li>Workplaces and offices</li>
          <li>Government buildings</li>
          <li>Schools and childcare facilities</li>
          <li>Public transportation</li>
        </ul>
        <p>
          Outdoor restrictions are more varied. Some municipalities ban vaping in parks, beaches, and
          pedestrian plazas, while others have no outdoor restrictions at all. Always verify local
          ordinances before vaping in public.
        </p>

        <h2>Online Vape Sales Regulations</h2>
        <p>
          The PACT Act (Preventing All Cigarette Trafficking Act) was updated in 2021 to include
          e-cigarettes, creating major compliance burdens for online retailers. Under the amended
          PACT Act, online sellers must:
        </p>
        <ul>
          <li>Register with the ATF and state tobacco tax administrators</li>
          <li>Collect state and local tobacco taxes</li>
          <li>Verify buyer age at time of purchase and upon delivery</li>
          <li>Use compliant shipping carriers (many major carriers no longer ship vapes)</li>
        </ul>

        <h2>What Retailers Need to Know</h2>
        <p>
          Vape retailers — both brick-and-mortar and online — face a complex, ever-changing compliance
          landscape. Key obligations include maintaining PMTA-authorized inventory, rigorous age
          verification, proper state licensing, and staying current with flavor ban enforcement in
          their jurisdiction.
        </p>

        <h2>Frequently Asked Questions About Vape Laws by State</h2>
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
            Last updated: June 2025. Laws change frequently — always verify with official state and
            local government sources before making legal or business decisions.
          </em>
        </p>
      </article>
    </SEOPageLayout>
  );
}
