import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Author from "../components/Author";

// ─── Config ───────────────────────────────────────────────────────────────────
const SITE = "https://fxbrokers.co.ke";
const PAGE_URL = `${SITE}/brokers/fxpro`;
const AFFILIATE_LINK = "https://direct-fxpro.com/en/partner/2xPncqjwh";
const BANNER_IMAGE = "https://fxpro-cdn.cloud/repo/marketing-portal-direct/banners/gold-1-broker-bright-en-gm-300x250.png";

// UPDATE THESE whenever you refresh the page. Freshness shows in the snippet and the schema.
const PUBLISHED_ISO = "2026-06-08"; // TODO: set to the real first-publish date
const UPDATED_ISO = "2026-12-09";
const UPDATED_LABEL = "December 9, 2026";

const FOUNDED = 2006;
const YEARS_OPERATING = new Date().getFullYear() - FOUNDED;

// ─── Data ─────────────────────────────────────────────────────────────────────
const SCORES = {
  "Regulation & Safety": 9.6,
  "Spreads & Fees": 8.7,
  "Platforms & Tools": 9.8,
  "Deposits & Withdrawals": 8.5,
  "Customer Support": 9.0,
};
const AVG_10 = Object.values(SCORES).reduce((a, b) => a + b, 0) / Object.keys(SCORES).length;
const OVERALL_5 = (AVG_10 / 2).toFixed(1); // keeps the visible rating and the schema rating consistent

const PROS = [
  "Group regulated by the FCA and CySEC",
  "Offers up to 4 account types (Nano, Standard, Raw+ and Elite)",
  "Offers unlimited leverage, which is good for experienced traders",
  "Supports M-Pesa deposits and withdrawals",
  "Rebates of $1.5 per lot on Elite account",
  "No dealing desk execution",
  `Trusted ${YEARS_OPERATING}-year track record`,
  "Segregated client funds",
];
const CONS = [
  "Not licensed by Kenya's CMA",
  "$100 minimum deposit on FxPro Raw+ account and $1,000 on FxPro Elite account which is higher for most beginner traders",
  "Commissions on Raw+ and Elite accounts ($3.5 per 1 lot per side)",
];

// "serves" is the key trust signal: it says which licence covers which clients.
const REGULATORS = [
  { authority: "FCA", country: "UK", serves: "UK clients", tier: "Tier 1", tierColor: "text-blue-300 bg-blue-500/15" },
  { authority: "CySEC", country: "Cyprus", serves: "EEA clients", tier: "Tier 1", tierColor: "text-blue-300 bg-blue-500/15" },
  { authority: "FSCA", country: "South Africa", serves: "South African clients", tier: "Tier 2", tierColor: "text-emerald-300 bg-emerald-500/15" },
  { authority: "SCB", country: "Bahamas", serves: "Kenyan & international clients", tier: "Tier 3", tierColor: "text-yellow-300 bg-yellow-500/15", highlight: true },
];

const PAYMENT_METHODS = [
  // VERIFY processing time, fee and minimum for M-Pesa in the FxPro cashier, then adjust.
  { name: "M-Pesa", time: "Instant", fee: "Free", min: "$100" },
  { name: "Visa / Mastercard", time: "Instant", fee: "Free", min: "$100" },
  { name: "Bank Transfer", time: "1–3 days", fee: "Free", min: "$500" },
  { name: "Skrill / Neteller", time: "Instant", fee: "Free", min: "$100" },
  { name: "Crypto (BTC)", time: "~30 min", fee: "Network", min: "$100" },
];

const CFD_MARKETS = ["Forex pairs", "Metals (gold, silver)", "Indices", "Energies (oil, gas)", "Share CFDs", "Crypto CFDs"];

const accountRows = (spread, commission, rebate) => [
  ["Spreads", `Floating, from ${spread}`],
  ["Commission", commission],
  ["Rebate", rebate],
  ["Leverage", "up to 1:Unlimited"],
  ["Margin call/Stop-out level", "10% / 0%"],
  ["Minimum trade size", "0.01 Lot"],
  ["Trade step size", "0.01 Lot"],
];

const ACCOUNTS = [
  {
    name: "FxPro Nano",
    text: "Trade real markets on a cent-denominated balance with micro trade sizes. Start live trading from just 1 cent and move up to a Standard account as you grow.",
    min: "3000 cents",
    rows: accountRows("1.2", "-", "-"),
  },
  {
    name: "FxPro Standard",
    text: "Basic account with ultra fast execution and low floating spreads. Ideal for smaller volumes and starters.",
    min: "Kes 750",
    rows: accountRows("1.2", "-", "0 per lot"),
  },
  {
    name: "FxPro Raw+",
    text: "Unparalleled pricing and ultra fast execution, with the added benefit of razor-sharp spreads starting at ZERO.",
    min: "$100",
    rows: accountRows("0", "$3.5 per lot", "0 per lot"),
  },
  {
    name: "FxPro Elite",
    text: "Upgrade to FxPro's Elite Account for the ultimate trading experience. Enjoy all the features of Raw+ with exclusive rebates and VIP perks.",
    min: "$1,000",
    rows: accountRows("0", "$3.5 per lot per side", "1.5 per lot"),
  },
];

const TOC = [
  { id: "legit", label: "Is FxPro legit in Kenya?" },
  { id: "accounts", label: "Account types & spreads" },
  { id: "edge", label: "FxPro Edge platform" },
  { id: "leverage", label: "Leverage & CFD markets" },
  { id: "deposits", label: "Deposits & withdrawals" },
  { id: "regulation", label: "Regulation details" },
  { id: "faq", label: "FAQ" },
];

// Add links to your other broker reviews/comparisons here.
const RELATED = [
  { to: "/brokers", label: "Compare all brokers available in Kenya" },
  // { to: "/brokers/exness", label: "FxPro vs Exness for Kenyan traders" },
];

// Plain strings only, so the same data feeds both the visible FAQ and the FAQPage schema.
const FAQS = [
  {
    q: "Is FxPro legit in Kenya?",
    a: "Yes. FxPro is a genuine broker that has operated since 2006 and is part of a group licensed by the FCA and CySEC. It is not licensed by the Kenyan Capital Markets Authority (CMA), so Kenyan clients are typically onboarded under FxPro Global Markets Ltd, supervised by the Securities Commission of The Bahamas (SCB). Check the entity named in your account agreement before depositing.",
  },
  {
    q: "Is FxPro regulated in Kenya?",
    a: "FxPro is not regulated by the CMA in Kenya. It is regulated offshore: the group holds FCA (UK), CySEC (Cyprus) and FSCA (South Africa) licences, and Kenyan traders are served through the SCB (Bahamas) entity. The FCA and CySEC licences cover UK and EEA clients, so they do not directly protect Kenyan accounts.",
  },
  {
    q: "Is FxPro safe for Kenyan traders?",
    a: "FxPro is a long-established broker with segregated client funds and no dealing desk execution. Because Kenyan accounts sit under an offshore licence, you do not have CMA investor protection. Only deposit what you can afford to lose and only use the official fxpro.com domain.",
  },
  {
    q: "How do I open an FxPro account from Kenya?",
    a: "Go to the FxPro registration page, complete your personal details and KYC verification, then deposit at least $100 by M-Pesa, card, bank transfer or e-wallet to start trading.",
    cta: "Open an FxPro account",
  },
  {
    q: "What is the minimum deposit at FxPro in Kenya?",
    a: "All FxPro accounts require a minimum deposit of $100. Bank transfers start at $500. That is higher than many competitors, which reflects FxPro's focus on more experienced traders.",
  },
  {
    q: "Does FxPro accept M-Pesa?",
    a: "Yes. FxPro accepts M-Pesa for deposits and withdrawals, so Kenyan traders can fund their accounts in shillings without a card. Visa, Mastercard, bank transfer, Skrill/Neteller and Bitcoin are also available. Check the cashier for current limits, fees and processing times.",
  },
  {
    q: "What is FxPro Edge?",
    a: "FxPro Edge is FxPro's own multi-asset trading platform, available on web and mobile. It has built-in charting and indicators and does not need MetaTrader. It does not support Expert Advisors or custom indicators, so algorithmic traders should use MT4, MT5 or cTrader instead.",
  },
  {
    q: "What leverage does FxPro offer to Kenyan traders?",
    // VERIFY the exact cap for the SCB entity before publishing a number.
    a: "Leverage depends on the entity and the instrument. The FCA and CySEC entities cap retail leverage at 1:30. Kenyan clients on the SCB entity can usually access higher leverage, which varies by account and asset. Check the current limits in your FxPro client portal, and remember that higher leverage magnifies losses as well as gains.",
  },
  {
    q: "Can I trade CFDs with FxPro in Kenya?",
    a: "Yes. FxPro offers CFDs on forex, metals, indices, energies, shares and crypto. CFDs are leveraged products and most retail accounts lose money trading them.",
  },
  {
    q: "Which platforms does FxPro offer?",
    a: "FxPro offers four platforms: MetaTrader 4 (MT4), MetaTrader 5 (MT5), cTrader and its proprietary FxPro Edge. This is the widest platform selection of any broker on our list.",
  },
  {
    q: "What spreads does FxPro offer?",
    a: "Spreads vary by platform. The cTrader ECN account starts from 0.35 pips with a $4.5/lot commission. The MT4/MT5 account has spreads from 1.6 pips with no commission. FxPro Edge offers spreads from 0.45 pips with no commission.",
  },
  {
    q: "Is FxPro a market maker?",
    a: "FxPro operates a No Dealing Desk (NDD) model. Trades are passed to liquidity providers without internal interference, so there is no conflict of interest between the broker and the client.",
  },
];

// ─── Schema ───────────────────────────────────────────────────────────────────
const ORG = { "@type": "Organization", name: "FxBrokers.co.ke", url: SITE };
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Review",
      itemReviewed: { "@type": "FinancialService", name: "FxPro", url: "https://www.fxpro.com" },
      reviewRating: { "@type": "Rating", ratingValue: OVERALL_5, bestRating: "5", worstRating: "1" },
      author: ORG,
      publisher: ORG,
      datePublished: PUBLISHED_ISO,
      dateModified: UPDATED_ISO,
      name: "FxPro Review for Kenyan Traders 2026",
      url: PAGE_URL,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Brokers", item: `${SITE}/brokers` },
        { "@type": "ListItem", position: 3, name: "FxPro Review", item: PAGE_URL },
      ],
    },
  ],
};

// ─── Components ───────────────────────────────────────────────────────────────

const TUTORIALS = "/brokers/fxpro-tutorials";
const external = { target: "_blank", rel: "noopener noreferrer sponsored" };
const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#22c55e]";
const primaryBtn = `inline-flex items-center justify-center rounded-full bg-[#15803d] px-7 py-3.5 font-bold text-white hover:bg-[#166534] transition-colors ${focus}`;
const textLink = `font-semibold text-[#15803d] underline underline-offset-4 ${focus}`;
const wrap = "mx-auto max-w-6xl px-4 lg:px-8";
const card = "rounded-2xl border border-[#d5e5da] bg-white p-5 text-[#10241b]";

function Section({ id, title, tint, children }) {
  return (
    <section id={id} className={`scroll-mt-16 py-14 ${tint ? "bg-[#eef7f0]" : ""}`}>
      <div className={wrap}>
        <h2 className="mb-5 text-3xl font-extrabold text-[#0b3d2e]">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function TutorialLink({ to, children }) {
  return <p className="mt-5"><Link to={`${TUTORIALS}${to}`} className={textLink}>{children}</Link></p>;
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function FxProReview() {
  const TITLE = "FxPro Kenya Review 2026: Is It Legit & Regulated?";
  const DESC = "Is FxPro legit in Kenya? Not CMA-licensed but regulated offshore. M-Pesa deposits, $100 minimum, spreads from 0.35 pips. Updated Dec 2026.";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta name="theme-color" content="#0b3d2e" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={`${SITE}/fxpro.png`} />
        <meta name="twitter:card" content="summary" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Manrope:wght@700;800&display=swap" />
        <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
      </Helmet>

      <style>{`
        .fx { font-family: 'Inter', system-ui, sans-serif; }
        .fx h1, .fx h2, .fx h3 { font-family: 'Manrope', system-ui, sans-serif; letter-spacing: -0.02em; }
      `}</style>

      <main className="fx min-h-screen bg-white pb-24 text-[#10241b] lg:pb-0">
        <header className="bg-[#eef7f0] py-12 lg:py-20">
          <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]`}>
            <div>
              <nav aria-label="Breadcrumb" className="mb-4 flex gap-2 text-sm text-[#3f5a4c]">
                <Link to="/">Home</Link><span>›</span><Link to="/brokers">Brokers</Link><span>›</span><span>FxPro</span>
              </nav>
              <img src="/fxpro.png" alt="FxPro logo - forex broker review Kenya" className="mb-4 h-16 w-16 rounded-xl bg-white object-contain p-1 ring-1 ring-[#d5e5da]" />
              <h1 className="text-4xl font-extrabold leading-[1.08] text-[#0b3d2e] sm:text-5xl">FxPro Kenya Review 2026: Is It Regulated &amp; Legit?</h1>
              <p className="mt-5 text-lg leading-relaxed text-[#3f5a4c]">
                FxPro is a multi-platform broker offering MT4, MT5, cTrader and its own FxPro Edge. It suits experienced Kenyan traders who value platform choice over low entry costs.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={AFFILIATE_LINK} {...external} data-cta="review-hero" className={primaryBtn}>Open FxPro account</a>
                <Link to={TUTORIALS} className={`rounded-full border-2 border-[#0b3d2e] px-7 py-3 text-center font-semibold text-[#0b3d2e] hover:bg-white ${focus}`}>
                  Watch tutorials
                </Link>
              </div>
              <p className="mt-5 text-sm text-[#3f5a4c]">
                Updated <time dateTime={UPDATED_ISO}>{UPDATED_LABEL}</time>. We may earn a commission if you open an account through our links.
              </p>
            </div>

            <aside className="rounded-xl bg-[#0b3d2e] p-5 text-white sm:p-7">
              <h2 className="text-2xl font-extrabold">Check the licence first</h2>
              <p className="mt-3 leading-relaxed text-[#cfe8d8]">
                FxPro is not licensed by Kenya’s Capital Markets Authority (CMA). Kenyan clients are typically served by FxPro Global Markets Ltd in The Bahamas (SCB).
              </p>
              <p className={`${card} mt-4`}><strong className="text-3xl">{OVERALL_5}</strong> / 5 our overall rating</p>
              <div className="mt-4"><Author /></div>
            </aside>
          </div>
        </header>

        <nav aria-label="On this page" className="sticky top-0 z-30 border-b border-[#d5e5da] bg-white">
          <ul className={`${wrap} flex gap-2 overflow-x-auto py-3`}>
            {TOC.map(t => (
              <li key={t.id} className="shrink-0">
                <a href={`#${t.id}`} className={`block rounded-full bg-[#eef7f0] px-4 py-2 text-sm font-semibold text-[#0b3d2e] hover:bg-[#dcfce7] ${focus}`}>{t.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <Section id="legit" title="Is FxPro legit and regulated in Kenya?">
          <p className="max-w-3xl leading-relaxed text-[#3f5a4c]">
            <strong className="text-[#10241b]">Yes, FxPro is legit, but it is not regulated by Kenya’s CMA.</strong> It has operated since {FOUNDED} ({YEARS_OPERATING} years) and its group holds FCA, CySEC and FSCA licences. Kenyan clients are typically onboarded under FxPro Global Markets Ltd, supervised by the Securities Commission of The Bahamas (SCB). The FCA and CySEC licences cover UK and EEA clients, not Kenyan accounts.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[#3f5a4c]">
            <li>Read the entity named in your account agreement.</li>
            <li>Only sign up through the official fxpro.com domain. Clone sites that copy the FxPro brand exist.</li>
            <li>
              Check the group’s licences on the <a href="https://register.fca.org.uk" target="_blank" rel="noopener noreferrer" className={textLink}>FCA register</a> and compare with the <a href="https://licensees.cma.or.ke/" target="_blank" rel="noopener noreferrer" className={textLink}>CMA licensee register</a>.
            </li>
          </ul>
          <TutorialLink to="#verify-web">How to verify your FxPro profile</TutorialLink>
        </Section>

        <Section title="Our FxPro verdict" tint>
          <p className="mb-6 max-w-3xl leading-relaxed text-[#3f5a4c]">
            <a href={AFFILIATE_LINK} {...external} className={textLink}>FxPro</a> built its {YEARS_OPERATING}-year reputation on transparency, NDD execution and group-level FCA compliance. The key differentiator is platform breadth: four platforms, including the cTrader ECN environment. The $100 minimum makes it less accessible for beginners, but M-Pesa support and an established track record make it a practical option for experienced Kenyan traders.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className={card}>
              {Object.entries(SCORES).map(([label, score]) => (
                <div key={label} className="mb-4">
                  <p className="mb-1 flex justify-between text-sm"><span>{label}</span><strong>{score}/10</strong></p>
                  <div className="h-2 rounded-full bg-[#d5e5da]"><div className="h-2 rounded-full bg-[#15803d]" style={{ width: `${score * 10}%` }} /></div>
                </div>
              ))}
            </div>
            {[["The good", PROS, "✓"], ["Disadvantages", CONS, "✕"]].map(([heading, items, mark]) => (
              <div key={heading} className={card}>
                <h3 className="mb-3 text-lg font-extrabold">{heading}</h3>
                <ul className="space-y-2 text-sm">
                  {items.map(item => <li key={item} className="flex gap-2"><span className="font-bold text-[#15803d]">{mark}</span>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="accounts" title="FxPro account types, spreads and minimum deposit">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {ACCOUNTS.map(a => (
              <article key={a.name} className={`${card} flex flex-col shadow-xl`}>
                <h3 className="text-lg font-extrabold">{a.name}</h3>
                <p className="mt-2 text-sm text-[#3f5a4c]">{a.text}</p>
                <p className="mt-3 text-sm">Minimum deposit: <strong>{a.min}</strong></p>
                <dl className="my-4 divide-y divide-[#d5e5da] text-sm">
                  {a.rows.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3 py-2"><dt className="text-[#5b7266]">{label}</dt><dd className="text-right font-semibold">{value}</dd></div>
                  ))}
                </dl>
                <a href={AFFILIATE_LINK} {...external} className={`${primaryBtn} mt-auto !px-4 text-sm`}>Open {a.name} account</a>
              </article>
            ))}
          </div>
          <TutorialLink to="#open-account">How to open a trading account</TutorialLink>
        </Section>

        <Section id="edge" title="FxPro Edge platform in Kenya" tint>
          <p className="max-w-3xl leading-relaxed text-[#3f5a4c]">FxPro Edge is FxPro’s proprietary multi-asset platform. It runs in the browser and on mobile, so there is nothing to install, and it has built-in charting with a large indicator library. Spreads start from 0.45 pips with no commission.</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#3f5a4c]">The trade-off: Edge does not support Expert Advisors or custom indicators. If you run automated strategies, use MT4, MT5 or cTrader. If you want a clean interface for manual CFD trading, Edge is worth testing on a demo account first.</p>
          <TutorialLink to="#mt4-mt5">How to trade on MT4 and MT5</TutorialLink>
        </Section>

        <Section id="leverage" title="Leverage and CFD markets">
          <p className="max-w-3xl leading-relaxed text-[#3f5a4c]">Leverage depends on the entity holding your account. FCA and CySEC retail accounts are capped at 1:30. Kenyan clients on the SCB entity can usually access higher leverage, which varies by account type and instrument. Confirm current limits in your client portal. Higher leverage magnifies losses as well as gains.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {CFD_MARKETS.map(m => <li key={m} className="rounded-full border border-[#d5e5da] px-4 py-2 text-sm font-semibold">{m}</li>)}
          </ul>
          <a href={AFFILIATE_LINK} {...external} className="mt-8 block w-fit">
            <img src={BANNER_IMAGE} width="300" height="250" loading="lazy" alt="FxPro promotional banner" className="h-auto max-w-full rounded-lg" />
          </a>
        </Section>

        <Section id="deposits" title="Deposits and withdrawals in Kenya" tint>
          <p className="mb-4 text-[#3f5a4c]">FxPro accepts M-Pesa for deposits and withdrawals. Card, bank transfer, Skrill/Neteller and Bitcoin are also available.</p>
          <div className={`${card} overflow-x-auto`}>
            <table className="w-full min-w-100 text-left text-sm">
              <caption className="sr-only">FxPro deposit methods with processing time, fee and minimum</caption>
              <thead><tr className="text-[#5b7266]">{["Method", "Processing", "Fee", "Minimum"].map(h => <th key={h} scope="col" className="pb-3">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-[#d5e5da]">
                {PAYMENT_METHODS.map(pm => (
                  <tr key={pm.name}><td className="py-3 font-semibold">{pm.name}</td><td>{pm.time}</td><td>{pm.fee}</td><td>{pm.min}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <TutorialLink to="#fund">How to fund your FxPro account</TutorialLink>
        </Section>

        <Section id="regulation" title="Which licence covers Kenya?">
          <ul className="grid gap-3 sm:grid-cols-2">
            {REGULATORS.map(r => (
              <li key={r.authority} className={`${card} ${r.highlight ? "!border-2 !border-[#15803d]" : ""}`}>
                <p className="font-extrabold">{r.authority}, {r.country}</p>
                <p className="text-sm text-[#3f5a4c]">Covers {r.serves}. {r.tier}.</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="faq" title="FxPro Kenya FAQ" tint>
          {FAQS.map(f => (
            <details key={f.q} className="group max-w-3xl border-b border-[#d5e5da]">
              <summary className={`flex cursor-pointer list-none justify-between gap-4 py-5 font-semibold ${focus}`}>
                <h3>{f.q}</h3><span aria-hidden="true" className="text-xl text-[#15803d] group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed text-[#3f5a4c]">{f.a}</p>
              {f.cta && <p className="pb-5"><a href={AFFILIATE_LINK} {...external} className={textLink}>{f.cta}</a></p>}
            </details>
          ))}
        </Section>

        <section className="bg-[#0b3d2e] px-4 py-14 text-center text-white">
          <h2 className="text-3xl font-extrabold">New to FxPro?</h2>
          <Link to={TUTORIALS} className={`mt-6 inline-block rounded-full bg-white px-8 py-4 font-bold text-[#0b3d2e] hover:bg-[#dcfce7] ${focus}`}>Watch the step-by-step tutorials</Link>
          <ul className="mt-6 text-sm">{RELATED.map(r => <li key={r.to}><Link to={r.to} className="underline">{r.label}</Link></li>)}</ul>
          <p className="mx-auto mt-6 max-w-2xl text-sm text-[#cfe8d8]">Risk warning: CFDs are complex leveraged products and most retail accounts lose money. Only trade with money you can afford to lose. FxBrokers.co.ke may earn a commission when you open an account through our links, at no cost to you. This is not financial advice.</p>
        </section>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d5e5da] bg-white p-3 lg:hidden">
          <a href={AFFILIATE_LINK} {...external} data-cta="sticky" className={`${primaryBtn} w-full`}>Open FxPro account</a>
        </div>
      </main>
    </>
  );
}