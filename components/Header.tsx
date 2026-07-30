import { useState } from "react";

interface HeaderProps {
  sections: { id: string; label: string }[];
  activeSection: string;
}

export default function Header({ sections, activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center text-white font-bold text-xl">
              ⚕️
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 leading-tight">
                Acute Mesenteric Ischemia
              </h1>
              <p className="text-xs text-slate-500 leading-tight">
                Clinical Reference Guide
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeSection === s.id
                    ? "bg-red-50 text-red-700"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="lg:hidden pb-4 flex flex-col gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  activeSection === s.id
                    ? "bg-red-50 text-red-700"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}