import { management } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function ManagementSection() {
  return (
    <SectionWrapper id="management" title="Management Pathway" icon="🏥">
      <p className="text-slate-600 mb-6 max-w-4xl">
        Evidence-based recommendations from WSES and ESTES guidelines, organized as a sequential management pathway. Each recommendation includes a GRADE evidence level.
      </p>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-300 via-slate-300 to-slate-200 hidden sm:block" />

        <div className="space-y-4">
          {management.map((m) => (
            <div key={m.number} className="relative sm:pl-16">
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center text-white shadow-md hidden sm:flex">
                <span className="text-lg">{m.icon}</span>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="sm:hidden text-2xl">{m.icon}</span>
                    <h3 className="text-lg font-semibold text-slate-800">
                      <span className="text-red-600 mr-2">{m.number}.</span>
                      {m.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-full whitespace-nowrap">
                    {m.grade}
                  </span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">{m.recommendation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}