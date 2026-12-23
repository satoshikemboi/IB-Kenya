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
function FxProHero() {
  return (
    <div className="border-b border-white/6 bg-[#0d1117]">
      <div className="max-w-4xl mx-auto px-[5vw] py-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.7rem] text-zinc-600 mb-6">
          <Link to="/" className="hover:text-zinc-400 transition-colors no-underline">Home</Link>
          <span>›</span>
          <Link to="/brokers" className="hover:text-zinc-400 transition-colors no-underline">Brokers</Link>
          <span>›</span>
          <span className="text-zinc-400">FxPro</span>
        </nav>

        <div className="flex items-start gap-6 flex-wrap">
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center bg-white/4 border border-white/8 shrink-0 overflow-hidden">
            <img src="/fxpro.png" alt="FxPro logo - forex broker review Kenya" className="w-full h-full object-contain" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-playfair text-[clamp(1.6rem,3vw,2.4rem)] font-semibold text-zinc-50 mb-2">
              FxPro Kenya Review 2026: Is It Regulated &amp; Legit?
            </h1>
            <Author />
            <p className="text-[0.7rem] text-zinc-500 mb-3">
              Updated <time dateTime={UPDATED_ISO}>{UPDATED_LABEL}</time> · Affiliate disclosure: we may earn a commission if you open an account through our links.
            </p>
            <p className="text-[0.78rem] text-zinc-500 mb-5">
              Group regulators: <span className="text-zinc-300">FCA (UK), CySEC (Cyprus), SCB (Bahamas)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-blue-600 to-blue-700 text-gray-100 font-semibold rounded-lg no-underline hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(22,163,74,0.4)] transition-all duration-200">
                Visit FxPro <span className="font-bold">→</span>
              </a>
              <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored"
                className="inline-flex items-center px-4 py-2 border border-white/10 text-zinc-300 text-sm rounded-lg no-underline hover:bg-white/5 transition-colors">
                Try demo
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400">
          FxPro is a multi-platform broker offering MT4, MT5, cTrader and its own FxPro Edge. It suits experienced Kenyan traders who value platform choice over low entry costs.
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
          FxPro is not licensed by Kenya's Capital Markets Authority (CMA). Kenyan clients are typically served by an offshore entity, so check which one holds your account before depositing.
        </p>
      </div>

      <div className="flex justify-center my-4 px-2">
        <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored"
          className="group block overflow-hidden rounded-lg border border-white/10 bg-[#0d1117] shadow-2xl transition-all hover:border-yellow-500/30">
          <img src={BANNER_IMAGE} width="300" height="250" loading="lazy" alt="FxPro promotional banner"
            className="mx-auto transition-transform duration-500 group-hover:scale-[1.02]" />
          <div className="py-2 px-4 border-t border-white/5 flex justify-between items-center gap-8 bg-black/20">
            <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold">Partner Offer</span>
            <span className="text-[10px] text-zinc-500">FxPro</span>
          </div>
        </a>
      </div>
    </div>
  );
}

function ScoreBar({ label, score }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-bold">{score}/10</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-green-400" style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

// Native <details>: the answer is always in the HTML Google reads.
function FaqItem({ q, a, cta }) {
  return (
    <details className="group border border-white/10 rounded-xl mb-2 overflow-hidden bg-[#0D1B2E]">
      <summary className="flex justify-between items-center p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <h3 className="text-white font-medium text-sm pr-4">{q}</h3>
        <span className="text-[#C9A84C] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <div className="px-4 pb-4 text-gray-400 text-sm border-t border-white/5 pt-3 leading-relaxed">
        {a}
        {cta && (
          <p className="mt-3">
            <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored" className="text-[#C9A84C] hover:underline">{cta}</a>
          </p>
        )}
      </div>
    </details>
  );
}

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className="text-white font-bold text-xl mb-4 flex items-center gap-2 scroll-mt-24">
      <span className="w-1 h-5 bg-[#C9A84C] rounded-full" aria-hidden="true"></span> {children}
    </h2>
  );
}

function AccountCard({ name, text, min, rows }) {
  return (
    <article className="flex flex-col rounded-lg border border-white/10 bg-[#0D1B2E] p-4 md:w-80 md:shrink-0 md:snap-start">
      <h3 className="text-lg font-semibold text-white mb-2">{name} Account</h3>
      <p className="text-sm leading-relaxed mb-2">{text}</p>
      <p className="text-sm leading-relaxed">
        Minimum Deposit - {min} (Minimum deposit refers to the minimum amount of funds you need to transfer into your account to activate it and start trading)
      </p>
      <table className="w-full text-left text-sm mt-2">
        <tbody className="divide-y divide-white/5">
          {rows.map(([label, value]) => (
            <tr key={label}>
              <td className="py-3 pr-3 font-medium text-white">{label}</td>
              <td className="py-3 text-xs text-right">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto pt-4">
        <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored"
          className="block w-full bg-red-600 text-gray-100 text-md font-bold py-2.5 px-2 rounded-full text-center hover:bg-[#b5953b] transition-all">
          Open {name} Account
        </a>
      </div>
    </article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function FxProReview() {
  const TITLE = "FxPro Kenya Review 2026: Is It Legit & Regulated?";
  const DESC = "Is FxPro legit in Kenya? Not CMA-licensed but regulated offshore. M-Pesa deposits, $100 minimum, spreads from 0.35 pips. Updated Dec 2026.";

  return (
    <div className="min-h-screen bg-[#07101E] text-gray-300 selection:bg-[#C9A84C]/30 pb-24">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={`${SITE}/fxpro.png`} />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
      </Helmet>

      <FxProHero />

      <main className="max-w-4xl mx-auto px-4 pt-8 pb-12 space-y-8">
        <nav aria-label="On this page" className="px-6">
          <p className="text-md text-gray-200 mb-2">On this page</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {TOC.map(t => (
              <li key={t.id}><a href={`#${t.id}`} className="text-green-500 hover:underline">{t.label}</a></li>
            ))}
          </ul>
        </nav>

        <section className="p-6 mx-2 rounded-xl bg-[#C9A84C]/5 border border-[#C9A84C]/20">
          <SectionTitle id="legit">Is FxPro Legit and Regulated in Kenya?</SectionTitle>
          <p className="text-sm leading-relaxed mb-3">
            <strong className="text-white">Yes, FxPro is legit, but it is not regulated by Kenya's CMA.</strong>{" "}
            It has operated since {FOUNDED} ({YEARS_OPERATING} years) and its group holds FCA, CySEC and FSCA licences. Kenyan clients are typically onboarded under{" "}
            <strong className="text-white">FxPro Global Markets Ltd</strong>, supervised by the Securities Commission of The Bahamas (SCB). The FCA and CySEC licences cover UK and EEA clients, not Kenyan accounts.
          </p>
          <p className="text-sm text-white font-medium mb-2">Before you deposit:</p>
          <ul className="text-sm space-y-1 list-disc pl-5 text-gray-400">
            <li>Read the entity named in your account agreement.</li>
            <li>Only sign up through the official fxpro.com domain. Clone sites that copy the FxPro brand exist.</li>
            <li>
              Check the group's licences on the{" "}
              <a href="https://register.fca.org.uk" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline">FCA register</a>{" "}
              and compare with the{" "}
              <a href="https://www.cma.or.ke" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline">CMA Kenya licensed list</a>.
            </li>
          </ul>
        </section>

        <section className="p-4">
          <SectionTitle>Our FxPro Verdict</SectionTitle>
          <div className="flex items-baseline gap-2 mb-5">
            <span className="text-4xl font-semibold text-white">{OVERALL_5}</span>
            <span className="text-gray-500 text-sm">/ 5 overall</span>
          </div>
          {Object.entries(SCORES).map(([label, score]) => <ScoreBar key={label} label={label} score={score} />)}
          <p className="text-sm leading-relaxed my-4">
            <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored" className="text-green-500 hover:underline">FxPro</a>{" "}
            built its {YEARS_OPERATING}-year reputation on transparency, NDD execution and group-level FCA compliance. The key differentiator is platform breadth: four platforms, including the cTrader ECN environment. The $100 minimum makes it less accessible for beginners, but M-Pesa support and an established track record make it a practical option for experienced Kenyan traders.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/5">
            <div>
              <h3 className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-3">The Good</h3>
              {PROS.map(p => <div key={p} className="flex items-center gap-2 text-xs mb-2"><span className="text-emerald-500">✓</span> {p}</div>)}
            </div>
            <div>
              <h3 className="text-red-400 text-[10px] font-bold uppercase tracking-widest mb-3">Disadvantages</h3>
              {CONS.map(c => <div key={c} className="flex items-center gap-2 text-xs mb-2"><span className="text-red-500">✕</span> {c}</div>)}
            </div>
          </div>
        </section>

        <section className="p-6 overflow-hidden">
          <SectionTitle id="accounts">FxPro Account Types, Spreads & Minimum Deposit</SectionTitle>
          <p className="text-sm leading-relaxed mb-4">
            FxPro Kenya offers 4 account types: FxPro Nano (best for beginners), FxPro Standard, FxPro Raw+ (best for pro traders) and FxPro Elite (best for VIP traders). The minimum deposit varies across the account types: FxPro Nano offers a minimum deposit of 3,000 cents, FxPro Standard Kes 750, FxPro Raw+ $100 and FxPro Elite $1,000. The spreads and commissions also vary across the account types.
          </p>
          <div className="flex flex-col gap-4 md:flex-row md:overflow-x-auto md:snap-x md:pb-3">
            {ACCOUNTS.map(a => <AccountCard key={a.name} {...a} />)}
          </div>
        </section>

        <section className="p-6">
          <SectionTitle id="edge">FxPro Edge Platform in Kenya</SectionTitle>
          {/* VERIFY indicator/timeframe counts and EA support on fxpro.com before publishing */}
          <p className="text-sm leading-relaxed mb-3">
            FxPro Edge is FxPro's proprietary multi-asset platform. It runs in the browser and on mobile, so there is nothing to install, and it has built-in charting with a large indicator library. Spreads start from 0.45 pips with no commission.
          </p>
          <p className="text-sm leading-relaxed">
            The trade-off: Edge does not support Expert Advisors or custom indicators. If you run automated strategies, use MT4, MT5 or cTrader. If you want a clean interface for manual CFD trading, Edge is worth testing on a demo account first.
          </p>
        </section>

        <section className="p-6">
          <SectionTitle id="leverage">FxPro Leverage & CFD Markets for Kenyan Traders</SectionTitle>
          <p className="text-sm leading-relaxed mb-3">
            Leverage depends on the entity holding your account. FCA and CySEC retail accounts are capped at 1:30. Kenyan clients on the SCB entity can usually access higher leverage, which varies by account type and instrument. Confirm current limits in your client portal. Higher leverage magnifies losses as well as gains.
          </p>
          <p className="text-sm text-white font-medium mb-2">CFD markets available:</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm list-disc pl-5 text-gray-400">
            {CFD_MARKETS.map(m => <li key={m}>{m}</li>)}
          </ul>
        </section>

        <section className="p-6">
          <SectionTitle id="deposits">FxPro M-Pesa Deposits & Withdrawals in Kenya</SectionTitle>
          <div className="mb-3 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
            <p className="text-emerald-400 text-xs">FxPro accepts M-Pesa for deposits and withdrawals. Card, bank transfer, Skrill/Neteller and Bitcoin are also available.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-100">
              <caption className="sr-only">FxPro deposit methods with processing time, fee and minimum</caption>
              <thead>
                <tr className="text-gray-500 text-[10px] uppercase tracking-widest border-b border-white/5">
                  <th scope="col" className="pb-3">Method</th><th scope="col" className="pb-3">Processing</th><th scope="col" className="pb-3">Fee</th><th scope="col" className="pb-3">Minimum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {PAYMENT_METHODS.map(pm => (
                  <tr key={pm.name}>
                    <td className="py-3 font-medium text-white">{pm.name}</td>
                    <td className="py-3 text-xs">{pm.time}</td>
                    <td className="py-3 text-xs">{pm.fee}</td>
                    <td className="py-3 text-xs">{pm.min}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="p-6">
          <SectionTitle id="regulation">FxPro Safety & Regulation: Which Licence Covers Kenya?</SectionTitle>
          <div className="space-y-3">
            {REGULATORS.map(reg => (
              <div key={reg.authority} className={`flex justify-between items-center p-3 border ${reg.highlight ? "bg-[#C9A84C]/5 border-[#C9A84C]/30" : "bg-white/5 border-white/5"}`}>
                <div>
                  <p className="text-white font-bold text-sm">{reg.authority} <span className="text-gray-500 font-normal text-xs">· {reg.country}</span></p>
                  <p className="text-[11px] text-gray-500">Covers: {reg.serves}</p>
                </div>
                <span className={`${reg.tierColor} text-[9px] px-2 py-0.5 rounded-full font-bold uppercase`}>{reg.tier}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle id="faq">FxPro Kenya FAQ</SectionTitle>
          {FAQS.map(f => <FaqItem key={f.q} q={f.q} a={f.a} cta={f.cta} />)}
        </section>

        <section className="p-6">
          <h2 className="text-white font-bold text-lg mb-3">More broker reviews</h2>
          <ul className="space-y-2 text-sm">
            {RELATED.map(r => (
              <li key={r.to}><Link to={r.to} className="text-[#C9A84C] hover:underline">{r.label}</Link></li>
            ))}
          </ul>
        </section>

        <p className="px-6 text-[11px] text-gray-600 leading-relaxed">
          Risk warning: CFDs are complex leveraged products and most retail accounts lose money. Only trade with money you can afford to lose. FxBrokers.co.ke may earn a commission when you open an account through our links, at no cost to you. This is not financial advice.
        </p>
      </main>

      {/* Sticky bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#07101E]/95 backdrop-blur px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored"
          className="mx-auto block w-full max-w-md bg-linear-to-r from-red-500 to-red-600 text-gray-100 font-semibold py-2.5 rounded-lg text-center text-lg hover:bg-red-400 transition-all">
          Open FxPro Account →
        </a>
      </div>
    </div>
  );
}