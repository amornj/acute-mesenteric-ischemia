import { endovascularTechniques, outcomes } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function EndovascularSection() {
  return (
    <SectionWrapper id="endovascular" title="Endovascular Techniques" icon="🧵">
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-5 mb-6">
        <h3 className="text-lg font-semibold text-emerald-800 mb-2">Endovascular vs Open Surgery</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <div className="text-2xl font-bold text-emerald-600">{outcomes.endovascularVsOpen.endovascularMortality}</div>
            <div className="text-xs text-slate-500">Endovascular 30-day mortality</div>
          </div>
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <div className="text-2xl font-bold text-red-600">{outcomes.endovascularVsOpen.openSurgeryMortality}</div>
            <div className="text-xs text-slate-500">Open surgery 30-day mortality</div>
          </div>
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{outcomes.endovascularVsOpen.technicalSuccess}</div>
            <div className="text-xs text-slate-500">Technical success rate</div>
          </div>
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <div className="text-2xl font-bold text-amber-600">{outcomes.endovascularVsOpen.unplannedSurgeryRate}</div>
            <div className="text-xs text-slate-500">Unplanned surgery rate</div>
          </div>
        </div>
        <p className="text-sm text-slate-600 mt-3">
          5-year survival: <strong>{outcomes.endovascularVsOpen.fiveYearSurvival}</strong> | Bowel resection: <strong>{outcomes.endovascularVsOpen.bowelResectionRate}</strong>
        </p>
      </div>

      <h3 className="text-lg font-semibold text-slate-800 mb-4">Techniques</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {endovascularTechniques.map((t) => (
          <div key={t.technique} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h4 className="font-semibold text-slate-800 mb-3">{t.technique}</h4>
            <div className="space-y-2">
              <div>
                <span className="text-xs font-semibold text-emerald-600 uppercase">✓ Advantages</span>
                <p className="text-sm text-slate-700">{t.advantages}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-red-500 uppercase">⚠ Challenges</span>
                <p className="text-sm text-slate-700">{t.challenges}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">
        <h3 className="font-semibold text-blue-800 mb-2">Hybrid Approach: ROMS</h3>
        <p className="text-sm text-blue-900 leading-relaxed">
          Retrograde Open Mesenteric Stenting (ROMS) combines laparotomy with retrograde endovascular revascularization.
          Advantages include significantly shorter operative time and patency rates of 76–88%, comparable to bypass.
          Particularly useful when necrotic bowel is present and bypass is not feasible. Centers of excellence with hybrid
          operating rooms may provide the best environment for this approach.
        </p>
      </div>
    </SectionWrapper>
  );
}