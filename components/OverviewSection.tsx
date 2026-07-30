import { overview } from "@/data/amiData";
import SectionWrapper from "@/components/SectionWrapper";

export default function OverviewSection() {
  return (
    <SectionWrapper id="overview" title="Overview" icon="📊">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-3">Definition</h3>
          <p className="text-slate-600 leading-relaxed">{overview.definition}</p>
        </div>
        <div className="bg-red-50 rounded-xl shadow-sm border border-red-200 p-6">
          <h3 className="text-lg font-semibold text-red-800 mb-3">⚠️ Key Message</h3>
          <p className="text-red-700 leading-relaxed font-medium">{overview.keyMessage}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Incidence" value={overview.incidence} color="blue" />
        <StatCard label="Mortality" value={overview.mortality} color="red" />
        <StatCard label="Age Trend" value={overview.ageTrend} color="amber" />
      </div>
    </SectionWrapper>
  );
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  const colors: Record<string, string> = {
    blue: "bg-blue-50 border-blue-200 text-blue-800",
    red: "bg-red-50 border-red-200 text-red-800",
    amber: "bg-amber-50 border-amber-200 text-amber-800",
  };
  return (
    <div className={`rounded-xl shadow-sm border p-5 ${colors[color]}`}>
      <div className="text-sm font-medium opacity-70 mb-1">{label}</div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  );
}