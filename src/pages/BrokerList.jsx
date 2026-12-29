import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";

const ALL_BROKERS = [
  { id: 1, short: "Exness", name: "Exness Kenya Review 2026 | Best M-Pesa Broker?", slug: "exness", description: "Regulated by CMA. Supports M-Pesa, with a $10 minimum deposit and spreads from 0.0.", affiliateLink: "https://one.exnessonelink.com/a/1sh0vxrgqd", rating: 4.8, minDeposit: 10, regulation: ["FCA", "CySEC", "FSA"], spread: 0.0, mpesa: true, platforms: ["MT4", "MT5"], badge: "Open Account", category: "ecn", logo: "/exness.png" },
  { id: 2, short: "XM Group", name: "XM Group Kenya Review 2026 | Best for Beginners?", slug: "xm", description: "A $5 minimum deposit and M-Pesa support make it easy for beginners to start.", affiliateLink: "https://affs.click/MbQNk", rating: 4.6, minDeposit: 5, regulation: ["ASIC", "CySEC", "IFSC"], spread: 0.6, mpesa: true, platforms: ["MT4", "MT5"], badge: "Register Now", category: "market-maker", logo: "/xm.png" },
  { id: 3, short: "HFM", name: "HFM Kenya Review | Best Broker for Copy Trading in Kenya?", slug: "hfm", description: "An option for copy trading, with M-Pesa support and a $5 minimum deposit.", affiliateLink: "https://register.hfm.com/ke/en/new-live-account/?refid=30515020", rating: 4.5, minDeposit: 5, regulation: ["FCA", "DFSA", "FSCA"], spread: 0.0, mpesa: true, platforms: ["MT4", "MT5"], badge: "Create Account", category: "ecn", logo: "/hfm.png" },
  { id: 4, short: "JustMarkets", name: "JustMarkets Kenya Review 2026: Is It Regulated & Legit?", slug: "justmarkets", description: "Offers MT4, MT5 and cTrader, with M-Pesa and a $5 minimum deposit.", affiliateLink: "https://one.justmarkets.link/a/17thm0lpq8", rating: 4.7, minDeposit: 5, regulation: ["FCA", "ASIC", "DFSA"], spread: 0.0, mpesa: true, platforms: ["MT4", "MT5", "cTrader"], badge: "Sign Up Now", category: "market-maker", logo: "/justmarkets.png" },
  { id: 5, short: "FBS", name: "FBS Kenya Review 2026: $1 Minimum Deposit & Cent Account", slug: "fbs", description: "Start from $1, with a cent account for trading very small sizes.Provides a leverage of upto 1:3000", affiliateLink: "https://fbs.partners?ibl=876040&ibp=35444511", rating: 4.2, minDeposit: 1, regulation: ["IFSC", "CySEC"], spread: 0.5, mpesa: true, platforms: ["MT4", "MT5"], badge: "Open Account", category: "market-maker", logo: "/fbs.png" },
  { id: 6, short: "FxPro", name: "FxPro Review 2026", slug: "fxpro", description: "Trade on MT4, MT5 or cTrader. Requires a $100 minimum deposit on Raw+ account and does support deposit and withdrawals via M-Pesa.", affiliateLink: "https://direct-fxpro.com/en/partner/2xPncqjwh", rating: 4.9, minDeposit: 100, regulation: ["FCA", "CySEC", "FSCA"], spread: 0.6, mpesa: false, platforms: ["MT4", "MT5", "cTrader"], badge: "Create Account", category: "ecn", logo: "/fxpro.png" },
  { id: 7, short: "FxPesa", name: "FxPesa Review 2026", slug: "fxpesa", description: "CMA-regulated, with M-Pesa support and trading on MT4.", affiliateLink: "https://portal.fxpesa.com/live-account/?accountType=Standard&clickid=1403263", rating: 4.3, minDeposit: 10, regulation: ["CMA"], spread: 0.8, mpesa: true, platforms: ["MT4"], badge: "Open Account", category: "market-maker", logo: "/fxpesa.png" },
  { id: 8, short: "FP Markets", name: "FP Markets Review 2026", slug: "fpmarkets", description: "Trade on MT4, with M-Pesa support and a $10 minimum deposit.", affiliateLink: "https://portal.fpmarkets.com/int-EN/register?fpm-affiliate-utm-source=IB&fpm-affiliate-agt=66167", rating: 4.3, minDeposit: 10, regulation: ["CMA"], spread: 0.8, mpesa: true, platforms: ["MT4"], badge: "Create Account", category: "market-maker", logo: "/fpmarkets.png" },
];

// Editorial ranking: highest rated first.
const RANKED_BROKERS = [...ALL_BROKERS].sort((a, b) => b.rating - a.rating);

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]";

function BrokerCard({ broker, featured }) {
  const facts = [
    ["Min. deposit", `$${broker.minDeposit}`],
    ["Spread from", broker.spread.toFixed(1)],
    ["M-Pesa", broker.mpesa ? "Yes" : "No"],
  ];

  return (
    <article
      className={`relative flex flex-col rounded-2xl border p-6 transition-colors ${
        featured
          ? "bg-[#0D1B2E] border-[#C9A84C]/60"
          : "bg-[#0F172A] border-white/10 hover:border-white/25"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 right-6 rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-[#07101E]">
          Highest rated
        </span>
      )}

      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl">
          <img src={broker.logo} alt="" loading="lazy" className="h-full w-full object-contain" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">
            <Link to={`/brokers/${broker.slug}`} className={`rounded hover:text-[#C9A84C] ${focusRing}`}>
              {broker.short}
            </Link>
          </h2>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-gray-400">{label}</dt>
            <dd className="mt-1 text-base font-semibold text-white">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-sm leading-relaxed text-gray-400">{broker.description}</p>

      <ul className="mt-4 mb-6 flex flex-wrap gap-2">
        {[...broker.regulation, ...broker.platforms].map((tag) => (
          <li key={tag} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-300">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto space-y-3">
        <a
          href={broker.affiliateLink}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors ${focusRing} ${
            featured
              ? "bg-[#C9A84C] text-[#07101E] hover:bg-[#D4B762]"
              : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
          }`}
        >
          {broker.badge} with {broker.short}
          <ExternalLink size={14} aria-hidden="true" />
        </a>
        <Link
          to={`/brokers/${broker.slug}`}
          aria-label={`Read the ${broker.short} review`}
          className={`block rounded text-center text-sm text-[#C9A84C] hover:underline ${focusRing}`}
        >
          Read review
        </Link>
      </div>
    </article>
  );
}

export default function BrokerList() {
  return (
    <>
      <Helmet>
        <title>All Forex Brokers in Kenya 2026 | FxBrokers.co.ke</title>
        <meta name="description" content="Compare forex brokers available to Kenyan traders by rating, minimum deposit, spread, M-Pesa support, regulation and platform." />
        <link rel="canonical" href="https://fxbrokers.co.ke/brokers" />
      </Helmet>

      <div
        className="min-h-screen bg-[#07101E] px-4 pb-16"
        style={{ fontFamily: "'Poppins', ui-sans-serif, system-ui, sans-serif" }}
      >
        <div className="mx-auto max-w-6xl pt-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {RANKED_BROKERS.map((broker, index) => (
              <BrokerCard key={broker.id} broker={broker} featured={index === 0} />
            ))}
          </div>

          <div className="mt-14 space-y-3 border-t border-white/10 pt-8 text-center text-xs text-gray-400">
            <p>
              High risk warning: trading forex and CFDs involves significant risk and can result in the loss of your invested capital.
            </p>
            <p>
              Disclosure: we may earn a commission when you open an account via our links. This does not affect our ratings.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}