import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import AuthorCard from "./Authorcard"; // NOTE: file name case must match exactly on Linux hosts

// ─── Config (edit these when you re-verify the page) ──────────────────────────
const AFFILIATE_LINK = "https://track.deriv.com/_QstxbfW082hZl7VyVw174GNd7ZgqdRLk/1/";
const PAGE_URL = "https://fxbrokers.co.ke/brokers/deriv";
const PUBLISHED_ISO = "2026-03-31";
const UPDATED_ISO = "2026-12-10";
const UPDATED_LABEL = "December 10, 2026";
const PUBLISHED_LABEL = "March 31, 2026";
const CMA_CHECKED_LABEL = "December 2026"; // VERIFY: update every time you re-check licensees.cma.or.ke

// ─── Data ─────────────────────────────────────────────────────────────────────
// VERIFY: the Regulation score was lowered because Deriv is not CMA-licensed.
const SCORES = {
  "Regulation & Safety": 7.0,
  "Spreads & Fees": 8.7,
  "Platforms & Tools": 9.3,
  "Deposits & Withdrawals": 8.9,
  "Customer Support": 8.5,
};
const OVERALL = Object.values(SCORES).reduce((a, b) => a + b, 0) / Object.values(SCORES).length;

// VERIFY: all figures below against Deriv's current pages before publishing.
const ACCOUNT_TYPES = [
  { name: "Standard",      minDeposit: "$5",   spread: "0.5 pips", commission: "None",   best: "Beginners" },
  { name: "Derived",       minDeposit: "$5",   spread: "0.5 pips", commission: "None",   best: "Synthetic indices" },
  { name: "Financial",     minDeposit: "$100", spread: "0.1 pips", commission: "None",   best: "Forex traders", highlight: true },
  { name: "Financial STP", minDeposit: "$100", spread: "0.1 pips", commission: "$5/lot", best: "Pro traders" },
];

const PROS = [
  "Synthetic indices: trade 24/7, even on weekends",
  "M-Pesa deposits and withdrawals supported",
  "Own platforms: DTrader, DBot and SmartTrader, plus MT5",
  "$5 minimum deposit on Standard and Derived accounts",
];
const CONS = [
  "Not licensed by Kenya's CMA, so CMA protections don't apply",
  "Higher minimum deposit on Financial accounts ($100)",
  "Customer support can be slow during peak hours",
];

// Entity names and regulators as listed on deriv.com/regulatory.
// VERIFY: which entity holds Kenyan accounts, and the Malta wording.
const REGULATORS = [
  { authority: "CMA (Kenya)", entity: "No Deriv entity found on the register", note: `Checked ${CMA_CHECKED_LABEL}`, status: "Not licensed", statusColor: "text-red-300 bg-red-500/15" },
  { authority: "LFSA", entity: "Deriv (FX) Ltd, Labuan, Malaysia", note: "Offshore licence", status: "Offshore", statusColor: "text-emerald-300 bg-emerald-500/15" },
  { authority: "VFSC", entity: "Deriv (V) Ltd, Vanuatu", note: "Offshore licence", status: "Offshore", statusColor: "text-yellow-300 bg-yellow-500/15" },
  { authority: "BVI FSC", entity: "Deriv (BVI) Ltd, British Virgin Islands", note: "Offshore licence", status: "Offshore", statusColor: "text-yellow-300 bg-yellow-500/15" },
  { authority: "MFSA", entity: "Malta entity", note: "Serves EU/EEA clients, not Kenya", status: "Not for Kenya", statusColor: "text-blue-300 bg-blue-500/15" },
];

const PAYMENT_METHODS = [
  { name: "M-Pesa",   time: "Instant", fee: "Free",    min: "$5",  highlight: true },
  { name: "Visa",     time: "Instant", fee: "Free",    min: "$10" },
  { name: "Skrill",   time: "Instant", fee: "Free",    min: "$5" },
  { name: "Neteller", time: "Instant", fee: "Free",    min: "$5" },
  { name: "Crypto",   time: "~30 min", fee: "Network", min: "$5" },
];

// FAQs are plain text so the same data renders on the page AND feeds FAQPage schema.
const FAQS = [
  {
    q: "Is Deriv regulated in Kenya?",
    a: `Deriv is not licensed by Kenya's Capital Markets Authority (CMA). We could not find it on the CMA's register of licensed brokers (checked ${CMA_CHECKED_LABEL}). Deriv operates through offshore entities licensed by regulators such as the LFSA (Labuan), VFSC (Vanuatu) and BVI FSC. You can confirm the CMA position yourself at licensees.cma.or.ke.`,
  },
  {
    q: "Is Deriv legit in Kenya?",
    a: "The Deriv group says it has served traders since 1999 and holds licences from several offshore regulators, so it is an established broker. Legit and CMA-regulated are different things, though: as a Kenyan client you cannot rely on CMA protections. Leveraged trading is high risk, so only deposit money you can afford to lose and start with a small amount.",
  },
  {
    q: "Is Deriv safe for Kenyan traders?",
    a: "Use only the official deriv.com site or app, enable two-factor authentication, check which Deriv company your account is held with in the account terms, and test a small deposit and withdrawal before adding more. Be wary of third-party sites or agents offering to trade or fund your account for you.",
  },
  {
    q: "What is the minimum deposit for Deriv in Kenya?",
    a: "Standard and Derived accounts require a minimum deposit of $5. Financial and Financial STP accounts require $100 for tighter spreads. Payment-method minimums can differ, so check the cashier before you deposit.",
  },
  {
    q: "Can I deposit and withdraw with M-Pesa on Deriv?",
    a: "Yes. Deriv supports M-Pesa for deposits and withdrawals in Kenya. Deposits are instant with a $5 minimum. Withdrawals are processed within 1 business day for most methods.",
  },
  {
    q: "How do I open a Deriv account?",
    a: "Go to the Deriv sign-up page, enter your email and country, then verify your identity with a government-issued ID. Once approved, fund the account and start on a demo or live account.",
  },
  {
    q: "What are synthetic indices on Deriv?",
    a: "Synthetic indices are proprietary instruments that simulate market movements using a cryptographically secure random number generator. They are available 24/7, including weekends and holidays.",
  },
  {
    q: "Which platforms does Deriv offer?",
    a: "DTrader (options and multipliers), DBot (drag-and-drop bot builder), SmartTrader (classic binary options) and MetaTrader 5 for forex and CFDs, on desktop and mobile.",
  },
  {
    q: "Does Deriv charge withdrawal fees?",
    a: "Deriv does not charge internal withdrawal fees for M-Pesa, e-wallets or card withdrawals. Standard Safaricom M-Pesa charges may apply on your side.",
  },
  {
    q: "What leverage does Deriv offer?",
    a: "Leverage depends on the account and instrument, and can be as high as 1:1000 on some. High leverage magnifies losses as well as gains, so check the limits for your account type in the platform.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const REVIEW_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Review",
  name: "Deriv Kenya Review 2026",
  datePublished: PUBLISHED_ISO,
  dateModified: UPDATED_ISO,
  reviewBody:
    "Deriv offers synthetic indices, M-Pesa deposits and a $5 minimum deposit, but it is not licensed by Kenya's Capital Markets Authority and operates through offshore entities.",
  reviewRating: {
    "@type": "Rating",
    ratingValue: (OVERALL / 2).toFixed(1),
    bestRating: "5",
  },
  author: { "@type": "Person", name: "Felix" },
  publisher: { "@type": "Organization", name: "FxBrokers Kenya", url: "https://fxbrokers.co.ke" },
  itemReviewed: {
    "@type": "FinancialService",
    name: "Deriv",
    url: "https://deriv.com",
    description: "Online trading provider offering synthetic indices, MT5 and M-Pesa support for Kenyan traders.",
  },
};

// ─── Helpers / components ─────────────────────────────────────────────────────
function trackClick(placement) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "affiliate_click", { broker: "deriv", placement });
    }
  } catch (e) {
    /* analytics must never break the page */
  }
}

function CtaLink({ placement, children, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center justify-center font-bold py-2.5 px-5 rounded-sm text-sm text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300";
  const styles =
    variant === "primary"
      ? "bg-amber-400 text-[#07101E] hover:bg-[#b5953b]"
      : "border border-white/10 text-gray-200 hover:bg-white/5";
  return (
    <a
      href={AFFILIATE_LINK}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={() => trackClick(placement)}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </a>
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
        <div className="h-full bg-[#C9A84C]" style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-xl mb-2 overflow-hidden bg-[#0D1B2E]">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex justify-between items-center p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        <span className="text-white font-medium text-sm">{q}</span>
        <span className={`text-[#C9A84C] transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && (
        <div className="px-4 pb-4 text-gray-400 text-sm border-t border-white/5 pt-3 leading-relaxed">{a}</div>
      )}
    </div>
  );
}

function SectionHeading({ id, children }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-white font-bold text-2xl mb-4 flex items-center gap-2">
      <span className="w-1 h-5 bg-[#C9A84C] rounded-full" />
      {children}
    </h2>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DerivReview() {
  return (
    <div className="min-h-screen bg-[#07101E] text-gray-300 selection:bg-[#C9A84C]/30">
      <Helmet>
        <title>Is Deriv Regulated in Kenya? CMA Status & Licences (2026)</title>
        <meta
          name="description"
          content="Is Deriv regulated in Kenya? Not by the CMA. See which offshore regulators license it, what that means for your funds, plus M-Pesa deposits and the $5 minimum."
        />
        <link rel="canonical" href={PAGE_URL} />

        <meta property="og:title" content="Is Deriv Regulated in Kenya? CMA Status & Licences (2026)" />
        <meta
          property="og:description"
          content="Deriv review for Kenyan traders: CMA status, offshore licences, M-Pesa deposits, $5 minimum and synthetic indices."
        />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="article" />
        <meta property="article:modified_time" content={UPDATED_ISO} />

        <script type="application/ld+json">{JSON.stringify(REVIEW_SCHEMA)}</script>
        <script type="application/ld+json">{JSON.stringify(FAQ_SCHEMA)}</script>
      </Helmet>

      {/* pb-28 leaves room for the mobile sticky CTA */}
      <main className="max-w-6xl mx-auto px-4 pt-24 pb-28 lg:pb-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-600 mb-6">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/brokers" className="hover:text-white">Brokers</Link>
          <span>/</span>
          <span className="text-gray-400">Deriv Kenya Review</span>
        </nav>

        {/* Hero */}
        <header className="md:px-3 mb-8 flex gap-x-6 flex-col lg:flex-row items-center lg:items-start">
          <div className="flex flex-col md:flex-row gap-4 items-center md:items-start text-center md:text-left">
            <div className="flex items-center justify-center shrink-0 shadow-xl">
              <img src="/deriv.png" alt="Deriv logo" width="96" height="96" className="w-24 h-24 object-contain" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row items-center gap-4 mb-2">
                <h1 className="text-3xl font-semibold text-white tracking-tight">
                  Is Deriv Regulated in Kenya? 2026 Review
                </h1>
                <span className="bg-[#C9A84C]/10 text-amber-400 text-[10px] font-bold px-2 py-1 rounded border border-[#C9A84C]/20">
                  SYNTHETIC INDICES
                </span>
              </div>
              <p className="text-gray-400 max-w-xl mb-4 text-md md:text-lg leading-relaxed">
                Deriv is not licensed by Kenya's CMA, but it is an established offshore-licensed broker with M-Pesa
                deposits, a $5 minimum and synthetic indices you can trade 24/7. Here is what that means for your money.
              </p>
              <div className="flex flex-wrap justify-center py-3 md:justify-start gap-2">
                {["Not CMA-licensed", "M-Pesa", "Synthetic Indices", "MT5", "DBot"].map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-1 rounded-md bg-white/5 border border-white/10 uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="w-full md:w-auto flex pt-4 mb-2 gap-2">
                <CtaLink placement="hero_open" className="w-full md:w-44">Open Account</CtaLink>
                <CtaLink placement="hero_demo" variant="secondary" className="w-full md:w-44">Try Demo</CtaLink>
              </div>
              <p className="text-[11px] text-gray-500 max-w-md">
                Advertising disclosure: we earn a commission if you open an account through our links, at no cost to you.
                Trading carries a high risk of loss.
              </p>
            </div>
          </div>
          <div className="md:max-w-lg md:pl-4 gap-4">
            <AuthorCard
              name="Felix"
              role="Lead Forex Analyst & Editor"
              date={PUBLISHED_LABEL}
              updatedDate={UPDATED_LABEL}
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Direct answer to the top query */}
            <section id="regulation" className="scroll-mt-24 p-5 rounded-xl border border-[#C9A84C]/20 bg-[#0D1B2E]">
              <h2 className="text-white font-bold text-2xl mb-3">Is Deriv regulated in Kenya?</h2>
              <p className="leading-relaxed mb-4">
                <strong className="text-white">Short answer: not by the CMA.</strong> Deriv is not on the Capital Markets
                Authority's register of licensed brokers (checked {CMA_CHECKED_LABEL}). It operates through offshore
                entities licensed by regulators such as the LFSA (Labuan), VFSC (Vanuatu) and BVI FSC. Those are real
                licences, but they are not Kenyan ones, so CMA oversight and complaint routes don't apply to your account.
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm mb-4">
                {[
                  ["CMA licence", "No"],
                  ["Offshore licences", "LFSA, VFSC, BVI FSC"],
                  ["Minimum deposit", "$5 (Standard / Derived)"],
                  ["M-Pesa", "Deposits and withdrawals"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-white/5 py-1.5">
                    <dt className="text-gray-500">{k}</dt>
                    <dd className="text-white font-medium text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-gray-500 mb-4">
                Check it yourself: search the broker's legal name at licensees.cma.or.ke. See{" "}
                <a href="#verify" className="text-[#C9A84C] hover:underline">how to verify a broker</a> below.
              </p>
              <CtaLink placement="answer_box">Open a free demo account</CtaLink>
            </section>

            {/* Jump links */}
            <nav aria-label="On this page" className="flex flex-wrap gap-2 text-xs">
              {[
                ["#regulation", "Regulation"],
                ["#legit", "Is it legit?"],
                ["#min-deposit", "Minimum deposit"],
                ["#mpesa", "M-Pesa"],
                ["#verify", "Verify a broker"],
                ["#faq", "FAQ"],
              ].map(([href, label]) => (
                <a key={href} href={href} className="px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/5 text-gray-300">
                  {label}
                </a>
              ))}
            </nav>

            {/* Verdict */}
            <section className="p-4">
              <SectionHeading>Deriv Kenya Review</SectionHeading>
              <p className="text-md leading-relaxed mb-4">
                Deriv stands out in Kenya mainly because of its <strong>synthetic indices</strong>: volatility, crash and
                boom instruments you won't find at most other brokers. They let you trade around the clock, which suits
                traders who want exposure beyond traditional forex pairs.
              </p>
              <p className="text-md leading-relaxed mb-4">
                The Deriv group says it has served traders since 1999. Its platform suite (DTrader, DBot, SmartTrader and
                MT5) covers everything from manual trading to automated bot strategies.
              </p>
              <p className="text-md leading-relaxed mb-4">
                For Kenyan traders, M-Pesa integration is the main convenience: deposits arrive instantly from $5. The
                trade-off is regulatory. Because Deriv is not CMA-licensed, you are relying on its offshore licences and
                its own complaint process rather than Kenyan oversight. Weigh that before depositing.
              </p>

              <div className="mt-6 pt-6 border-t border-white/5">
                <h3 className="font-semibold text-gray-500 mb-4 uppercase tracking-widest text-[10px]">Our scores</h3>
                {Object.entries(SCORES).map(([label, score]) => (
                  <ScoreBar key={label} label={label} score={score} />
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/5 mt-2">
                <div>
                  <h4 className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-3">The good</h4>
                  {PROS.map((p) => (
                    <div key={p} className="flex items-start gap-2 text-md mb-2">
                      <span className="text-emerald-500 mt-0.5 shrink-0">✓</span> {p}
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="text-red-400 text-[10px] font-bold uppercase tracking-widest mb-3">The bad</h4>
                  {CONS.map((c) => (
                    <div key={c} className="flex items-start gap-2 text-md mb-2">
                      <span className="text-red-500 mt-0.5 shrink-0">✕</span> {c}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Is it legit */}
            <section className="p-4">
              <SectionHeading id="legit">Is Deriv legit in Kenya?</SectionHeading>
              <p className="text-md leading-relaxed mb-4">
                Deriv is an established company with a long operating history, and it is licensed in several offshore
                jurisdictions. It is a real, working broker. What it is not is a CMA-licensed one, so "legit" and
                "regulated in Kenya" are different questions with different answers.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-md leading-relaxed text-gray-400">
                <li>Use only the official deriv.com site or app. Avoid third-party sites or agents who offer to fund or trade for you.</li>
                <li>Check the Deriv company named in your account terms, then look up its licence on Deriv's regulatory page.</li>
                <li>Turn on two-factor authentication.</li>
                <li>Start small and test a withdrawal before you add more money.</li>
              </ul>
            </section>

            {/* Account Table / minimum deposit */}
            <section className="p-6 overflow-hidden">
              <SectionHeading id="min-deposit">Deriv minimum deposit and account types</SectionHeading>
              <p className="text-gray-400 text-md leading-relaxed mb-4">
                The minimum deposit to start is <strong className="text-white">$5</strong> on Standard and Derived
                accounts. Financial accounts need <strong className="text-white">$100</strong> but offer tighter spreads.
              </p>
              <div className="overflow-x-auto -mx-6 px-6">
                <table className="w-full text-left text-sm min-w-125">
                  <thead>
                    <tr className="text-gray-500 text-[10px] uppercase tracking-widest border-b border-white/5">
                      <th className="pb-3">Type</th>
                      <th className="pb-3">Min dep</th>
                      <th className="pb-3">Spread</th>
                      <th className="pb-3">Commission</th>
                      <th className="pb-3">Best for</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {ACCOUNT_TYPES.map((acc) => (
                      <tr key={acc.name} className={acc.highlight ? "text-[#C9A84C]" : ""}>
                        <td className="py-4 font-medium text-white">{acc.name}</td>
                        <td className="py-4">{acc.minDeposit}</td>
                        <td className="py-4">{acc.spread}</td>
                        <td className="py-4 text-xs">{acc.commission}</td>
                        <td className="py-4 text-xs text-gray-500">{acc.best}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5">
                <CtaLink placement="account_table">Open a $5 account</CtaLink>
              </div>
            </section>

            {/* Platforms */}
            <section className="p-4">
              <SectionHeading>Trading platforms</SectionHeading>
              <p className="text-gray-400 text-md leading-relaxed mb-4">
                Deriv offers a broader platform suite than most brokers. Beyond MT5, it has built its own tools.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: "DTrader",      desc: "Web platform for options, multipliers and digital contracts. Simple and fast.", icon: "📊" },
                  { name: "DBot",         desc: "Drag-and-drop bot builder. Create automated strategies without writing code.", icon: "🤖" },
                  { name: "MetaTrader 5", desc: "Full MT5 for forex, commodities and CFDs. Supports EAs and advanced charting.", icon: "📈" },
                  { name: "SmartTrader",  desc: "Classic binary options interface, familiar to existing Binary.com users.", icon: "⚡" },
                ].map((p) => (
                  <div key={p.name} className="bg-[#0D1B2E] border border-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg" aria-hidden="true">{p.icon}</span>
                      <p className="text-white font-semibold text-sm">{p.name}</p>
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Deposits & Withdrawals */}
            <section className="p-4">
              <SectionHeading id="mpesa">Deriv M-Pesa deposits and withdrawals</SectionHeading>
              <p className="text-gray-400 text-md leading-relaxed mb-4">
                Deriv supports M-Pesa natively for Kenyan traders. Deposits are instant from $5, and withdrawals are
                processed within 1 business day for most methods. In the cashier, choose Deposit, pick M-Pesa and follow
                the prompts.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm min-w-100">
                  <thead>
                    <tr className="text-gray-500 text-[10px] uppercase tracking-widest border-b border-white/5">
                      <th className="pb-3">Method</th>
                      <th className="pb-3">Processing</th>
                      <th className="pb-3">Fee</th>
                      <th className="pb-3">Minimum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {PAYMENT_METHODS.map((m) => (
                      <tr key={m.name} className={m.highlight ? "text-[#C9A84C]" : ""}>
                        <td className="py-3 font-medium text-white">
                          <span className="inline-flex items-center gap-2">
                            {m.highlight && (
                              <span className="text-[9px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 rounded-full px-1.5 py-0.5">KE</span>
                            )}
                            {m.name}
                          </span>
                        </td>
                        <td className="py-3">{m.time}</td>
                        <td className="py-3 text-xs">{m.fee}</td>
                        <td className="py-3 text-xs">{m.min}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5">
                <CtaLink placement="payments">Deposit with M-Pesa</CtaLink>
              </div>
            </section>

            {/* Regulation detail */}
            <section className="py-6 px-4">
              <h2 className="text-white font-bold text-xl mb-4 tracking-tight">Deriv licences and regulators</h2>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                Deriv operates through several group companies. Each is licensed by a different regulator and serves
                different clients. Which company holds your account is stated in your account terms, so check it rather
                than assuming. Last verified {CMA_CHECKED_LABEL}.
              </p>
              <div className="space-y-3">
                {REGULATORS.map((reg) => (
                  <div key={reg.authority} className="flex justify-between gap-4 rounded-2xl items-center px-5 py-3 bg-white/5 border border-white/5">
                    <div>
                      <p className="text-white font-bold text-sm">{reg.authority}</p>
                      <p className="text-[11px] text-gray-400">{reg.entity}</p>
                      <p className="text-[10px] text-gray-500">{reg.note}</p>
                    </div>
                    <span className={`${reg.statusColor} text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0`}>
                      {reg.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* How to verify */}
            <section className="py-6 px-4">
              <SectionHeading id="verify">How to check whether a broker is CMA-licensed</SectionHeading>
              <ol className="list-decimal pl-5 space-y-2 text-md leading-relaxed text-gray-400">
                <li>Go to licensees.cma.or.ke, the CMA's register of licensed firms.</li>
                <li>Search the broker's full legal name (for example the company named in your account terms), not just the brand.</li>
                <li>Check the licence category. Online forex brokers need a specific CMA licence, separate from a derivatives broker licence.</li>
                <li>Confirm the licence is active and that the licensed company is the one that will hold your account.</li>
              </ol>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-24">
              <h2 className="text-white font-bold text-xl mb-4">Deriv Kenya FAQ</h2>
              {FAQS.map((f) => (
                <FaqItem key={f.q} q={f.q} a={f.a} />
              ))}
            </section>

            {/* Closing CTA + risk warning */}
            <section className="p-6 rounded-xl bg-[#0D1B2E] border border-white/10">
              <h2 className="text-white font-bold text-xl mb-2">Try Deriv with a demo first</h2>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                A demo account lets you test the platforms and synthetic indices without risking money. Open a live account
                only when you're comfortable.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <CtaLink placement="closing_open">Open Account</CtaLink>
                <CtaLink placement="closing_demo" variant="secondary">Try Demo</CtaLink>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Risk warning: trading CFDs, synthetic indices and other leveraged products carries a high risk of loss and is
                not suitable for everyone. Deriv is not licensed by Kenya's Capital Markets Authority. This page contains
                affiliate links and is not operated by Deriv. Content is for information only and is not financial advice.
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block w-full max-w-70">
            <div className="sticky top-24 space-y-6">
              <div className="bg-[#0a1628] border border-white/10 rounded-2xl p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-4">Quick facts</p>
                {[
                  { label: "CMA licence",   value: "No" },
                  { label: "Min deposit",   value: "$5" },
                  { label: "Spreads from",  value: "0.1 pips" },
                  { label: "Platforms",     value: "MT5, DTrader, DBot" },
                  { label: "Group since",   value: "1999" },
                  { label: "M-Pesa",        value: "✓ Supported" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                    <span className="text-gray-500 text-xs">{item.label}</span>
                    <span className="text-white text-xs font-semibold">{item.value}</span>
                  </div>
                ))}
                <CtaLink placement="sidebar" className="w-full mt-4">Open Deriv Account</CtaLink>
              </div>

              <div className="space-y-3">
                <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 flex items-center gap-3">
                  <span className="text-xl" aria-hidden="true">📲</span>
                  <div>
                    <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest">Local payments</p>
                    <p className="text-white text-xs font-semibold">M-Pesa deposits and withdrawals</p>
                  </div>
                </div>
                <div className="bg-purple-500/5 border border-purple-500/10 rounded-2xl p-4 flex items-center gap-3">
                  <span className="text-xl" aria-hidden="true">⚙️</span>
                  <div>
                    <p className="text-purple-400 text-[10px] font-bold uppercase tracking-widest">Unique feature</p>
                    <p className="text-white text-xs font-semibold">Synthetic indices 24/7</p>
                  </div>
                </div>
                <div className="bg-red-500/5 border border-red-500/10 rounded-2xl p-4 flex items-center gap-3">
                  <span className="text-xl" aria-hidden="true">🛡️</span>
                  <div>
                    <p className="text-red-300 text-[10px] font-bold uppercase tracking-widest">Regulation</p>
                    <p className="text-white text-xs font-semibold">Offshore licences, not CMA</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0a1628] border border-white/10 rounded-2xl p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-4">Our scores</p>
                {Object.entries(SCORES).map(([label, score]) => (
                  <div key={label} className="mb-3">
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-gray-500">{label}</span>
                      <span className="text-white font-bold">{score}</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#C9A84C]" style={{ width: `${score * 10}%` }} />
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center">
                  <span className="text-gray-400 text-xs">Overall</span>
                  <span className="text-[#C9A84C] font-bold text-lg">{OVERALL.toFixed(1)}/10</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile sticky CTA: ~86% of your impressions are mobile */}
      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#07101E]/95 backdrop-blur border-t border-white/10 px-4 pt-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex gap-2 max-w-md mx-auto">
          <CtaLink placement="mobile_sticky_open" className="flex-1">Open Account</CtaLink>
          <CtaLink placement="mobile_sticky_demo" variant="secondary" className="flex-1">Try Demo</CtaLink>
        </div>
      </div>
    </div>
  );
}