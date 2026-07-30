import { etiologies } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function EtiologySection() {
  const colors = [
    "from-blue-500 to-blue-700",
    "from-purple-500 to-purple-700",
    "from-amber-500 to-amber-700",
    "from-emerald-500 to-emerald-700",
  ];

  return (
    <SectionWrapper id="etiology" title="Etiology & Classification" icon="🔬">
      <p className="text-slate-600 mb-6 max-w-4xl">
        AMI comprises four distinct pathophysiological categories, each with unique mechanisms, risk factors, and clinical presentations. Understanding the etiology guides both diagnostic approach and treatment strategy.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {etiologies.map((et, i) => (
          <div key={et.type} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className={`bg-gradient-to-r ${colors[i]} px-5 py-3`}>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">{et.type}</h3>
                <span className="text-2xl font-bold text-white/80">{et.percentage}</span>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">{et.mechanism}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Risk Factors</h4>
                  <ul className="space-y-1">
                    {et.riskFactors.map((rf) => (
                      <li key={rf} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-slate-400 mt-0.5">•</span>
                        <span>{rf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Clinical Onset</h4>
                  <p className="text-sm text-slate-700 mb-3">{et.clinicalOnset}</p>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Vascular Involvement</h4>
                  <p className="text-sm text-slate-700">{et.vascularInvolvement}</p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Trend: </span>
                <span className="text-sm text-slate-700">{et.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}