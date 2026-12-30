import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Author from "../components/Author";

const SITE = "https://fxbrokers.co.ke";
const PAGE_URL = `${SITE}/brokers/fxpro/tutorials`;
const AFFILIATE_LINK = "https://direct-fxpro.com/en/partner/2xPncqjwh";
const VIDEO = "https://fxpro-cdn.cloud/repo/marketing-portal-direct/video/tutorial";
const HELP = "https://www.fxpro.com/help-section/faq";
const TITLE = "How to Open, Verify and Fund an FxPro Account in Kenya";
const DESC = "Video guides for Kenyan traders: verify your FxPro profile, open a trading account, fund your Wallet and get started on MT4 or MT5.";

const external = { target: "_blank", rel: "noopener noreferrer sponsored" };
const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#22c55e]";
const primaryBtn = `inline-flex items-center justify-center rounded-full bg-[#15803d] px-7 py-3.5 font-bold text-white hover:bg-[#166534] transition-colors ${focus}`;
const wrap = "mx-auto max-w-6xl px-4 lg:px-8";

const GUIDES = [
  {
    id: "verify-web", video: "verify-profile-web", title: "How to verify your FxPro profile on web",
    steps: [
      "Register and sign in to FxPro Direct, FxPro’s online account area.",
      "Open My Profile and choose Upload documents.",
      "Upload your passport or ID card, and proof of residence such as a utility bill or bank statement from the last 6 months.",
      "Wait for approval. Don’t email your documents, because FxPro says it won’t process them.",
    ],
    source: `${HELP}/verification`,
  },
  {
    id: "verify-mobile", video: "verify-profile-mobile", title: "How to verify your FxPro profile on mobile",
    steps: [
      "Sign in to the FxPro app and go to the Accounts section to upload documents.",
      "Have your passport or ID card and a recent proof of residence ready.",
      "Take clear photos with all details readable, then submit them for review.",
    ],
    source: `${HELP}/verification`,
  },
  {
    id: "open-account", video: "open-additional-accounts", title: "How to open an FxPro trading account",
    steps: [
      "In FxPro Direct, click Create new account. In the app, tap the + icon on the Home screen.",
      "Choose a live or demo account, then your platform, account type (Nano,Standard, Raw+ or Elite), leverage (Recommended: 1;Unlimited for pro traders) and currency ( USD, GBP or KES).",
      "Confirm. The new account appears in your list of accounts.",
    ],
    source: `${HELP}/accounts`,
  },
  {
    id: "fund", video: "fund-account", title: "How to fund your FxPro account",
    steps: [
      "Verify your profile first.",
      "In FxPro Direct, open Wallet and click Deposit. In the app, tap Top Up.",
      "Pick a payment method shown for your profile and check the minimum and any charges before you confirm.",
      "Transfer money from your Wallet to the trading account you want to use.",
    ],
    source: `${HELP}/fxpro-direct`,
  },
  {
    id: "mt4-mt5", video: "start-trading-mt", title: "How to trade on MT4 and MT5 with FxPro",
    steps: [
      "Create an MT4 or MT5 account and install the matching platform.",
      "Log in with that account’s login number, password and server name.",
      "Practise on a demo account first: choose a market, set your trade size, and add a stop loss and take profit.",
    ],
    source: `${HELP}/mt4-mt5-platforms`,
  },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    ["Home", `${SITE}/`],
    ["Brokers", `${SITE}/brokers`],
    ["FxPro Review", `${SITE}/brokers/fxpro`],
    ["Tutorials", PAGE_URL],
  ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
};

export default function FxProTutorials() {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0); // keep links to a single guide working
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Manrope:wght@700;800&display=swap" />
        <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
      </Helmet>

      <style>{`
        .fx { font-family: 'Inter', system-ui, sans-serif; }
        .fx h1, .fx h2, .fx h3 { font-family: 'Manrope', system-ui, sans-serif; letter-spacing: -0.02em; }
      `}</style>

      <main className="fx min-h-screen bg-white pb-24 text-[#10241b] lg:pb-0">
        <section className="bg-[#eef7f0] py-12 lg:py-20">
          <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]`}>
            <div>
              <Link to="/brokers/fxpro" className={`text-sm font-semibold text-[#15803d] underline underline-offset-4 ${focus}`}>
                Back to the FxPro review
              </Link>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] text-[#0b3d2e] sm:text-5xl">{TITLE}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#3f5a4c]">
                Five short video guides with written steps, from verifying your profile to trading on MT4 or MT5.
              </p>
              <p className="mt-4 max-w-xl rounded-xl border border-[#d5e5da] bg-white p-4 text-sm leading-relaxed">
                <strong>FxPro is not licensed by Kenya’s Capital Markets Authority.</strong> Kenyan clients are typically served by an offshore company, so check the one named in your agreement before you send money.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={AFFILIATE_LINK} {...external} data-cta="tutorials-hero" className={primaryBtn}>Open FxPro account</a>
                <a href="#verify-web" className={`rounded-full border-2 border-[#0b3d2e] px-7 py-3 text-center font-semibold text-[#0b3d2e] hover:bg-white ${focus}`}>
                  Start the guides
                </a>
              </div>
              <p className="mt-5 text-sm text-[#3f5a4c]">
                Account, verification and funding information is based on FxPro’s help center, checked <time dateTime="2026-12-30">December 30, 2026</time>. We may earn a commission from broker links.
              </p>
            </div>

            <aside aria-labelledby="guides-heading" className="rounded-xl bg-[#0b3d2e] p-5 text-white sm:p-7">
              <h2 id="guides-heading" className="text-2xl font-extrabold">Choose a guide</h2>
              <ol className="mt-4 space-y-3">
                {GUIDES.map((g, i) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className={`flex items-center gap-3 rounded-xl bg-white p-3 font-semibold text-[#10241b] hover:bg-[#dcfce7] ${focus}`}>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#15803d] text-sm text-white">{i + 1}</span>
                      {g.title.replace("How to ", "").replace(/^./, c => c.toUpperCase())}
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-5"><Author /></div>
            </aside>
          </div>
        </section>

        <div className={`${wrap} space-y-6 py-16`}>
          {GUIDES.map((g, i) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className="scroll-mt-20 rounded-2xl border border-[#d5e5da] p-5 shadow-xl sm:p-7">
              <h2 id={`${g.id}-heading`} className="mb-5 text-2xl font-extrabold text-[#0b3d2e]">{i + 1}. {g.title}</h2>
              <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
                <video controls playsInline loop preload="none" aria-label={g.title}
                  src={`${VIDEO}-${g.video}.webm`} poster={`${VIDEO}-${g.video}.webp`}
                  className="aspect-video w-full rounded-xl bg-black object-contain" />
                <div>
                  <ol className="list-decimal space-y-3 pl-5 leading-relaxed text-[#3f5a4c] marker:font-bold marker:text-[#15803d]">
                    {g.steps.map(s => <li key={s}>{s}</li>)}
                  </ol>
                  <a href={g.source} target="_blank" rel="noopener noreferrer" className={`mt-4 inline-block text-sm font-semibold text-[#15803d] underline underline-offset-4 ${focus}`}>
                    FxPro help center
                  </a>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="bg-[#0b3d2e] px-4 py-14 text-center text-white">
          <h2 className="text-3xl font-extrabold">Ready to get started?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[#cfe8d8]">
            CFDs are complex leveraged products and most retail accounts lose money. Only trade money you can afford to lose. This is not financial advice.
          </p>
          <a href={AFFILIATE_LINK} {...external} data-cta="tutorials-closing" className={`mt-6 inline-block rounded-full bg-white px-8 py-4 font-bold text-[#0b3d2e] hover:bg-[#dcfce7] ${focus}`}>
            Open FxPro account
          </a>
        </section>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d5e5da] bg-white p-3 lg:hidden">
          <a href={AFFILIATE_LINK} {...external} data-cta="tutorials-sticky" className={`${primaryBtn} w-full`}>
            Open FxPro account
          </a>
        </div>
      </main>
    </>
  );
}