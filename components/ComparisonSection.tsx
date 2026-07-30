import { approachComparison } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function ComparisonSection() {
  return (
    <SectionWrapper id="comparison" title="When to Choose: Endovascular-First vs ROMS" icon="⚖️">
      <p className="text-slate-600 mb-6 max-w-4xl leading-relaxed">{approachComparison.intro}</p>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {approachComparison.approaches.map((a, i) => {
          const colors = i === 0
            ? { bg: "from-rose-500 to-red-700", light: "bg-rose-50", border: "border-rose-200", text: "text-rose-800", badge: "bg-rose-100 text-rose-700" }
            : { bg: "from-teal-500 to-cyan-700", light: "bg-teal-50", border: "border-teal-200", text: "text-teal-800", badge: "bg-teal-100 text-teal-700" };

          return (
            <div key={i} className={`rounded-xl shadow-sm border-2 ${border(colors.border)} overflow-hidden`}>
              {/* Header */}
              <div className={`bg-gradient-to-r ${colors.bg} px-5 py-4`}>
                <h3 className="text-lg font-bold text-white">{a.name}</h3>
                <p className="text-white/80 text-xs mt-1">Source: {a.source}</p>
              </div>

              <div className="p-5">
                {/* Best for */}
                <div className="mb-4">
                  <h4 className={`text-xs font-semibold uppercase tracking-wide mb-2 ${colors.text}`}>✓ Best For</h4>
                  <ul className="space-y-1.5">
                    {a.bestFor.map((b) => (
                      <li key={b} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Advantages */}
                <div className="mb-4">
                  <h4 className={`text-xs font-semibold uppercase tracking-wide mb-2 ${colors.text}`}>+ Advantages</h4>
                  <ul className="space-y-1.5">
                    {a.advantages.map((ad) => (
                      <li key={ad} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-blue-500 mt-0.5">+</span>
                        <span>{ad}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Disadvantages */}
                <div className="mb-4">
                  <h4 className={`text-xs font-semibold uppercase tracking-wide mb-2 ${colors.text}`}>− Disadvantages</h4>
                  <ul className="space-y-1.5">
                    {a.disadvantages.map((d) => (
                      <li key={d} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-amber-500 mt-0.5">−</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key metric */}
                <div className={`${colors.light} rounded-lg p-3 border ${colors.border}`}>
                  <div className="text-xs font-semibold text-slate-500 uppercase mb-1">Key Metric</div>
                  <div className={`text-sm font-semibold ${colors.text}`}>{a.keyMetric}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Decision guide */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="text-4xl flex-shrink-0">🧭</div>
          <div>
            <h3 className="text-lg font-bold mb-2">Clinical Decision Guide</h3>
            <p className="text-indigo-100 leading-relaxed">{approachComparison.decisionGuide}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function border(color: string) {
  return color;
}