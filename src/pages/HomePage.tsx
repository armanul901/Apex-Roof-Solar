import { ExpansionSections } from "../components/ExpansionSections";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Shield, Sparkles, X, ArrowRight, Star } from "lucide-react";
import { GALLERY_IMAGES, HERO_IMAGE, PROJECTS, TESTIMONIALS } from "../data/roofingData";
import { CostEstimator } from "../components/CostEstimator";
import { TrustAndDetails } from "../components/TrustAndDetails";

interface HomePageProps {
  quoteOpen: boolean;
  quoteSummary: string;
  onOpenQuote: (summary?: string) => void;
  onCloseQuote: () => void;
}

export function HomePage({
  quoteOpen,
  quoteSummary,
  onOpenQuote,
  onCloseQuote,
}: HomePageProps) {
  const [filter, setFilter] = useState<"All" | "Solar" | "Metal Roof" | "Shingles">("All");
  const [submitted, setSubmitted] = useState(false);

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((item) => item.category === filter);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[86vh] flex items-end overflow-hidden mx-2 md:mx-4 mt-2 rounded-[2rem]">
        <motion.img
          src={HERO_IMAGE}
          alt="Modern home with solar roof panels"
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/20" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-14 md:py-20 text-white">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold">
            Next-Gen Roofing & Clean Energy
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.06] max-w-3xl mt-3">
            Storm-proof roofs. Zero-bill solar living.
          </h1>
          <p className="text-sm md:text-base text-slate-200 max-w-xl mt-4">
            Architectural metal roofs, matte-black solar arrays, and whole-home battery backup installed with transparent pricing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#estimator"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-amber-400 text-slate-950 font-semibold hover:bg-amber-300 transition"
            >
              Calculate Instant Cost <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => {
                setSubmitted(false);
                onOpenQuote();
              }}
              className="px-6 py-3.5 rounded-full border border-white/35 backdrop-blur hover:bg-white/10 transition text-sm font-medium"
            >
              Book Free Drone Inspection
            </button>
          </div>
        </div>
      </section>
      <TrustAndDetails />

      {/* Gallery Strip */}
      <section id="gallery" className="max-w-7xl mx-auto px-6 pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
              Visual Showcase
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-1">
              Solar panels & architectural detail
            </h2>
          </div>
          <div className="flex items-center gap-5 text-xs uppercase tracking-wider text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-amber-600" /> 50-Yr Warranty
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" /> Tier-1 Panels
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_IMAGES.map((item) => (
            <div
              key={item.title}
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-slate-900"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="text-xs text-slate-300 mt-1">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instant Cost Estimator */}
      <CostEstimator
        onRequestQuote={(summary) => {
          setSubmitted(false);
          onOpenQuote(summary);
        }}
      />

      {/* Projects Portfolio */}
      <section id="projects" className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
              Recent Installations
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-1">
              Proven performance across climates
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", "Solar", "Metal Roof", "Shingles"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                  filter === tab
                    ? "bg-slate-950 text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-slate-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-700"
                />
              </div>
              <div className="p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-amber-600 font-semibold">
                    {project.category} • {project.location}
                  </p>
                  <h3 className="font-serif text-2xl text-slate-950 mt-1">{project.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{project.systemSize}</p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-900 text-xs font-semibold shrink-0">
                  {project.savings}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <ExpansionSections
  onOpenQuote={(summary) => {
    setSubmitted(false);
    onOpenQuote(summary);
  }}
/>

      {/* Reviews */}
      <section id="reviews" className="bg-white border-y border-slate-200/80 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-[0.24em] text-amber-600 font-semibold">
            Homeowner Reviews
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-slate-950 mt-1 mb-10">
            Rated 4.9★ by energy-smart homeowners
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.name}
                className="rounded-3xl bg-[#faf9f6] p-7 border border-slate-200/70 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">"{review.quote}"</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-950">{review.name}</p>
                  <p className="text-xs text-slate-500">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get a Quote Modal */}
      {quoteOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-7 relative shadow-2xl">
            <button
              onClick={onCloseQuote}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <h3 className="font-serif text-2xl text-slate-950">Get Your Free Quote</h3>
                {quoteSummary && (
                  <p className="text-xs bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-3">
                    Selected: {quoteSummary}
                  </p>
                )}
                <input
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  placeholder="ZIP / Postal Code (e.g. 78701)"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-slate-950 text-white text-sm font-semibold hover:bg-amber-400 hover:text-slate-950 transition"
                >
                  Request Inspection & Estimate
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-2xl text-slate-950">Quote Request Received</h3>
                <p className="text-sm text-slate-600">
                  Our roofing & solar specialist will send your satellite report shortly.
                </p>
                <button
                  onClick={onCloseQuote}
                  className="mt-2 px-6 py-2.5 rounded-full bg-slate-950 text-white text-sm font-medium"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}