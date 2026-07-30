import { romsData } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function RomSection() {
  return (
    <SectionWrapper id="roms" title="Hybrid Approach: ROMS" icon="🔧">
      {/* Banner */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-800 text-white rounded-xl p-6 mb-6 shadow-lg">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h3 className="text-2xl font-bold mb-1">{romsData.title}</h3>
            <p className="text-teal-200 text-sm">{romsData.source}</p>
          </div>
          <div className="bg-white/20 rounded-lg px-4 py-2 text-center">
            <div className="text-3xl font-bold">92.9%</div>
            <div className="text-xs text-teal-200">technical success</div>
          </div>
        </div>
      </div>

      {/* Approach tag */}
      <div className="flex items-center gap-2 mb-4">
        <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
          {romsData.approach}
        </span>
      </div>

      {/* Scenario */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Clinical Scenario</h3>
        <p className="text-slate-700 leading-relaxed">{romsData.scenario}</p>
        <div className="mt-4 bg-teal-50 border-l-4 border-teal-500 rounded-r-lg p-4">
          <p className="text-teal-900 font-medium">{romsData.keyDecision}</p>
        </div>
      </div>

      {/* Procedure timeline */}
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Procedure Timeline</h3>
      <div className="relative mb-6">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-300 to-slate-200 hidden sm:block" />
        <div className="space-y-3">
          {romsData.procedure.map((p, i) => (
            <div key={i} className="relative sm:pl-12">
              <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center text-white text-sm font-bold shadow-md hidden sm:flex">
                {i + 1}
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-slate-800">{p.step}</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key insights */}
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Key Clinical Insights</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {romsData.insights.map((ins, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-start gap-3 mb-2">
              <div className="bg-teal-100 text-teal-700 rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold flex-shrink-0">
                {i + 1}
              </div>
              <h4 className="font-semibold text-slate-800 pt-0.5">{ins.title}</h4>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed pl-10">{ins.text}</p>
          </div>
        ))}
      </div>

      {/* Literature review stats */}
      <div className="bg-slate-800 text-white rounded-xl p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Literature Review: 6 Studies, 210 Patients</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatBox label="Technical Success (SMA)" value={romsData.literatureReview.technicalSuccessSMA} />
          <StatBox label="Technical Success (Celiac+SMA)" value={romsData.literatureReview.technicalSuccessCeliacSMA} />
          <StatBox label="30-day Mortality (AMI)" value={romsData.literatureReview.mortalityAMI} />
          <StatBox label="1-year Survival" value={romsData.literatureReview.oneYearSurvival} />
          <StatBox label="Conversion to Bypass" value={romsData.literatureReview.conversionToBypassSMA} />
          <StatBox label="1-year Primary Patency" value={romsData.literatureReview.primaryPatency1Year} />
          <StatBox label="30-day Mortality (SMA only)" value={romsData.literatureReview.mortality30DaySMA} />
          <StatBox label="Total Patients" value={String(romsData.literatureReview.totalPatients)} />
        </div>
      </div>

      {/* Outcome */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-emerald-800 mb-2">✓ Outcome</h3>
        <p className="text-emerald-900 leading-relaxed">{romsData.outcome}</p>
      </div>

      {/* Protocol details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-100 rounded-lg p-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Device</div>
          <div className="text-sm font-medium text-slate-800">{romsData.protocol.device}</div>
        </div>
        <div className="bg-slate-100 rounded-lg p-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Access Route</div>
          <div className="text-sm font-medium text-slate-800">{romsData.protocol.access}</div>
        </div>
        <div className="bg-slate-100 rounded-lg p-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Anticoagulation</div>
          <div className="text-sm font-medium text-slate-800">{romsData.protocol.anticoagulation}</div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/10 rounded-lg p-3 text-center">
      <div className="text-xl font-bold text-white">{value}</div>
      <div className="text-xs text-slate-400 mt-1">{label}</div>
    </div>
  );
}