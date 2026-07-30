export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-red-900 to-rose-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-red-500/30 border border-red-400/30 rounded-full text-sm font-medium">
            Emergency Surgery
          </span>
          <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm font-medium">
            Clinical Reference
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          Acute Mesenteric Ischemia
        </h1>
        <p className="text-lg sm:text-xl text-red-100 max-w-3xl mb-6">
          A life-threatening vascular emergency requiring rapid diagnosis and intervention.
          Mortality exceeds 50% when untreated. Every 6 hours of delay doubles mortality.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
            <div className="text-3xl font-bold text-white">0.09–0.2%</div>
            <div className="text-sm text-red-200">of acute surgical admissions</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
            <div className="text-3xl font-bold text-white">50–70%</div>
            <div className="text-sm text-red-200">mortality if untreated</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
            <div className="text-3xl font-bold text-white">0–10%</div>
            <div className="text-sm text-red-200">mortality with prompt revascularization</div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#overview" className="px-6 py-3 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors">
            Explore Guide →
          </a>
          <a href="#management" className="px-6 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
            Management Pathway
          </a>
        </div>
      </div>
    </section>
  );
}