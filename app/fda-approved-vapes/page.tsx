import { Metadata } from "next";
import { SEO_PAGES } from "@/lib/seo";
import { buildFAQSchema, buildArticleSchema, buildBreadcrumbSchema, BASE_URL } from "@/lib/schema";
import SEOPageLayout from "@/components/SEOPageLayout";

const PAGE_KEY = "fda-approved-vapes";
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
    question: "What does it mean for a vape to be FDA approved?",
    answer:
      "FDA 'approval' for vapes means the product has received a Marketing Granted Order (MGO) through the Premarket Tobacco Product Application (PMTA) process. The FDA has determined the product is 'appropriate for the protection of public health,' not that it is safe.",
  },
  {
    question: "Which vape brands are currently FDA authorized?",
    answer:
      "As of 2025, the only brands with PMTA marketing authorization for e-cigarettes are JUUL (for tobacco flavor only — though their status has changed), Vuse, NJOY, and a handful of smaller brands. No flavored non-tobacco vapes from major brands have received authorization.",
  },
  {
    question: "Can I still buy vapes that don't have FDA approval?",
    answer:
      "Technically, only FDA-authorized products should be on the market. However, enforcement is not comprehensive, and many unauthorized products are still widely sold. The FDA primarily targets the supply chain, not individual consumers.",
  },
  {
    question: "Do disposable vapes like Elf Bar or Lost Mary have FDA approval?",
    answer:
      "No. As of 2025, major disposable vape brands including Elf Bar, Lost Mary, Geek Bar, and most Chinese-manufactured brands do not have FDA marketing authorization and are technically illegal to sell in the US.",
  },
  {
    question: "How do I check if a vape is FDA authorized?",
    answer:
      "You can search the FDA's PMTA Tracker and the Searchable Tobacco Product Database on the FDA website to verify whether a specific product has received marketing authorization.",
  },
];

const AUTHORIZED_PRODUCTS = [
  { brand: "Vuse Solo", type: "Pod/Cartridge", flavor: "Tobacco", status: "Authorized" },
  { brand: "Vuse Alto", type: "Pod/Cartridge", flavor: "Tobacco", status: "Authorized" },
  { brand: "NJOY ACE", type: "Pod/Cartridge", flavor: "Tobacco/Menthol", status: "Authorized" },
  { brand: "NJOY Daily", type: "Disposable", flavor: "Tobacco", status: "Authorized" },
  { brand: "R.J. Reynolds Vuse", type: "Pod", flavor: "Menthol", status: "Authorized (select)" },
];

export default function FDAApprovedVapesPage() {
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
      { name: "FDA Approved Vapes", url: seo.canonical },
    ]),
  ];

  return (
    <SEOPageLayout schemas={schemas}>
      <article className="prose-content">
        <h1>FDA Approved Vapes & E-Cigarettes 2025: The Complete PMTA Authorization Guide</h1>

        <p className="lead">
          Most vapes on the US market are not FDA approved. Only a small number of e-cigarette
          products have successfully completed the Premarket Tobacco Product Application (PMTA)
          process and received a Marketing Granted Order (MGO) from the FDA. Here's everything
          you need to know about FDA authorized vapes in 2025.
        </p>

        <h2>What Is the PMTA Process?</h2>
        <p>
          The PMTA is the FDA's regulatory pathway for new tobacco and e-cigarette products. Under
          the Tobacco Control Act, any e-cigarette product introduced to the market after February 15,
          2007 must receive FDA authorization before it can be legally sold in the US.
        </p>
        <p>
          The PMTA requires manufacturers to submit extensive scientific evidence showing that
          marketing the product is "appropriate for the protection of public health" — a standard
          that considers both the product's risks to users and its potential to help smokers switch
          from cigarettes. It is not a safety approval; it is a public health trade-off analysis.
        </p>

        <h2>How Many Vapes Are Actually FDA Authorized?</h2>
        <p>
          Despite millions of products flooding the US market, only a very small fraction have
          received marketing authorization. As of mid-2025:
        </p>
        <ul>
          <li>Millions of PMTAs have been submitted to the FDA</li>
          <li>The vast majority have been denied or are pending review</li>
          <li>Fewer than 30 e-cigarette product lines have received full authorization</li>
          <li>All authorized products are tobacco- or menthol-flavored; no fruit or candy flavors have been authorized</li>
        </ul>

        <h2>List of FDA Authorized E-Cigarette Products (2025)</h2>
        <p>
          The following products have received Marketing Granted Orders from the FDA and can be
          legally sold in the United States:
        </p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Brand / Product</th>
                <th>Type</th>
                <th>Authorized Flavor(s)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {AUTHORIZED_PRODUCTS.map((p) => (
                <tr key={p.brand}>
                  <td>{p.brand}</td>
                  <td>{p.type}</td>
                  <td>{p.flavor}</td>
                  <td>
                    <span className="badge badge-green">{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          <strong>Note:</strong> Authorization is product-specific. A brand may have authorization
          for one nicotine strength or flavor but not others. Always verify the specific SKU on
          the FDA's official Tobacco Product Database.
        </p>

        <h2>What About JUUL?</h2>
        <p>
          JUUL's regulatory status has been one of the most closely watched in the industry.
          In June 2022, the FDA issued a Marketing Denial Order (MDO) for JUUL products, effectively
          banning them from the market. JUUL successfully appealed and obtained a stay, allowing
          sales to continue while litigation proceeded.
        </p>
        <p>
          In early 2024, the FDA and JUUL reached a partial resolution, with certain tobacco-flavored
          JUUL products receiving modified authorization. The full legal landscape for JUUL remains
          complex — see our{" "}
          <a href="/juul-ban-update">JUUL Ban Update page</a> for the latest.
        </p>

        <h2>Why Are Most Popular Vapes Not FDA Authorized?</h2>
        <p>
          The vast majority of vapes sold in convenience stores, vape shops, and online fall into
          one of these categories:
        </p>
        <ul>
          <li>
            <strong>PMTA submitted, decision pending:</strong> The FDA has a massive backlog of
            applications. Many products submitted PMTAs before the deadline and remain in legal
            limbo while review is ongoing.
          </li>
          <li>
            <strong>Marketing Denial Order received:</strong> The FDA denied the application,
            meaning the product should be removed from shelves — but enforcement is inconsistent.
          </li>
          <li>
            <strong>No PMTA submitted:</strong> Especially common with Chinese-manufactured
            disposables like Elf Bar, Geek Bar, and Lost Mary. These products have never sought
            FDA authorization.
          </li>
        </ul>

        <h2>What Happens to Unauthorized Vapes?</h2>
        <p>
          The FDA works with the FTC and Customs and Border Protection to intercept unauthorized
          products at the border and issues warning letters and civil monetary penalties to retailers.
          However, the sheer volume of products makes comprehensive enforcement extremely difficult.
          Individual consumers who purchase unauthorized vapes for personal use are not targeted.
        </p>

        <h2>How to Check If Your Vape Is FDA Authorized</h2>
        <p>To verify a product's authorization status:</p>
        <ol>
          <li>
            Visit the FDA's{" "}
            <strong>Tobacco Product Database</strong> (searchable at fda.gov)
          </li>
          <li>Search by brand name, product name, or manufacturer</li>
          <li>Look for products with a "Marketing Granted Order" status</li>
          <li>Verify the specific flavor and nicotine strength — authorization is SKU-level</li>
        </ol>

        <h2>Frequently Asked Questions About FDA Approved Vapes</h2>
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
            Last updated: June 2025. FDA authorization status changes frequently. Always verify
            current status at fda.gov before making purchasing or business decisions.
          </em>
        </p>
      </article>
    </SEOPageLayout>
  );
}
