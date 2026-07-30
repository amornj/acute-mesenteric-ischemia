import { outcomes } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function OutcomesSection() {
  return (
    <SectionWrapper id="outcomes" title="Outcomes & Long-term Care" icon="📈">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">NOMI Outcomes</h3>
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-slate-500">Mortality (surgical):</span>
              <span className="text-lg font-bold text-red-600 ml-2">{outcomes.nomiOutcomes.mortality}</span>
            </div>
            <p className="text-sm text-slate-700">{outcomes.nomiOutcomes.vasodilatorBenefit}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Surveillance & Anticoagulation</h3>
          <div className="space-y-2 text-sm text-slate-700">
            <p><span className="font-medium">Imaging:</span> {outcomes.surveillance.imaging}</p>
            <p><span className="font-medium">Anticoagulation:</span> {outcomes.surveillance.anticoagulation}</p>
            <p><span className="font-medium">Restenosis risk:</span> {outcomes.surveillance.restenosisRisk}</p>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-amber-800 mb-4">Short Bowel Syndrome Management</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-700"><span className="font-medium">Prevalence:</span> {outcomes.shortBowelSyndrome.prevalence}</p>
            <p className="text-slate-700 mt-2"><span className="font-medium">Management:</span> {outcomes.shortBowelSyndrome.management}</p>
          </div>
          <div>
            <p className="text-slate-700"><span className="font-medium">Restoration:</span> {outcomes.shortBowelSyndrome.restorationSurgery}</p>
            <p className="text-slate-700 mt-2"><span className="font-medium">Transplantation:</span> {outcomes.shortBowelSyndrome.transplantation}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-slate-800 text-white rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-3">Palliative Considerations</h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          In cases of massive gut necrosis, careful assessment of comorbidities and advanced directives is essential.
          The MGH group observed an increase in "comfort measures only" status from 50% to 70% prior to surgical
          intervention over 25 years. Shared decision-making with patient and family is essential — surgery may not
          be the best solution in elderly frail patients unable to tolerate long-term parenteral nutrition.
        </p>
      </div>
    </SectionWrapper>
  );
}