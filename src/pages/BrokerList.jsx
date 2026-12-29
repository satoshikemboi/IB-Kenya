import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";

const CMA_REGISTER = "https://licensees.cma.or.ke/";

// licence = Kenyan CMA licence number; null means not on the CMA list. Re-check before each update.
const BROKERS = [
  { short: "Exness", slug: "exness", licence: 162, rating: 4.8, minDeposit: "$0", spread: "0.0 pips", mpesa: true, badge: "Top Rated", logo: "/exness.png", affiliateLink: "https://one.exnessonelink.com/a/1sh0vxrgqd" },
  { short: "XM Group", slug: "xm", licence: 233, rating: 4.6, minDeposit: "$5", spread: "0.6 pips", mpesa: true, badge: "Best Beginners", logo: "/xm.png", affiliateLink: "https://affs.click/MbQNk" },
  { short: "HFM", slug: "hfm", licence: 155, rating: 4.5, minDeposit: "$5", spread: "0.0 pips", mpesa: true, badge: "Low Spread", logo: "/hfm.png", affiliateLink: "https://register.hfm.com/ke/en/new-live-account/?refid=30515020" },
  { short: "FxPesa", slug: "fxpesa", licence: 107, rating: 4.3, minDeposit: "$5", spread: "0.8 pips", mpesa: true, badge: "Kenya's Own", logo: "/fxpesa.png", affiliateLink: "https://portal.fxpesa.com/live-account/?accountType=Standard&clickid=1403263" },
  { short: "FP Markets", slug: "fpmarkets", licence: 193, rating: 4.1, minDeposit: "$10", spread: "0.8 pips", mpesa: false, badge: "Best Customer Support", logo: "/fpmarkets.png", affiliateLink: "https://portal.fpmarkets.com/int-EN/register?fpm-affiliate-utm-source=IB&fpm-affiliate-agt=66167" },
  { short: "JustMarkets", slug: "justmarkets", licence: null, warning: true, rating: 4.7, minDeposit: "$1", spread: "0.0 pips", mpesa: true, badge: "Low Min Deposit", logo: "/justmarkets.png" },
  { short: "FxPro", slug: "fxpro", licence: null, rating: 4.4, minDeposit: "$100", spread: "0.6 pips", mpesa: false, badge: "Multi-Platform", logo: "/fxpro.png", affiliateLink: "https://direct-fxpro.com/en/partner/2xPncqjwh" },
  { short: "Fusion Markets", slug: "fusion-markets", licence: null, rating: 4.3, minDeposit: "$10", spread: "0.2 pips", mpesa: true, badge: "Lowest Spreads", logo: "/fusion.png", affiliateLink: "https://fusionmarkets.com/?refcode=111166" },
  { short: "FBS", slug: "fbs", licence: null, rating: 4.2, minDeposit: "$1", spread: "0.5 pips", mpesa: true, badge: "$1 Deposit", logo: "/fbs.png", affiliateLink: "https://fbs.partners?ibl=876040&ibp=35444511" },
  { short: "Deriv", slug: "deriv", licence: null, rating: 4.0, minDeposit: "$5", spread: "0.7 pips", mpesa: true, badge: "Synthetic Indices", logo: "/deriv.png", affiliateLink: "https://track.deriv.com/_QstxbfW082hZl7VyVw174GNd7ZgqdRLk/1/" },
];

const byRating = (a, b) => b.rating - a.rating;
const LICENSED = BROKERS.filter((b) => b.licence).sort(byRating);
const UNLICENSED = BROKERS.filter((b) => !b.licence).sort(byRating);
const focusRing = "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e] focus-visible:ring-offset-2";

function StatusRow({ label, tone, brokers }) {
  return (
    <tr className="block border-b border-[#d5e5da] last:border-0 md:table-row">
      <th scope="row" className={`block p-4 text-left align-middle text-sm font-bold md:table-cell md:w-44 ${tone}`}>
        {label}
      </th>
      <td className="block p-4 md:table-cell">
        <ul className="flex flex-wrap gap-3">
          {brokers.map((b) => {
            const content = (
              <>
                <img src={b.logo} alt="" width="40" height="40" className="h-10 w-10 rounded-lg bg-white object-contain" />
                <span>
                  <span className="block text-sm font-semibold">{b.short}</span>
                  <span className="block text-xs text-[#5b7266]">
                    {b.licence ? `Licence ${b.licence}` : b.warning ? "CMA public warning" : "Not CMA licensed"}
                  </span>
                </span>
              </>
            );
            const box = "flex items-center gap-2 rounded-xl border border-[#d5e5da] bg-white py-2 pl-2 pr-4";
            return (
              <li key={b.short}>
                {!b.warning ? (
                  <Link to={`/brokers/${b.slug}`} className={`${box} hover:border-[#15803d] ${focusRing}`}>{content}</Link>
                ) : (
                  <div className={box}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </td>
    </tr>
  );
}

function BrokerCard({ broker, featured }) {
  const facts = [
    ["Min. deposit", broker.minDeposit],
    ["Spread from", broker.spread],
    ["M-Pesa", broker.mpesa ? "Yes" : "No"],
  ];

  return (
    <article className={`relative flex flex-col rounded-2xl p-6 ${featured ? "border-2 border-[#15803d] bg-[#f6fbf7]" : "border border-[#d5e5da] bg-white"}`}>
      {featured && (
        <span className="absolute -top-3 right-6 rounded-full bg-[#0b3d2e] px-3 py-1 text-xs font-bold text-white">
          Highest rated
        </span>
      )}
      <div className="flex items-center gap-4">
        <img src={broker.logo} alt={`${broker.short} logo`} width="56" height="56" loading="lazy" className="h-14 w-14 rounded-xl object-contain" />
        <div>
          <h3 className="text-xl font-extrabold">{broker.short}</h3>
          <p className={`text-sm font-semibold ${broker.licence ? "text-[#15803d]" : "text-[#991b1b]"}`}>
            {broker.licence ? `CMA licence ${broker.licence}` : broker.warning ? "CMA public warning" : "Not CMA licensed"}
          </p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-[#d5e5da] py-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-[#5b7266]">{label}</dt>
            <dd className="mt-1 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 mb-6 text-sm text-[#3f5a4c]">{broker.rating} out of 5. {broker.badge}.</p>
      <div className="mt-auto space-y-3">
        {broker.warning ? (
          <p className="rounded-xl bg-[#fef2f2] p-3 text-sm text-[#991b1b]">
            The CMA has cautioned the public against dealing with this broker. We do not link to sign-up.
          </p>
        ) : (
          <>
            <a href={broker.affiliateLink} target="_blank" rel="sponsored nofollow noopener noreferrer"
              data-cta={`list-${broker.slug}`}
              className={`flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#15803d] py-3 text-sm font-bold ${broker.licence ? "bg-[#15803d] text-white hover:bg-[#166534]" : "text-[#15803d] hover:bg-[#eef7f0]"} ${focusRing}`}>
              Open account with {broker.short}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to={`/brokers/${broker.slug}`} aria-label={`Read the ${broker.short} review`}
              className={`block rounded text-center text-sm font-semibold text-[#15803d] hover:underline ${focusRing}`}>
              Read review
            </Link>
          </>
        )}
      </div>
    </article>
  );
}

export default function BrokerList() {
  return (
    <>
      <Helmet>
        <title>CMA Regulated Forex Brokers in Kenya 2026 | FxBrokers.co.ke</title>
        <meta name="description" content="See which forex brokers hold a Kenyan CMA licence and which do not. Compare licence numbers, minimum deposits, spreads and M-Pesa support." />
        <link rel="canonical" href="https://fxbrokers.co.ke/brokers" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Manrope:wght@700;800&display=swap" />
      </Helmet>

      <style>{`
        .fxl { font-family: 'Inter', system-ui, sans-serif; }
        .fxl h1, .fxl h2, .fxl h3 { font-family: 'Manrope', system-ui, sans-serif; letter-spacing: -0.02em; }
      `}</style>

      <div className="fxl min-h-screen bg-white pb-16 text-[#10241b]">
        <header className="bg-[#eef7f0] px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <h1 className="max-w-3xl text-3xl font-extrabold text-[#0b3d2e] sm:text-5xl">
              CMA regulated forex brokers in Kenya (2026)
            </h1>
            <div className="mt-4 max-w-3xl space-y-3 leading-relaxed text-[#3f5a4c]">
              <p>
                Online forex brokers serving Kenyans need a licence from the Capital Markets Authority (CMA). A CMA-regulated broker has a licensed company you can look up by name and number.
              </p>
              <p>
                An unregulated broker, in the Kenyan sense, has no CMA licence. It may be licensed abroad, but that does not cover Kenyan clients, so you may have little local protection. A licence does not remove trading risk.
              </p>
            </div>
            <a href="#brokers" className={`mt-6 inline-block rounded-full bg-[#15803d] px-7 py-3.5 font-bold text-white hover:bg-[#166534] ${focusRing}`}>
              Compare licensed brokers
            </a>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4">
          <section aria-labelledby="status-heading" className="py-10">
            <h2 id="status-heading" className="text-2xl font-extrabold text-[#0b3d2e]">Regulated vs unregulated brokers</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#d5e5da]">
              <table className="block w-full border-collapse md:table">
                <tbody className="block md:table-row-group">
                  <StatusRow label="CMA licensed" tone="bg-[#dcfce7] text-[#14532d]" brokers={LICENSED} />
                  <StatusRow label="Not CMA licensed" tone="bg-[#fef2f2] text-[#991b1b]" brokers={UNLICENSED} />
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-[#5b7266]">
              Licence status as researched in December 2026. Licences change, so{" "}
              <a href={CMA_REGISTER} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#15803d] underline">check the CMA register</a>.
            </p>
          </section>

          <section id="brokers" aria-labelledby="brokers-heading" className="scroll-mt-20">
            <h2 id="brokers-heading" className="mb-7 text-2xl font-extrabold text-[#0b3d2e]">Compare CMA-licensed brokers</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {LICENSED.map((broker, index) => (
                <BrokerCard key={broker.slug} broker={broker} featured={index === 0} />
              ))}
            </div>
          </section>

          <section aria-labelledby="unlicensed-heading" className="mt-14">
            <h2 id="unlicensed-heading" className="text-2xl font-extrabold text-[#0b3d2e]">Brokers without a CMA licence</h2>
            <p className="mt-2 mb-7 max-w-3xl text-[#3f5a4c]">
              We have reviewed these brokers, but they are not licensed in Kenya. If something goes wrong, the CMA's protections may not apply to you.
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {UNLICENSED.map((broker) => (
                <BrokerCard key={broker.slug} broker={broker} />
              ))}
            </div>
          </section>

          <div className="mt-14 space-y-3 border-t border-[#d5e5da] pt-8 text-center text-xs text-[#5b7266]">
            <p>High risk warning: trading forex and CFDs involves significant risk and can result in the loss of your invested capital.</p>
            <p>Disclosure: we may earn a commission when you open an account via our links. This does not affect our ratings.</p>
          </div>
        </div>
      </div>
    </>
  );
}