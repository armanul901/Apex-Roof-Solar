import { Sun, Phone, Mail, MapPin, ShieldCheck, Award } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-xl text-white">Apex Roof & Solar</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-amber-400">
                  US & EU Energy Systems
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Engineered standing seam metal roofs, matte-black solar arrays, and whole-home battery backup built for 50+ years of performance.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> 50-Yr Warranty
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-200">
                <Award className="w-3.5 h-3.5 text-amber-400" /> NABCEP Certified
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#gallery" className="hover:text-amber-400 transition">Visual Gallery</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">Systems & Services</a></li>
              <li><a href="#estimator" className="hover:text-amber-400 transition">Instant Cost Estimator</a></li>
              <li><a href="#projects" className="hover:text-amber-400 transition">Recent Installations</a></li>
              <li><a href="#compare" className="hover:text-amber-400 transition">Material Comparison</a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#services" className="hover:text-amber-400 transition">Standing Seam Metal</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">Matte-Black Solar Arrays</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">Whole-Home Battery Backup</a></li>
              <li><a href="#financing" className="hover:text-amber-400 transition">$0 Down Financing Plans</a></li>
              <li><a href="#faq" className="hover:text-amber-400 transition">Tax Credits & FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Direct Contact
            </h4>
            <p className="flex items-center gap-2.5 text-sm text-slate-300">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              +1 (512) 555-0198
            </p>
            <p className="flex items-center gap-2.5 text-sm text-slate-300">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              quotes@apexroofsolar.com
            </p>
            <p className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              Austin, TX • San Diego, CA • London • Munich
            </p>
            <p className="text-xs text-slate-500 pt-2">
              Mon – Sat: 8:00 AM – 7:00 PM (Emergency storm response 24/7)
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Apex Roof & Solar. All rights reserved.
          </p>
          <p>
            Demo estimates & rates shown for planning purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}