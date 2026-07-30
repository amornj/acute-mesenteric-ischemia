import { anatomy } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function AnatomySection() {
  return (
    <SectionWrapper id="anatomy" title="Vascular Anatomy & Physiology" icon="🫀">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-3">Blood Supply</h3>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">{anatomy.bloodSupply}</p>
          <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">Collateral Networks</h4>
          <ul className="space-y-2">
            {anatomy.collaterals.map((c) => (
              <li key={c} className="text-sm text-slate-700 flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">→</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-5">
            <h3 className="font-semibold text-red-800 mb-2">Ischemia Tolerance</h3>
            <p className="text-red-900 text-sm leading-relaxed">{anatomy.tolerance}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Stenosis & Collateral Compensation</h3>
            <p className="text-slate-700 text-sm leading-relaxed">{anatomy.stenosisThreshold}</p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
            <h3 className="font-semibold text-amber-800 mb-2">Segmental Vulnerability</h3>
            <p className="text-amber-900 text-sm leading-relaxed">{anatomy.vulnerability}</p>
            <p className="text-amber-900 text-sm leading-relaxed mt-2">{anatomy.colonicResistance}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}