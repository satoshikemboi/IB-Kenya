import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import FBSHero, {
  AFFILIATE_LINK,
  KENYA_REGULATOR,
  KENYA_REGULATOR_FULL,
  ScoreRing,
  ShieldIcon,
  PhoneIcon,
  TrendingIcon,
} from "./FBSHero";

// ─── Data ─────────────────────────────────────────────────────────────────────
// TODO: "Regulation & Safety" is scored 8.2 while the page itself calls FSC Belize a
// Tier 3 regulator with no CMA licence. Consider revisiting this score.
const SCORES = {
  "Regulation & Safety": 8.2,
  "Spreads & Fees": 8.5,
  "Platforms & Tools": 8.8,
  "Deposits & Withdrawals": 9.1,
  "Customer Support": 8.9,
};

const ACCOUNT_TYPES = [
  { name: "Cent", minDeposit: "$1", spread: "1.0 pips", commission: "None", leverage: "1:1000", best: "Absolute beginners", highlight: true },
  { name: "Standard", minDeposit: "$100", spread: "0.5 pips", commission: "None", leverage: "1:3000", best: "Most traders" },
  { name: "Zero Spread", minDeposit: "$500", spread: "0.0 pips", commission: "$20/lot", leverage: "1:3000", best: "Active traders" },
  { name: "ECN", minDeposit: "$1000", spread: "0.0 pips", commission: "$6/lot", leverage: "1:500", best: "Professionals" },
  { name: "Crypto", minDeposit: "$1", spread: "Varies", commission: "None", leverage: "1:5", best: "Crypto traders" },
];

const PROS = [
  "$1 minimum deposit (Cent account)",
  "M-Pesa deposits & withdrawals",
  "Up to 1:3000 leverage",
  "MT4 & MT5 platforms",
  "FBS Trader proprietary app",
  "Local 24/7 customer support",
];
const CONS = [
  `Kenyan clients are regulated by ${KENYA_REGULATOR}, not the CMA`,
  "High commission on Zero Spread ($20/lot)",
];

const REGULATORS = [
  { authority: KENYA_REGULATOR, country: "Belize", covers: "Kenyan clients (FBS Markets Inc.)", tier: "Tier 3", tierColor: "text-amber-700 bg-amber-100" },
  { authority: "CySEC", country: "Cyprus", covers: "Group entity serving EU clients", tier: "Tier 1", tierColor: "text-blue-700 bg-blue-100" },
  { authority: "ASIC", country: "Australia", covers: "Group entity serving Australian clients", tier: "Tier 1", tierColor: "text-blue-700 bg-blue-100" },
];

// Optional: add more low-deposit brokers you review and the $1 comparison table
// appears automatically. Shape:
// { name: "Broker", minDeposit: "$1", mpesa: true, regulator: "…", href: "/brokers/slug" }
const OTHER_DOLLAR_BROKERS = [];

// `minWithdrawal` is optional. A "Min withdrawal" column appears once any row has a value.
const PAYMENT_METHODS = [
  { name: "M-Pesa", time: "Instant", fee: "Free", min: "$1", highlight: true },
  { name: "Visa / Mastercard", time: "Instant", fee: "Free", min: "$50" },
  { name: "Skrill / Neteller", time: "Instant", fee: "Free", min: "$1" },
  { name: "Crypto (USDT)", time: "~20 min", fee: "Network", min: "$1" },
];

const QUICK_NAV = [
  { href: "#review", label: "Review" },
  { href: "#accounts", label: "Accounts" },
  { href: "#regulation", label: "Is FBS regulated?" },
  { href: "#dollar-brokers", label: "$1 brokers" },
  { href: "#deposits", label: "Deposits" },
  { href: "#ratings", label: "Ratings" },
  { href: "#faq", label: "FAQ" },
];

const DATE_PUBLISHED = "2026-01-01";
const DATE_MODIFIED = "2026-12-07";
const UPDATED_LABEL = "7 December 2026";

// ─── Small helpers ────────────────────────────────────────────────────────────
function FBSLink({ children = "FBS", className = "text-amber-600 hover:underline" }) {
  return (
    <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored" className={className}>
      {children}
    </a>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
// Each item holds the visible answer (`a`, JSX with links) and the plain-text version
// used in the FAQPage schema (`text`). Keep the two in sync when editing.
// Questions are plain strings so no link sits inside the <button>.
const FAQS = [
  {
    q: "Is FBS regulated in Kenya?",
    a: (
      <>
        No. <FBSLink /> is not regulated by the Kenyan Capital Markets Authority (CMA). Kenyan clients are served by FBS Markets Inc., regulated by the {KENYA_REGULATOR_FULL}. The wider group holds CySEC (Cyprus) and ASIC (Australia) licences, but those cover other entities and do not directly cover Kenyan clients.
      </>
    ),
    text: `No. FBS is not regulated by the Kenyan Capital Markets Authority (CMA). Kenyan clients are served by FBS Markets Inc., regulated by the ${KENYA_REGULATOR_FULL}. The wider group holds CySEC (Cyprus) and ASIC (Australia) licences, but those cover other entities and do not directly cover Kenyan clients.`,
  },
  {
    q: "Is FBS legit and safe for Kenyan traders?",
    a: (
      <>
        <FBSLink /> has operated since 2009 and has a strong reputation across Africa. Its Belize entity is licensed by {KENYA_REGULATOR}, which we class as a Tier 3 regulator. Without CMA oversight you have less local regulatory protection than with a CMA-licensed broker, so only deposit money you can afford to lose.
      </>
    ),
    text: `FBS has operated since 2009 and has a strong reputation across Africa. Its Belize entity is licensed by ${KENYA_REGULATOR}, which we class as a Tier 3 regulator. Without CMA oversight you have less local regulatory protection than with a CMA-licensed broker, so only deposit money you can afford to lose.`,
  },
  {
    q: "Which forex brokers have a $1 minimum deposit in Kenya?",
    a: (
      <>
        The <FBSLink>FBS</FBSLink> Cent account opens with a $1 minimum deposit and accepts M-Pesa. See our{" "}
        <Link to="/brokers" className="text-amber-600 hover:underline">broker reviews</Link> to compare other low-deposit brokers available to Kenyan traders.
      </>
    ),
    text: "The FBS Cent account opens with a $1 minimum deposit and accepts M-Pesa. See our broker reviews to compare other low-deposit brokers available to Kenyan traders.",
  },
  {
    q: "What is the minimum deposit for FBS?",
    a: (
      <>
        The <FBSLink /> Cent account requires a $1 minimum deposit. The Standard account requires $100, Zero Spread $500 and ECN $1,000. The Crypto account also starts at $1. Minimums can change, so check the current figure on the FBS deposit page before you fund an account.
      </>
    ),
    text: "The FBS Cent account requires a $1 minimum deposit. The Standard account requires $100, Zero Spread $500 and ECN $1,000. The Crypto account also starts at $1. Minimums can change, so check the current figure on the FBS deposit page before you fund an account.",
  },
  {
    q: "Does FBS have a Cent account?",
    a: (
      <>
        Yes. The <FBSLink /> Cent account works in US cents rather than dollars, so a $1 deposit gives you 100 cents to trade with. This reduces risk for beginners and suits testing strategies with real money before scaling up.
      </>
    ),
    text: "Yes. The FBS Cent account works in US cents rather than dollars, so a $1 deposit gives you 100 cents to trade with. This reduces risk for beginners and suits testing strategies with real money before scaling up.",
  },
  {
    q: "Can I deposit and withdraw with M-Pesa?",
    a: (
      <>
        Yes. <FBSLink /> supports M-Pesa for both deposits and withdrawals in Kenya. The minimum M-Pesa deposit is $1, one of the lowest M-Pesa entry points among the brokers we review.
      </>
    ),
    text: "Yes. FBS supports M-Pesa for both deposits and withdrawals in Kenya. The minimum M-Pesa deposit is $1, one of the lowest M-Pesa entry points among the brokers we review.",
  },
  {
    q: "How do I open an FBS account?",
    a: (
      <>
        Visit the <FBSLink>FBS registration page</FBSLink>, enter your email and choose your account type. Verify your identity with a national ID, then deposit as little as $1 via M-Pesa to start trading on the Cent account.
      </>
    ),
    text: "Visit the FBS registration page, enter your email and choose your account type. Verify your identity with a national ID, then deposit as little as $1 via M-Pesa to start trading on the Cent account.",
  },
  {
    q: "What leverage does FBS offer?",
    a: (
      <>
        <FBSLink /> offers leverage up to 1:3000 on Standard and Zero Spread accounts, 1:1000 on Cent and 1:500 on ECN. That is among the highest available. It amplifies both profits and losses, so use it carefully.
      </>
    ),
    text: "FBS offers leverage up to 1:3000 on Standard and Zero Spread accounts, 1:1000 on Cent and 1:500 on ECN. That is among the highest available. It amplifies both profits and losses, so use it carefully.",
  },
  {
    q: "Are there inactivity fees?",
    a: (
      <>
        <FBSLink /> charges an inactivity fee of $5 per month after 90 consecutive days of no trading activity. To avoid it, log in and place a trade at least once every 90 days.
      </>
    ),
    text: "FBS charges an inactivity fee of $5 per month after 90 consecutive days of no trading activity. To avoid it, log in and place a trade at least once every 90 days.",
  },
];

// ─── Icons ────────────────────────────────────────────────────────────────────
function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.3" opacity="0.35" />
      <path d="M6 10.2l2.4 2.4L14 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.3" opacity="0.35" />
      <path d="M7.3 7.3l5.4 5.4M12.7 7.3l-5.4 5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// ─── Components ───────────────────────────────────────────────────────────────
function ScoreBar({ label, score }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-slate-600 font-medium">{label}</span>
        <span className="text-slate-900 font-bold tabular-nums">{score}/10</span>
      </div>
      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl mb-2 overflow-hidden bg-white shadow-xs">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex justify-between items-center gap-3 p-4 text-left focus-visible:outline focus-visible:outline-amber-600"
      >
        <span className="text-slate-900 font-medium text-sm">{q}</span>
        <span aria-hidden="true" className={`text-amber-600 text-lg leading-none shrink-0 transition-transform duration-200 ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <div className={`px-4 pb-4 text-slate-600 text-sm border-t border-slate-100 pt-3 leading-relaxed ${open ? "" : "hidden"}`}>
        {a}
      </div>
    </div>
  );
}

function KeyFacts() {
  const facts = [
    { label: "CMA-regulated in Kenya?", value: "No" },
    { label: "Regulator for Kenyan clients", value: `${KENYA_REGULATOR} (Belize)` },
    { label: "Minimum deposit", value: "$1 Cent · $100 Standard · $500 Zero Spread · $1,000 ECN" },
    { label: "M-Pesa", value: "Deposits and withdrawals, from $1" },
  ];
  return (
    <section aria-label="FBS Kenya key facts" className="max-w-7xl mx-auto px-4 mb-8">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs p-5">
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
          {facts.map(f => (
            <div key={f.label} className="flex flex-col">
              <dt className="text-xs text-slate-500">{f.label}</dt>
              <dd className="text-sm font-semibold text-slate-900">{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[11px] text-slate-500">Updated {UPDATED_LABEL}</p>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function FBSReview() {
  const overallScore = (
    Object.values(SCORES).reduce((sum, v) => sum + v, 0) / Object.values(SCORES).length
  ).toFixed(1);

  const hasWithdrawalColumn = PAYMENT_METHODS.some(pm => pm.minWithdrawal);

  const pageTitle = "FBS Kenya Review 2026: Is It Regulated? $1 Minimum Deposit";
  const pageDescription =
    "FBS isn't CMA-regulated in Kenya; clients are served by its Belize entity. See minimum deposit by account ($1 Cent), M-Pesa and 1:3000 leverage.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Review",
        "name": "FBS Kenya Review 2026",
        "reviewBody": `FBS is one of the most popular brokers in Kenya thanks to its $1 minimum deposit Cent account, M-Pesa support and up to 1:3000 leverage. FBS is not regulated by the Kenyan CMA: Kenyan clients are served under the ${KENYA_REGULATOR} entity, FBS Markets Inc.`,
        "datePublished": DATE_PUBLISHED,
        "dateModified": DATE_MODIFIED,
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": overallScore,
          "bestRating": "10",
        },
        "author": { "@type": "Person", "name": "Felix" },
        "publisher": { "@type": "Organization", "name": "FxBrokers Kenya", "url": "https://fxbrokers.co.ke" },
        "itemReviewed": {
          "@type": "FinancialService",
          "name": "FBS",
          "url": "https://fbs.com",
          "description": "Global forex broker popular in Kenya for its $1 minimum deposit Cent account and M-Pesa support.",
        },
      },
      {
        "@type": "FAQPage",
        "mainEntity": FAQS.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.text },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://fxbrokers.co.ke/" },
          { "@type": "ListItem", "position": 2, "name": "Brokers", "item": "https://fxbrokers.co.ke/brokers" },
          { "@type": "ListItem", "position": 3, "name": "FBS", "item": "https://fxbrokers.co.ke/brokers/fbs" },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 selection:bg-amber-500/20 pb-24 md:pb-0">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href="https://fxbrokers.co.ke/brokers/fbs" />

        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content="https://fxbrokers.co.ke/brokers/fbs" />
        <meta property="og:type" content="article" />

        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main className="max-w-full mx-auto pb-12">

        <FBSHero
          broker={{
            name: "FBS",
            logo: "/fbs.png",
            score: overallScore,
            kenyanRegulator: KENYA_REGULATOR,
            groupLicences: ["CySEC", "ASIC"],
            affiliateLink: AFFILIATE_LINK,
          }}
        />

        {/* ── QUICK NAV ────────────────────────────────────────────────── */}
        <nav aria-label="Review sections" className="flex gap-2 overflow-x-auto mb-8 pt-3 px-4 pb-1 [scrollbar-width:none]">
          {QUICK_NAV.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-amber-500/50 transition-colors focus-visible:outline focus-visible:outline-amber-600 shadow-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* ── KEY FACTS ────────────────────────────────────────────────── */}
        <KeyFacts />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 max-w-7xl mx-auto">
          <div className="lg:col-span-2 space-y-8">

            {/* ── FULL REVIEW ───────────────────────────────────────────── */}
            <section id="review" className="px-4 scroll-mt-24">
              <h2 className="text-slate-900 font-semibold text-2xl mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-green-600 rounded-full"></span> FBS Kenya Review: Is It Worth It for Kenyan Traders?
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 mb-4">
                <FBSLink className="text-emerald-600 font-medium hover:underline" /> is one of the most popular forex brokers in Africa. Its Cent account, which needs just $1 via M-Pesa, is one of the most accessible ways for a Kenyan to start live forex trading. The trade-off is regulation: Kenyan clients are served under {KENYA_REGULATOR} rather than the CMA, a weaker framework than FCA-regulated competitors. <FBSLink className="text-emerald-600 font-medium hover:underline" /> has operated since 2009 and has a large client base across Kenya and East Africa. <a href="#regulation" className="text-emerald-600 font-medium hover:underline">Read the full regulation breakdown</a> before you deposit.
              </p>

              <p className="text-sm leading-relaxed text-slate-600 mb-6">
                The <strong className="text-slate-900">FBS minimum deposit in Kenya</strong> is $1 (1 dollar) on the Cent account, payable by M-Pesa. The Standard account requires $100, which is the main jump in entry cost. The <strong className="text-slate-900">FBS Cent account</strong> is useful for beginners: it operates in US cents rather than dollars, so $1 gives you 100 cents to trade with, which keeps risk low while you use real money.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div>
                  <h3 className="text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-3">The Good</h3>
                  <div className="space-y-2.5">
                    {PROS.map(p => (
                      <div key={p} className="flex items-start gap-2 text-xs text-slate-700"><CheckIcon /> <span>{p}</span></div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-red-600 text-[10px] font-bold uppercase tracking-widest mb-3">The Bad</h3>
                  <div className="space-y-2.5">
                    {CONS.map(c => (
                      <div key={c} className="flex items-start gap-2 text-xs text-slate-700"><XIcon /> <span>{c}</span></div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── ACCOUNT TYPES ─────────────────────────────────────────── */}
            <section id="accounts" className="px-4 scroll-mt-24">
              <h2 className="text-slate-900 font-semibold text-2xl mb-4">FBS Account Types and Minimum Deposit (Cent, Standard, ECN)</h2>

              <p className="text-sm leading-relaxed text-slate-600 mb-4">
                Kenyan clients trade on FBS's international offering, run under{" "}
                <strong className="text-slate-900">FBS Markets Inc.</strong> and licensed by the{" "}
                <strong className="text-slate-900">{KENYA_REGULATOR_FULL}</strong>. The minimum deposit ranges from $1 on the Cent account to $1,000 on ECN. Cent and Standard accounts price purely off the spread with no separate commission on forex, while stock CFDs carry a separate commission regardless of account type. FBS is not licensed by Kenya's CMA; see <a href="#regulation" className="text-emerald-600 font-medium hover:underline">Is FBS regulated in Kenya?</a>
              </p>

              <div className="overflow-x-auto -mx-6 px-6">
                <table className="w-full text-left text-sm min-w-full">
                  <caption className="sr-only">FBS account types with minimum deposit, spread, commission and leverage</caption>
                  <thead>
                    <tr className="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100">
                      <th scope="col" className="pb-3">Type</th>
                      <th scope="col" className="pb-3">Min Deposit</th>
                      <th scope="col" className="pb-3">Spread</th>
                      <th scope="col" className="pb-3">Commission</th>
                      <th scope="col" className="pb-3">Leverage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ACCOUNT_TYPES.map(acc => (
                      <tr key={acc.name} className={acc.highlight ? "text-amber-700 bg-amber-50/50" : "text-slate-700"}>
                        <th scope="row" className="py-4 font-semibold text-slate-900">{acc.name}</th>
                        <td className="py-4">{acc.minDeposit}</td>
                        <td className="py-4">{acc.spread}</td>
                        <td className="py-4 text-xs">{acc.commission}</td>
                        <td className="py-4 text-xs">{acc.leverage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 mt-4">
                The <strong className="text-slate-900">FBS Cent account</strong> converts deposits
                into cent-denominated units (a $10 deposit shows as 1,000 cents), letting
                beginners trade real market conditions at minimal risk. The{" "}
                <strong className="text-slate-900">Standard account</strong> trades full-size
                lots with the same no-commission spread pricing and higher leverage.
              </p>
            </section>

            {/* ── SAFETY & REGULATION ───────────────────────────────────── */}
            <section id="regulation" className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs scroll-mt-24">
              <h2 className="text-slate-900 font-bold text-lg mb-4 tracking-tight">Is FBS Regulated in Kenya?</h2>
              <p className="text-sm leading-relaxed text-slate-700 mb-4">
                <strong className="text-slate-900">No, not by the CMA.</strong> FBS is not licensed by Kenya's Capital Markets Authority. Kenyan clients are served by FBS Markets Inc., regulated by the {KENYA_REGULATOR_FULL}. The wider FBS group also holds CySEC (Cyprus) and ASIC (Australia) licences, but those cover other group entities and do not directly cover Kenyan accounts.
              </p>
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800 text-xs">
                  Weigh this before you deposit: with a Tier 3 regulator and no CMA oversight, you have less local regulatory protection than with a CMA-licensed broker. Only deposit money you can afford to lose.
                </p>
              </div>
              <div className="space-y-3">
                {REGULATORS.map(reg => (
                  <div key={reg.authority} className="flex justify-between items-center p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-200/60 flex items-center justify-center text-slate-600">
                        <ShieldIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-slate-900 font-bold text-sm">{reg.authority}</p>
                        <p className="text-[10px] text-slate-500">{reg.country} · {reg.covers}</p>
                      </div>
                    </div>
                    <span className={`${reg.tierColor} text-[9px] px-2 py-0.5 rounded-full font-bold uppercase`}>{reg.tier}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* ── $1 MINIMUM DEPOSIT BROKERS ───────────────────────────── */}
            <section id="dollar-brokers" className="px-4 scroll-mt-24">
              <h2 className="text-slate-900 font-semibold text-2xl mb-4">Forex Brokers With a $1 Minimum Deposit in Kenya</h2>
              <p className="text-sm leading-relaxed text-slate-600 mb-4">
                The <FBSLink>FBS Cent account</FBSLink> lets you open a live forex account with a $1 minimum deposit (1 dollar, 1 USD) and fund it by M-Pesa. Because a Cent account trades in cents, $1 works as a low-risk trial of the platform, not a trading budget. If you plan to trade seriously, compare account minimums, regulation and withdrawal options across brokers first.
              </p>

              {OTHER_DOLLAR_BROKERS.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm min-w-100">
                    <caption className="sr-only">Brokers available to Kenyan traders with a $1 minimum deposit</caption>
                    <thead>
                      <tr className="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100">
                        <th scope="col" className="pb-3">Broker</th>
                        <th scope="col" className="pb-3">Min deposit</th>
                        <th scope="col" className="pb-3">M-Pesa</th>
                        <th scope="col" className="pb-3">Regulator (Kenyan clients)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr className="text-amber-700 bg-amber-50/50">
                        <th scope="row" className="py-3 font-semibold text-slate-900">FBS</th>
                        <td className="py-3">$1</td>
                        <td className="py-3">Yes</td>
                        <td className="py-3 text-xs">{KENYA_REGULATOR}</td>
                      </tr>
                      {OTHER_DOLLAR_BROKERS.map(b => (
                        <tr key={b.name} className="text-slate-700">
                          <th scope="row" className="py-3 font-semibold text-slate-900">
                            <Link to={b.href} className="hover:underline">{b.name}</Link>
                          </th>
                          <td className="py-3">{b.minDeposit}</td>
                          <td className="py-3">{b.mpesa ? "Yes" : "No"}</td>
                          <td className="py-3 text-xs">{b.regulator}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-slate-600">
                  See our full list of{" "}
                  <Link to="/brokers" className="text-emerald-600 font-medium hover:underline">forex broker reviews for Kenya</Link>{" "}
                  to compare other low-deposit options.
                </p>
              )}
            </section>

            {/* ── DEPOSITS & WITHDRAWALS ────────────────────────────────── */}
            <section id="deposits" className="px-4 scroll-mt-24">
              <h2 className="text-slate-900 font-semibold text-2xl mb-4">FBS M-Pesa Deposits, Withdrawals and Minimums</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm min-w-100">
                  <caption className="sr-only">FBS deposit and withdrawal methods for Kenyan traders</caption>
                  <thead>
                    <tr className="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100">
                      <th scope="col" className="pb-3">Method</th>
                      <th scope="col" className="pb-3">Processing</th>
                      <th scope="col" className="pb-3">Fee</th>
                      <th scope="col" className="pb-3">Min deposit</th>
                      {hasWithdrawalColumn && <th scope="col" className="pb-3">Min withdrawal</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PAYMENT_METHODS.map(pm => (
                      <tr key={pm.name} className={pm.highlight ? "text-amber-700 bg-amber-50/50" : "text-slate-700"}>
                        <th scope="row" className="py-3 font-semibold text-slate-900 text-left">
                          <span className="flex items-center gap-2">
                            {pm.name}
                            {pm.highlight && <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold border border-emerald-200">Recommended</span>}
                          </span>
                        </th>
                        <td className="py-3 text-xs">{pm.time}</td>
                        <td className="py-3 text-xs">{pm.fee}</td>
                        <td className="py-3 text-xs">{pm.min}</td>
                        {hasWithdrawalColumn && <td className="py-3 text-xs">{pm.minWithdrawal ?? "—"}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-4">
                <p className="py-3 text-sm leading-relaxed text-slate-600">
                  FBS supports several deposit and withdrawal methods for Kenyan traders, including M-Pesa,
                  Visa/Mastercard, Skrill, Neteller and crypto (USDT). M-Pesa deposits are instant with a
                  minimum of $1, one of the lowest M-Pesa entry points among the brokers we have tested.
                </p>
                {/* TODO: adjust these alt texts to match what each screenshot actually shows. */}
                <img
                  src="/fbsdeposits.png"
                  alt="FBS cashier screenshot showing M-Pesa deposit and withdrawal options for Kenya"
                  loading="lazy"
                  decoding="async"
                  className="mt-4 rounded-lg border border-slate-200 w-full"
                />
                <img
                  src="/fbsdeposit.png"
                  alt="FBS screenshot listing the deposit and withdrawal payment methods available to Kenyan clients"
                  loading="lazy"
                  decoding="async"
                  className="mt-4 rounded-lg border border-slate-200 w-full"
                />
              </div>
            </section>

            {/* ── RATINGS ───────────────────────────────────────────────── */}
            <section id="ratings" className="px-4 scroll-mt-24">
              <h2 className="text-slate-900 font-semibold text-2xl mb-4">FBS Kenya Ratings</h2>
              <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs">
                {Object.entries(SCORES).map(([label, score]) => (
                  <ScoreBar key={label} label={label} score={score} />
                ))}
              </div>
            </section>

            {/* ── FAQ ────────────────────────────────────────────────────── */}
            <section id="faq" className="scroll-mt-24">
              <h2 className="text-slate-900 font-bold text-lg mb-4">FBS Kenya FAQ</h2>
              {FAQS.map(f => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </section>
          </div>

          {/* ── SIDEBAR ────────────────────────────────────────────────── */}
          <aside className="space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs sticky top-24">
              <div className="flex items-center justify-center gap-3 mb-5 pb-5 border-b border-slate-100">
                <ScoreRing score={overallScore} size={96} />
                <div>
                  <p className="text-slate-900 font-bold text-sm">Overall Score</p>
                  <p className="text-[10px] text-slate-500">Based on 5 categories</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-emerald-50 p-4 rounded-lg flex items-center gap-3 border border-emerald-100">
                  <PhoneIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div><p className="text-emerald-800 text-[10px] font-bold uppercase mb-0.5">Payments</p><p className="text-slate-900 text-xs font-medium">M-Pesa from $1</p></div>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 flex items-center gap-3">
                  <ShieldIcon className="w-4 h-4 text-amber-600 shrink-0" />
                  <div><p className="text-amber-800 text-[10px] font-bold uppercase mb-0.5">Regulation</p><p className="text-slate-900 text-xs font-medium">{KENYA_REGULATOR} (Kenyan clients) · Not CMA</p></div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 flex items-center gap-3">
                  <TrendingIcon className="w-4 h-4 text-purple-600 shrink-0" />
                  <div><p className="text-purple-800 text-[10px] font-bold uppercase mb-0.5">Unique Feature</p><p className="text-slate-900 text-xs font-medium">$1 Cent Account</p></div>
                </div>
              </div>
              <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored"
                className="mt-6 block w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg text-center text-md transition-all shadow-xs">
                Open FBS Account →
              </a>
              <p className="text-[10px] text-slate-500 text-center mt-2">Min deposit: $1 via M-Pesa</p>
            </div>
          </aside>
        </div>
      </main>

      {/* ── MOBILE STICKY CTA ────────────────────────────────────────────── */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-gray-900 backdrop-blur p-3 shadow-lg">
        <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored"
          className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg text-center text-sm shadow-xs">
          Create FBS Account | $1 Min
        </a>
      </div>
    </div>
  );
}