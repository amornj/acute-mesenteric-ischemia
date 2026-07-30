import { articles } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function ReferencesSection() {
  return (
    <SectionWrapper id="references" title="Source Articles" icon="📚">
      <div className="space-y-6">
        {articles.map((a, i) => (
          <div key={a.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="flex">
              <div className="bg-gradient-to-br from-slate-700 to-slate-900 text-white p-6 flex flex-col items-center justify-center min-w-[80px]">
                <span className="text-3xl font-bold">{i + 1}</span>
              </div>
              <div className="p-6 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    {a.type}
                  </span>
                  <span className="text-xs text-slate-500">{a.journal} • {a.year}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">{a.title}</h3>
                <p className="text-sm text-slate-600 mb-3">{a.authors}</p>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">{a.summary}</p>
                <a
                  href={a.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1"
                >
                  View Article
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}