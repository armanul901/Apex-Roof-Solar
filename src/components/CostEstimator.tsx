import { useMemo, useState } from "react";
import { Calculator, Zap, ShieldCheck, ArrowRight } from "lucide-react";

type RoofType = "shingles" | "metal";

interface CostEstimatorProps {
  onRequestQuote: (summary: string) => void;
}

export function CostEstimator({ onRequestQuote }: CostEstimatorProps) {
  const [sqft, setSqft] = useState(2400);
  const [roofType, setRoofType] = useState<RoofType>("metal");
  const [includeSolar, setIncludeSolar] = useState(true);
  const [batteryCount, setBatteryCount] = useState(1);

  const estimate = useMemo(() => {
    const roofRate = roofType === "metal" ? 9.5 : 5.8;
    const roofCost = Math.round(sqft * roofRate);

    const estimatedKw = includeSolar ? Number(((sqft / 1000) * 4.2).toFixed(1)) : 0;
    const solarCost = includeSolar ? Math.round(estimatedKw * 2450) : 0;
    const batteryCost = includeSolar ? batteryCount * 9800 : 0;

    const grossTotal = roofCost + solarCost + batteryCost;
    const solarTaxCredit = Math.round((solarCost + batteryCost) * 0.3);
    const netEstimate = grossTotal - solarTaxCredit;

    const monthlyBillBefore = Math.round((sqft / 1000) * 135);
    const monthlySavings = includeSolar
      ? Math.round(monthlyBillBefore * 0.84 + batteryCount * 22)
      : Math.round(monthlyBillBefore * 0.14);

    return {
      roofCost,
      estimatedKw,
      solarCost,
      batteryCost,
      grossTotal,
      solarTaxCredit,
      netEstimate,
      monthlySavings,
    };
  }, [sqft, roofType, includeSolar, batteryCount]);

  const summaryText = `${sqft.toLocaleString()} sq ft, ${
    roofType === "metal" ? "Standing Seam Metal" : "Architectural Shingles"
  }${includeSolar ? `, ${estimate.estimatedKw} kW Solar + ${batteryCount} Battery` : ""}`;

  return (
    <section id="estimator" className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-white rounded-[2rem] border border-slate-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-7 p-7 md:p-12 space-y-7">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-amber-600 font-semibold">
              <Calculator className="w-4 h-4" />
              Instant Cost Estimator
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-950 mt-2">
              Calculate your roof & solar investment
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Adjust roof size, material, and solar storage to preview estimated pricing and savings.
            </p>
          </div>

          {/* Roof Area Slider */}
          <div className="space-y-2.5">
            <div className="flex justify-between text-sm font-medium">
              <span className="text-slate-700">Estimated Roof Area</span>
              <span className="text-slate-950 font-semibold">{sqft.toLocaleString()} sq ft</span>
            </div>
            <input
              type="range"
              min={1200}
              max={5500}
              step={100}
              value={sqft}
              onChange={(e) => setSqft(Number(e.target.value))}
              className="w-full accent-slate-950 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>1,200 sq ft</span>
              <span>3,350 sq ft</span>
              <span>5,500 sq ft</span>
            </div>
          </div>

          {/* Roofing Material */}
          <div className="space-y-2.5">
            <p className="text-sm font-medium text-slate-700">Roofing System</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRoofType("metal")}
                className={`p-4 rounded-2xl border text-left transition ${
                  roofType === "metal"
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 hover:border-slate-400"
                }`}
              >
                <p className="font-semibold text-sm">Standing Seam Metal</p>
                <p className="text-xs opacity-75 mt-1">50-year lifespan • Solar-ready</p>
              </button>
              <button
                type="button"
                onClick={() => setRoofType("shingles")}
                className={`p-4 rounded-2xl border text-left transition ${
                  roofType === "shingles"
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 hover:border-slate-400"
                }`}
              >
                <p className="font-semibold text-sm">Architectural Shingles</p>
                <p className="text-xs opacity-75 mt-1">Class 4 impact • Budget smart</p>
              </button>
            </div>
          </div>

          {/* Solar + Battery */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSolar}
                onChange={(e) => setIncludeSolar(e.target.checked)}
                className="w-4 h-4 accent-slate-950"
              />
              <div>
                <p className="text-sm font-semibold text-slate-950 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-600" />
                  Add Matte Black Solar Array
                </p>
                <p className="text-xs text-slate-600">Includes inverter & monitoring app</p>
              </div>
            </label>

            {includeSolar && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-700">Batteries:</span>
                {[0, 1, 2].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setBatteryCount(count)}
                    className={`w-9 h-9 rounded-xl text-sm font-semibold transition ${
                      batteryCount === count
                        ? "bg-slate-950 text-amber-400"
                        : "bg-white border border-slate-200 text-slate-700"
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Summary Panel */}
        <div className="lg:col-span-5 bg-slate-950 text-white p-7 md:p-12 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-amber-400">
                Estimated Net Investment
              </p>
              <p className="font-serif text-4xl md:text-5xl mt-2">
                ${estimate.netEstimate.toLocaleString()}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Before incentives: ${estimate.grossTotal.toLocaleString()}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Roofing ({sqft.toLocaleString()} sq ft)</span>
                <span className="font-medium">${estimate.roofCost.toLocaleString()}</span>
              </div>
              {includeSolar && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Solar ({estimate.estimatedKw} kW)</span>
                    <span className="font-medium">${estimate.solarCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Battery Backup ({batteryCount})</span>
                    <span className="font-medium">${estimate.batteryCost.toLocaleString()}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between text-emerald-400">
                <span>Est. Tax Credit (30% solar)</span>
                <span>-${estimate.solarTaxCredit.toLocaleString()}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span className="text-sm text-slate-200">Est. Monthly Utility Savings</span>
              </div>
              <span className="text-lg font-semibold text-amber-400">
                ~${estimate.monthlySavings}/mo
              </span>
            </div>
          </div>

          <button
            onClick={() => onRequestQuote(summaryText)}
            className="w-full py-4 rounded-full bg-amber-400 text-slate-950 font-semibold flex items-center justify-center gap-2 hover:bg-amber-300 transition"
          >
            Lock In Free Drone Quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}