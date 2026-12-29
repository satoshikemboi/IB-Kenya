import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const YEAR = 2026;
const CMA_REGISTER = "https://licensees.cma.or.ke/";

// Confirm each licence on the CMA register before publishing, and that each
// affiliate link signs users up with the Kenyan company named here.
const featuredBrokers = [
  { name: "Exness", logo: "/exness.png", rating: 4.8, minDeposit: "$10", spread: "From 0.0 pips", badge: "Top rated", company: "Exness KE Limited", licence: 162, affiliate: "https://one.exnessonelink.com/a/ggaswwew8a" },
  { name: "XM", logo: "/xm.png", rating: 4.6, minDeposit: "$5", spread: "From 0.6 pips", badge: "Best for beginners", company: "TPXMGlobal Kenya Limited", licence: 233, affiliate: "https://affs.click/MbQNk" },
  { name: "HFM (HotForex)", logo: "/hfm.png", rating: 4.5, minDeposit: "$5", spread: "From 0.0 pips", badge: "Low spread", company: "HFM Investments Limited", licence: 155, affiliate: "https://register.hfm.com/ke/en/new-live-account/?refid=30515020" },
];

const categories = [
  { label: "Best forex brokers in Kenya", slug: "/brokers/category/best-forex-brokers-kenya" },
  { label: "Lowest spread brokers", slug: "/brokers/category/lowest-spread-brokers" },
  { label: "Best MT4 and MT5 brokers", slug: "/brokers/category/mt4-mt5-brokers" },
  { label: "Brokers accepting M-Pesa", slug: "/brokers/category/mpesa-brokers" },
  { label: "Best regulated brokers", slug: "/brokers/category/regulated-brokers" },
  { label: "Best brokers for beginners", slug: "/brokers/category/brokers-for-beginners" },
  { label: `Top forex brokers in Kenya (${YEAR})`, slug: "/brokers/best-forex-brokers-kenya" },
];

const faqs = [
  { q: "Is forex trading legal in Kenya?", a: "Yes. Online forex brokers serving Kenyans need a licence from the Capital Markets Authority (CMA). A licence held only in another country does not cover Kenyan clients." },
  { q: "Which forex broker is best for Kenyan traders?", a: "It depends on your costs and experience. We rate Exness highest overall and XM best for beginners." },
  { q: "Can I deposit with M-Pesa?", a: "Yes. Exness, HFM and XM support M-Pesa deposits and withdrawals." },
  { q: "How do I check that a broker is licensed?", a: "Search the CMA licensee register for the company name and licence number, then confirm your account is opened with that same company." },
];

const reviewPath = (name) => `/brokers/${name.toLowerCase().replace(/\s+/g, "-")}`;
const external = { target: "_blank", rel: "noopener noreferrer sponsored" };
const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#22c55e]";
const primaryBtn = `inline-flex items-center justify-center rounded-full bg-[#15803d] px-7 py-3.5 font-bold text-white hover:bg-[#166534] transition-colors ${focus}`;
const wrap = "mx-auto max-w-6xl px-4 lg:px-8";

function Logo({ broker }) {
  return (
    <img src={broker.logo} alt={`${broker.name} logo`} width="48" height="48"
      className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-1 ring-1 ring-[#d5e5da]" />
  );
}

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const top = featuredBrokers[0];
  const title = `Best Forex Brokers in Kenya ${YEAR} | FxBrokers.co.ke`;
  const description = "Compare Exness, XM and HFM, forex brokers with Kenyan CMA licences. See minimum deposits, spreads and M-Pesa support.";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#0b3d2e" />
        <link rel="canonical" href="https://fxbrokers.co.ke/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://fxbrokers.co.ke/" />
        <meta property="og:image" content="https://fxbrokers.co.ke/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Manrope:wght@700;800&display=swap" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `Best Forex Brokers in Kenya ${YEAR}`,
          description,
          url: "https://fxbrokers.co.ke/",
          publisher: { "@type": "Organization", name: "FxBrokers.co.ke", url: "https://fxbrokers.co.ke" },
        })}</script>
      </Helmet>

      <style>{`
        .fx { font-family: 'Inter', system-ui, sans-serif; }
        .fx h1, .fx h2, .fx h3 { font-family: 'Manrope', system-ui, sans-serif; letter-spacing: -0.02em; }
      `}</style>

      <main className="fx min-h-screen bg-white pb-24 text-[#10241b] lg:pb-0">
        {/* Hero */}
        <section className="bg-[#eef7f0] py-12 lg:py-20">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]`}>
            <div>
              <h1 className="text-4xl font-extrabold leading-[1.08] text-[#0b3d2e] sm:text-6xl">
                Find a broker that fits your trading style from our reviewed list of brokers.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#3f5a4c]">
                Compare all brokers, read reviews, decide which broker fits your trading style then open your account.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="/brokers" data-cta="hero-compare" className={`${primaryBtn} text-lg shadow-lg shadow-green-900/20`}>
                  Compare all brokers
                </a>
                <Link to="/brokers/best-forex-brokers-kenya" className={`rounded-full border-2 border-[#0b3d2e] px-7 py-3 text-center font-semibold text-[#0b3d2e] hover:bg-white ${focus}`}>
                  View top picks | {YEAR}
                </Link>
              </div>
              <p className="mt-5 text-sm text-[#3f5a4c]">
                Forex trading is high risk and you can lose your money. We may earn a commission from broker links.
              </p>
            </div>

            <aside aria-labelledby="licence-heading" className="rounded-xl bg-[#0b3d2e] p-5 text-white sm:p-7">
              <h2 id="licence-heading" className="text-2xl font-extrabold">Check the licence first</h2>
              <ul className="mt-4 space-y-3">
                {featuredBrokers.map((b) => (
                  <li key={b.name} className="flex items-center gap-3 rounded-xl bg-white p-3 text-[#10241b]">
                    <Logo broker={b} />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{b.name.split(" ")[0]}</p>
                      <p className="text-sm text-[#3f5a4c]">CMA licence {b.licence}</p>
                    </div>
                    <a href={b.affiliate} {...external} data-cta={`hero-${b.licence}`} aria-label={`Open ${b.name} account`}
                      className={`${primaryBtn} !px-4 !py-2.5 text-sm`}>
                      Open account
                    </a>
                  </li>
                ))}
              </ul>
              <a href={CMA_REGISTER} target="_blank" rel="noopener noreferrer"
                className={`mt-4 inline-block text-sm font-semibold text-[#bbf7d0] underline underline-offset-4 ${focus}`}>
                Verify on the CMA register
              </a>
            </aside>
          </div>
        </section>

        {/* Comparison */}
        <section id="compare" aria-labelledby="compare-heading" className="scroll-mt-20 py-16">
          <div className={wrap}>
            <h2 id="compare-heading" className="text-3xl font-extrabold text-[#0b3d2e]">Compare brokers for Kenyan traders</h2>
            <p className="mt-2 text-[#3f5a4c]">Before you sign up, check that your account is with the Kenyan company shown.</p>
            <ol className="mt-8 space-y-4">
              {featuredBrokers.map((b, i) => (
                <li key={b.name} className={`grid gap-5 rounded-2xl shadow-2xl p-5 md:grid-cols-[1.2fr_1.8fr_auto] md:items-center ${i === 0 ? "border-2 border-[#15803d] bg-[#f6fbf7]" : "border border-[#d5e5da]"}`}>
                  <div className="flex items-center gap-4">
                    <Logo broker={b} />
                    <div>
                      <h3 className="text-lg font-extrabold">{b.name}</h3>
                      <p className="text-sm text-[#3f5a4c]">{b.rating} out of 5, {b.badge.toLowerCase()}</p>
                    </div>
                  </div>
                  <dl className="grid grid-cols-3 gap-3 text-sm">
                    {[["Min. deposit", b.minDeposit], ["Spread", b.spread], ["Kenyan company", `${b.company}, licence ${b.licence}`]].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-[#5b7266]">{label}</dt>
                        <dd className="font-semibold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-col gap-2 md:w-48">
                    <a href={b.affiliate} {...external} data-cta={`table-${b.licence}`} className={primaryBtn}>Open {b.name.split(" ")[0]} account</a>
                    <Link to={reviewPath(b.name)} className={`text-center text-sm underline font-semibold text-[#15803d] hover:underline ${focus}`}>
                      Read {b.name.split(" ")[0]} review
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Categories */}
        <section aria-labelledby="categories-heading" className="bg-[#eef7f0] py-16">
          <div className={wrap}>
            <h2 id="categories-heading" className="text-3xl font-extrabold text-[#0b3d2e]">Browse by category</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={c.slug} className={`block h-full rounded-xl bg-white p-4 font-semibold text-[#0b3d2e] hover:text-[#15803d] hover:underline ${focus}`}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="px-4 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-heading" className="text-3xl font-extrabold text-[#0b3d2e]">Frequently asked questions</h2>
            <div className="mt-6">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-[#d5e5da]">
                  <summary className={`flex cursor-pointer list-none justify-between gap-4 py-5 font-semibold ${focus}`}>
                    {f.q}
                    <span aria-hidden="true" className="text-xl text-[#15803d] group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 leading-relaxed text-[#3f5a4c]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-[#0b3d2e] px-4 py-14 text-center text-white">
          <h2 className="text-3xl font-extrabold">Ready to choose a broker?</h2>
          <p className="mt-3 text-[#cfe8d8]">Only trade money you can afford to lose.</p>
          <a href="#compare" data-cta="closing" className={`mt-6 inline-block rounded-full bg-white px-8 py-4 font-bold text-[#0b3d2e] hover:bg-[#dcfce7] ${focus}`}>
            Compare licensed brokers
          </a>
        </section>

        {/* Sticky mobile CTA */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d5e5da] bg-white p-3 lg:hidden">
          <a href={top.affiliate} {...external} data-cta="sticky" className={`${primaryBtn} w-full`}>
            Open {top.name} account
          </a>
        </div>
      </main>
    </>
  );
}