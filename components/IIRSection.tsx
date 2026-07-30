import { ischemiaReperfusion } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function IIRSection() {
  return (
    <SectionWrapper id="iir" title="Ischemia-Reperfusion Injury" icon="⚡">
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-purple-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold">
            44%
          </div>
          <div>
            <h3 className="text-lg font-semibold text-purple-900">{ischemiaReperfusion.title}</h3>
            <p className="text-purple-700 text-sm">Risk rate after arterial AMI revascularization</p>
          </div>
        </div>
        <p className="text-slate-700 leading-relaxed">{ischemiaReperfusion.mechanism}</p>
      </div>

      <h3 className="text-lg font-semibold text-slate-800 mb-4">Key Inflammatory Pathways</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {ischemiaReperfusion.keyPathways.map((p, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <div className="flex items-start gap-3">
              <div className="bg-purple-100 text-purple-700 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                {i + 1}
              </div>
              <p className="text-sm text-slate-700">{p}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5">
        <h3 className="font-semibold text-indigo-800 mb-2">Gut Microbiota & TLR Signaling</h3>
        <p className="text-indigo-900 text-sm leading-relaxed">{ischemiaReperfusion.microbiotaRole}</p>
      </div>
    </SectionWrapper>
  );
}