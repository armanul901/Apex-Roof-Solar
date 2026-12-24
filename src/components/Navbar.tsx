import { useState } from "react";
import { Menu, X, Sun } from "lucide-react";

interface NavbarProps {
  onOpenQuote: () => void;
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Gallery", href: "#gallery" },
    { label: "Estimator", href: "#estimator" },
    { label: "Projects", href: "#projects" },
    { label: "Reviews", href: "#reviews" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#faf9f6]/90 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center">
            <Sun className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-xl font-semibold tracking-tight text-slate-950">
              Apex Roof & Solar
            </span>
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
              US & EU Energy Systems
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          {links.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-slate-950 transition">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenQuote}
            className="px-5 py-2.5 rounded-full bg-slate-950 text-white text-sm font-medium hover:bg-amber-400 hover:text-slate-950 transition"
          >
            Get a Quote
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-slate-200"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-sm font-medium text-slate-700"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onOpenQuote();
            }}
            className="w-full mt-2 py-3 rounded-full bg-slate-950 text-white text-sm font-medium"
          >
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
}