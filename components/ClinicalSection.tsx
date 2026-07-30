import { clinicalPresentation } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function ClinicalSection() {
  return (
    <SectionWrapper id="clinical" title="Clinical Presentation" icon="🩺">
      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-5 mb-6">
        <h3 className="text-lg font-semibold text-amber-800 mb-2">⚠️ Cardinal Feature</h3>
        <p className="text-amber-900 text-lg leading-relaxed">{clinicalPresentation.cardinalFeature}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Symptom Frequency</h3>
          <div className="space-y-3">
            {clinicalPresentation.symptoms.map((s) => (
              <div key={s.symptom} className="flex items-center gap-4">
                <div className="w-40 text-sm text-slate-700">{s.symptom}</div>
                <div className="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-red-400 to-red-600 h-full rounded-full flex items-center justify-end pr-2"
                    style={{ width: s.frequency.replace(/[^0-9]/g, "").split("–").pop() + "%" }}
                  >
                    <span className="text-xs text-white font-semibold">{s.frequency}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Classic Triad</h3>
            <p className="text-slate-700">{clinicalPresentation.triad}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Evolving Presentation</h3>
            <p className="text-slate-700 text-sm leading-relaxed">{clinicalPresentation.evolvingPresentation}</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Peritonitis = Necrosis</h3>
            <p className="text-red-700 text-sm leading-relaxed">{clinicalPresentation.peritonitisSign}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">COVID-19 Association</h3>
          <p className="text-blue-900 text-sm leading-relaxed">{clinicalPresentation.covid19}</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-purple-800 mb-2">NOMI in ICU Patients</h3>
          <p className="text-purple-900 text-sm leading-relaxed">{clinicalPresentation.nomiPresentation}</p>
        </div>
      </div>
    </SectionWrapper>
  );
}