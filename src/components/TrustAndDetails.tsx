import { useState } from "react";
import {
  ShieldCheck,
  Zap,
  Award,
  Clock,
  ChevronDown,
  Wrench,
  SunMedium,
  BatteryCharging,
  CloudLightning,
} from "lucide-react";

const STATS = [
  { value: "2,400+", label: "Roofs & Solar Installed" },
  { value: "50-Yr", label: "Structural Warranty" },
  { value: "30%", label: "Federal Tax Credit Ready" },
  { value: "4.9 ★", label: "Verified Homeowner Score" },
];

const SERVICES = [
  {
    icon: ShieldCheck,
    title: "Standing Seam Metal Roofing",
    desc: "Concealed-fastener steel and aluminum panels engineered for 140+ mph winds, hail resistance, and zero exposed screws.",
    tag: "50-Year Lifespan",
  },
  {
    icon: SunMedium,
    title: "Matte-Black Solar Arrays",
    desc: "Tier-1 420W monocrystalline panels mounted flush with your roofline for maximum energy yield and clean curb appeal.",
    tag: "25-Year Output",
  },
  {
    icon: BatteryCharging,
    title: "Whole-Home Battery Storage",
    desc: "Seamless backup power during grid outages with smart app monitoring and peak-rate energy arbitrage.",
    tag: "24/7 Backup",
  },
  {
    icon: CloudLightning,
    title: "Storm & Insurance Restoration",
    desc: "Rapid drone damage reports, documentation for adjusters, and priority emergency tarping or replacement.",
    tag: "24h Response",
  },
];

const STEPS = [
  {
    step: "01",
    icon: Clock,
    title: "Drone & Satellite Audit",
    desc: "We scan your roof pitch, shading, and structure within 24 hours—zero ladders or pressure.",
  },
  {
    step: "02",
    icon: Zap,
    title: "Custom Engineering Plan",
    desc: "Receive exact panel layout, material samples, 30% tax credit breakdown, and fixed pricing.",
  },
  {
    step: "03",
    icon: Wrench,
    title: "3–5 Day Certified Install",
    desc: "In-house licensed roofing and solar crews complete installation with magnetic yard cleanup.",
  },
  {
    step: "04",
    icon: Award,
    title: "Utility Activation & Warranty",
    desc: "We handle permits, inspections, and net-metering hookup, backed by our transferable warranty.",
  },
];

const FAQS = [
  {
    q: "How long does a combined roof and solar installation take?",
    a: "Most residential roof replacements finish in 1–2 days, and solar panel mounting adds another 1–2 days. Total active crew time is typically under 5 business days.",
  },
  {
    q: "Do I qualify for the 30% federal solar tax credit?",
    a: "In the US, homeowners who purchase their solar and battery system (cash or loan) generally qualify for the 30% federal tax credit. European clients may also access regional clean-energy rebates.",
  },
  {
    q: "Will installing solar panels void my roof warranty?",
    a: "Never with Apex. Because our certified crews install both the roofing and solar mounting hardware, you receive one unified, watertight structural warranty.",
  },
  {
    q: "What happens during severe hailstorms or power outages?",
    a: "Our Class 4 impact-rated metal roofs and tempered-glass panels are built for harsh weather. Paired with battery storage, your essential circuits stay powered automatically when the grid drops.",
  },
];

export function TrustAndDetails() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Authority Metrics Strip */}
      <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-lg">
          {STATS.map((item) => (
            <div key={item.label} className="text-center md:text-left md:px-4 md:border-r last:border-r-0 border-slate-100">
              <p className="font-serif text-3xl md:text-4xl text-slate-950 font-semibold">{item.value}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Full Services Breakdown */}
      <section id="services" className="max-w-7xl mx-auto px-6 pt-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
            Integrated Capabilities
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-1">
            Engineered as one complete home energy system
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-amber-400 hover:shadow-lg transition flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-slate-950">{svc.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
                </div>
                <span className="inline-block self-start text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/70">
                  {svc.tag}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 4-Step Process */}
      <section id="process" className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-slate-950 text-white rounded-[2rem] p-8 md:p-14">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-amber-400 font-semibold">
              How It Works
            </p>
            <h2 className="font-serif text-3xl md:text-5xl mt-1">
              From drone scan to clean power in 4 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((item) => (
              <div key={item.step} className="space-y-3 border-t border-white/15 pt-6">
                <p className="text-amber-400 font-mono text-sm font-semibold">STEP {item.step}</p>
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ Accordion */}
      <section id="faq" className="max-w-4xl mx-auto px-6 pb-20">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
            Common Questions
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-1">
            Everything homeowners ask first
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-medium text-slate-950"
                >
                  <span className="text-sm md:text-base">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-amber-600" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}