import { MapPin, Check, CreditCard, ShieldCheck, ArrowRight } from "lucide-react";

interface ExpansionSectionsProps {
  onOpenQuote: (summary?: string) => void;
}

const SERVICE_HUBS = [
  {
    region: "United States",
    cities: ["Austin & Dallas, TX", "San Diego & LA, CA", "Denver, CO", "Charlotte, NC", "Miami, FL"],
    note: "Licensed crews • 30% Federal Tax Credit support",
  },
  {
    region: "Europe",
    cities: ["London & Surrey, UK", "Munich & Hamburg, DE", "Zurich, CH", "Madrid, ES", "Milan, IT"],
    note: "EN-certified mounting • Regional clean-energy rebates",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Expected Lifespan",
    metal: "50–70 Years",
    shingles: "25–30 Years",
    solarTile: "40–50 Years",
  },
  {
    feature: "Wind & Hail Rating",
    metal: "140+ mph / Class 4",
    shingles: "110–130 mph / Class 3–4",
    solarTile: "130+ mph / Tempered Glass",
  },
  {
    feature: "Energy / Solar Ready",
    metal: "No-drill clamp mount",
    shingles: "Standard flashed mount",
    solarTile: "Built-in power generation",
  },
  {
    feature: "Upfront Investment",
    metal: "$$$ (Long-term value)",
    shingles: "$ (Most affordable)",
    solarTile: "$$$$ (Premium aesthetic)",
  },
  {
    feature: "Transferable Warranty",
    metal: "50-Year Structural",
    shingles: "25-Year Limited",
    solarTile: "25-Year Output + Weather",
  },
];

const FINANCING_PLANS = [
  {
    name: "Cash / Direct Purchase",
    badge: "Highest Lifetime Savings",
    rate: "0% Interest",
    summary: "Pay once and capture 100% of monthly utility savings from day one.",
    perks: ["Eligible for full 30% US tax credit", "No monthly loan payments", "Fastest payback (~6–8 yrs)"],
    highlight: false,
  },
  {
    name: "$0 Down Energy Loan",
    badge: "Most Popular",
    rate: "From 4.99% APR*",
    summary: "Replace your unpredictable utility bill with one lower, fixed monthly payment.",
    perks: ["$0 upfront out-of-pocket", "10, 15, or 20-year fixed terms", "No prepayment penalties"],
    highlight: true,
  },
  {
    name: "12-Month Same-As-Cash",
    badge: "Short-Term Flex",
    rate: "0% for 12 Months",
    summary: "Install your roof and solar immediately and pay off over 12 months with zero interest.",
    perks: ["Instant online soft-credit check", "Bridge funding while awaiting rebates", "Same full warranty coverage"],
    highlight: false,
  },
];

export function ExpansionSections({ onOpenQuote }: ExpansionSectionsProps) {
  return (
    <>
      {/* 1. US & Europe Service Areas */}
      <section id="areas" className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
            Regional Coverage
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-1">
            Serving premier homes across the US & Europe
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_HUBS.map((hub) => (
            <div
              key={hub.region}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl text-slate-950">{hub.region}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/70">
                  <MapPin className="w-3.5 h-3.5" /> Active Hub
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {hub.cities.map((city) => (
                  <span
                    key={city}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-sm font-medium"
                  >
                    {city}
                  </span>
                ))}
              </div>

              <p className="text-xs text-slate-500 flex items-center gap-2 pt-2 border-t border-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                {hub.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Roofing Material Comparison Table */}
      <section id="compare" className="bg-white border-y border-slate-200/80 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
              Side-by-Side Specs
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-1">
              Compare roofing systems before you build
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200/80">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-white text-sm">
                  <th className="p-5 font-medium">Specification</th>
                  <th className="p-5 font-semibold text-amber-400">Standing Seam Metal</th>
                  <th className="p-5 font-medium">Architectural Shingles</th>
                  <th className="p-5 font-medium">Integrated Solar Tile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/80 transition">
                    <td className="p-5 font-semibold text-slate-950">{row.feature}</td>
                    <td className="p-5 font-medium text-slate-900 bg-amber-50/40">{row.metal}</td>
                    <td className="p-5 text-slate-600">{row.shingles}</td>
                    <td className="p-5 text-slate-600">{row.solarTile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Financing Options */}
      <section id="financing" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
            <CreditCard className="w-4 h-4" /> Flexible Payments
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-2">
            Financing built around your monthly savings
          </h2>
          <p className="text-sm text-slate-600 mt-3">
            Choose direct ownership for maximum ROI or start with $0 down and fixed payments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FINANCING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 flex flex-col justify-between gap-8 border transition ${
                plan.highlight
                  ? "bg-slate-950 text-white border-slate-950 shadow-xl"
                  : "bg-white text-slate-950 border-slate-200/80"
              }`}
            >
              <div className="space-y-4">
                <span
                  className={`inline-block text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full ${
                    plan.highlight
                      ? "bg-amber-400 text-slate-950"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {plan.badge}
                </span>
                <h3 className="font-serif text-2xl">{plan.name}</h3>
                <p className={`text-3xl font-semibold ${plan.highlight ? "text-amber-400" : "text-slate-950"}`}>
                  {plan.rate}
                </p>
                <p className={`text-sm leading-relaxed ${plan.highlight ? "text-slate-300" : "text-slate-600"}`}>
                  {plan.summary}
                </p>

                <ul className="space-y-2.5 pt-4 border-t border-current/10 text-sm">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.highlight ? "text-amber-400" : "text-emerald-600"}`} />
                      <span className={plan.highlight ? "text-slate-200" : "text-slate-700"}>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenQuote(`Financing Plan: ${plan.name}`)}
                className={`w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition ${
                  plan.highlight
                    ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
                    : "bg-slate-950 text-white hover:bg-amber-400 hover:text-slate-950"
                }`}
              >
                Check Eligibility <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-slate-400 text-center mt-6">
          *Illustrative demo rates for planning purposes. Final APR and incentive eligibility depend on location and credit approval.
        </p>
      </section>
    </>
  );
}