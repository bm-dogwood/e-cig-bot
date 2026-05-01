import { Metadata } from "next";
import { SEO_PAGES } from "@/lib/seo";
import { buildFAQSchema, buildArticleSchema, buildBreadcrumbSchema, BASE_URL } from "@/lib/schema";
import SEOPageLayout from "@/components/SEOPageLayout";

const PAGE_KEY = "how-to-quit-vaping";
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
    question: "How long does nicotine withdrawal last when quitting vaping?",
    answer:
      "Nicotine withdrawal symptoms typically peak within 24–72 hours of quitting and improve significantly within 2–4 weeks. Psychological cravings, however, can persist for months. The timeline varies based on how much nicotine you were consuming and for how long.",
  },
  {
    question: "Is quitting vaping harder than quitting cigarettes?",
    answer:
      "Many people report quitting vaping is as hard or harder than quitting cigarettes. Modern pod-based devices like JUUL deliver nicotine very efficiently — sometimes more per puff than a cigarette — and the habitual, discreet nature of vaping can make the behavioral habit particularly difficult to break.",
  },
  {
    question: "Can nicotine replacement therapy (NRT) help quit vaping?",
    answer:
      "Yes. FDA-approved NRT products like nicotine patches, gum, lozenges, and prescription medications (varenicline/Chantix, bupropion) are effective for vaping cessation. Your doctor can help you choose the right approach based on your usage level.",
  },
  {
    question: "What apps can help me quit vaping?",
    answer:
      "Several apps are designed for vaping cessation: Smoke Free, QuitNow!, and the Truth Initiative's 'This is Quitting' text program are among the most evidence-backed options. Many offer tracking, milestone rewards, and community support.",
  },
  {
    question: "Does vaping less before quitting make it easier?",
    answer:
      "Tapering (gradually reducing nicotine intake) works for some people but can also prolong the quitting process. Cold turkey and tapering are both valid strategies — evidence suggests outcomes are similar between approaches. Find what works for you.",
  },
];

export default function HowToQuitVapingPage() {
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
      { name: "How to Quit Vaping", url: seo.canonical },
    ]),
  ];

  return (
    <SEOPageLayout schemas={schemas}>
      <article className="prose-content">
        <h1>How to Quit Vaping in 2025: Proven Tips, Tools & Resources</h1>

        <p className="lead">
          Quitting vaping is challenging, but millions of people do it successfully every year.
          Whether you've been vaping for months or years, this guide covers evidence-based
          strategies, withdrawal timelines, NRT options, and the best free resources available
          in 2025 to help you stop for good.
        </p>

        <h2>Why Quitting Vaping Is Hard</h2>
        <p>
          E-cigarettes were designed to be highly addictive. Modern pod-based vapes use nicotine
          salts that allow extremely high nicotine concentrations to be inhaled smoothly — with
          some devices delivering nicotine more rapidly and efficiently than cigarettes. On top
          of the chemical dependence, vaping creates strong behavioral habits tied to specific
          triggers: stress, meals, driving, social situations, and waking up.
        </p>
        <p>
          Breaking both the physiological addiction and the behavioral habit simultaneously is
          what makes quitting so difficult — and why a multi-pronged approach works best.
        </p>

        <h2>Nicotine Withdrawal Timeline</h2>
        <p>
          Knowing what to expect physically can make quitting significantly easier:
        </p>
        <ul>
          <li>
            <strong>Hours 1–4:</strong> Cravings begin as nicotine levels drop. Mild irritability
            or restlessness may start.
          </li>
          <li>
            <strong>Day 1–3 (Peak Withdrawal):</strong> Cravings are most intense. Common symptoms
            include irritability, anxiety, difficulty concentrating, headaches, increased appetite,
            and disrupted sleep. This is the hardest window — push through it.
          </li>
          <li>
            <strong>Week 1–2:</strong> Physical symptoms begin to ease. Cravings become shorter
            and less frequent, though they can still be intense when triggered.
          </li>
          <li>
            <strong>Month 1:</strong> Most physical withdrawal symptoms have resolved. Psychological
            cravings tied to habits and triggers are now the primary challenge.
          </li>
          <li>
            <strong>Months 2–6:</strong> Cravings continue to decrease in frequency and intensity.
            Occasional strong cravings can still occur, especially in triggering situations.
          </li>
        </ul>

        <h2>Step-by-Step: How to Quit Vaping</h2>

        <h3>Step 1: Set a Quit Date</h3>
        <p>
          Choose a specific date within the next two weeks. Committing to a date creates a
          psychological anchor and gives you time to prepare without indefinitely postponing.
          Tell someone you trust about your quit date for accountability.
        </p>

        <h3>Step 2: Identify Your Triggers</h3>
        <p>
          Track when and why you vape for a few days before your quit date. Common triggers include:
          stress and anxiety, certain locations or people, alcohol, after meals, boredom, and
          morning routines. Knowing your triggers lets you plan alternative behaviors in advance.
        </p>

        <h3>Step 3: Choose Your Quitting Method</h3>
        <p>
          There is no single best method — the right approach depends on your nicotine dependence
          level, lifestyle, and preferences:
        </p>
        <ul>
          <li>
            <strong>Cold turkey:</strong> Stop completely on your quit date. Works best for highly
            motivated individuals with strong support systems.
          </li>
          <li>
            <strong>Taper down:</strong> Gradually reduce nicotine strength or frequency over
            2–4 weeks before quitting. Requires discipline to avoid reverting to higher use.
          </li>
          <li>
            <strong>Nicotine Replacement Therapy (NRT):</strong> Use FDA-approved NRT (patch, gum,
            lozenge, inhaler, nasal spray) to reduce withdrawal while breaking the vaping habit.
          </li>
          <li>
            <strong>Prescription medication:</strong> Varenicline (Chantix) and bupropion
            (Wellbutrin/Zyban) are FDA-approved for smoking cessation and are frequently used
            for vaping cessation. Consult your doctor.
          </li>
        </ul>

        <h3>Step 4: Build Your Support System</h3>
        <p>
          People who quit with support have significantly higher success rates than those who
          quit alone. Options include:
        </p>
        <ul>
          <li>Tell friends and family you're quitting</li>
          <li>Join a quit vaping online community (Reddit's r/QuitVaping has hundreds of thousands of members)</li>
          <li>Use a cessation app with community features</li>
          <li>Call or text a quit line (1-800-QUIT-NOW connects to free state quit line services)</li>
        </ul>

        <h3>Step 5: Handle Cravings in the Moment</h3>
        <p>
          Individual cravings typically last 3–5 minutes. Strategies to get through them:
        </p>
        <ul>
          <li>Deep breathing or box breathing (inhale 4 counts, hold 4, exhale 4, hold 4)</li>
          <li>Drink a large glass of cold water</li>
          <li>Take a short walk or do 10 jumping jacks</li>
          <li>Chew gum or eat a healthy snack</li>
          <li>Text or call someone in your support network</li>
          <li>Play a mobile game or do a brief activity to distract for 5 minutes</li>
        </ul>

        <h2>Best Free Resources to Quit Vaping in 2025</h2>
        <ul>
          <li>
            <strong>This Is Quitting (Truth Initiative):</strong> Text "DITCHVAPE" to 88709 for a
            free text message quit program designed specifically for vapers.
          </li>
          <li>
            <strong>Smokefree.gov:</strong> The federal government's free quit smoking/vaping
            resource, including SmokefreeTXT and the quitSTART app.
          </li>
          <li>
            <strong>1-800-QUIT-NOW:</strong> Free phone coaching from your state's quit line.
          </li>
          <li>
            <strong>NCI's LiveHelp:</strong> Free online chat with cessation specialists at
            cancer.gov.
          </li>
        </ul>

        <h2>What to Expect After You Quit</h2>
        <p>
          The physical benefits of quitting vaping begin almost immediately:
        </p>
        <ul>
          <li><strong>20 minutes:</strong> Heart rate and blood pressure begin to normalize</li>
          <li><strong>12 hours:</strong> Carbon monoxide levels in blood drop to normal</li>
          <li><strong>2 weeks:</strong> Circulation improves; lung function begins to recover</li>
          <li><strong>1–9 months:</strong> Coughing and shortness of breath decrease; cilia in lungs begin to function better</li>
          <li><strong>1 year:</strong> Risk of coronary heart disease drops significantly</li>
        </ul>

        <h2>Frequently Asked Questions About Quitting Vaping</h2>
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
            This content is for informational purposes only and is not medical advice. Consult
            a healthcare professional for personalized quit support. If you are struggling,
            please reach out to 1-800-QUIT-NOW or text a crisis line.
          </em>
        </p>
      </article>
    </SEOPageLayout>
  );
}
