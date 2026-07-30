import { diagnosis } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function DiagnosisSection() {
  return (
    <SectionWrapper id="diagnosis" title="Diagnosis" icon="🩻">
      {/* CTA */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl p-6 mb-6 shadow-lg">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold">{diagnosis.cta.title}</h3>
            <p className="text-blue-200 text-sm mt-1">{diagnosis.cta.recommendation}</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/20 rounded-lg px-3 py-2 text-center">
              <div className="text-xl font-bold">93%</div>
              <div className="text-xs text-blue-200">Sensitivity</div>
            </div>
            <div className="bg-white/20 rounded-lg px-3 py-2 text-center">
              <div className="text-xl font-bold">100%</div>
              <div className="text-xs text-blue-200">Specificity</div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-2">Key Points</h4>
            <ul className="space-y-1">
              {diagnosis.cta.keyPoints.map((p) => (
                <li key={p} className="text-sm text-blue-100 flex items-start gap-2">
                  <span className="text-blue-300 mt-0.5">▸</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">CTA Protocol</h4>
            <ol className="space-y-2">
              {diagnosis.cta.protocol.map((p, i) => (
                <li key={p} className="text-sm text-blue-100 flex items-start gap-2">
                  <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-blue-400/30">
          <h4 className="font-semibold mb-2">Radiological Predictors of Bowel Necrosis</h4>
          <div className="flex flex-wrap gap-2">
            {diagnosis.cta.necrosisPredictors.map((p) => (
              <span key={p} className="bg-white/15 border border-white/20 rounded-full px-3 py-1 text-sm">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Laboratory */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-2">{diagnosis.laboratory.title}</h3>
        <p className="text-sm text-slate-500 mb-4">{diagnosis.laboratory.recommendation}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          {diagnosis.laboratory.keyPoints.map((p) => (
            <div key={p} className="bg-slate-50 rounded-lg p-3 text-sm text-slate-700 flex items-start gap-2">
              <span className="text-slate-400 mt-0.5">•</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Biomarker Performance</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-2 px-3 font-semibold text-slate-700">Biomarker</th>
                <th className="text-left py-2 px-3 font-semibold text-slate-700">Sensitivity</th>
                <th className="text-left py-2 px-3 font-semibold text-slate-700">Specificity</th>
                <th className="text-left py-2 px-3 font-semibold text-slate-700">Notes</th>
              </tr>
            </thead>
            <tbody>
              {diagnosis.laboratory.biomarkers.map((b) => (
                <tr key={b.name} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-2 px-3 font-medium text-slate-800">{b.name}</td>
                  <td className="py-2 px-3 text-slate-600">{b.sensitivity}</td>
                  <td className="py-2 px-3 text-slate-600">{b.specificity}</td>
                  <td className="py-2 px-3 text-slate-600 text-xs">{b.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Other modalities */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <h3 className="font-semibold text-red-800 mb-2">{diagnosis.plainXray.title}</h3>
          <p className="text-red-700 text-sm mb-2">{diagnosis.plainXray.recommendation}</p>
          <p className="text-slate-600 text-sm">{diagnosis.plainXray.notes}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-semibold text-slate-800 mb-2">Duplex Ultrasound</h3>
          <p className="text-slate-600 text-sm">{diagnosis.other.duplex}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-semibold text-slate-800 mb-2">MRA & Angiography</h3>
          <p className="text-slate-600 text-sm">{diagnosis.other.mra}</p>
          <p className="text-slate-600 text-sm mt-2">{diagnosis.other.angiography}</p>
        </div>
      </div>
    </SectionWrapper>
  );
}