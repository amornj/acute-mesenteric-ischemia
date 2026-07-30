export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-8 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">Acute Mesenteric Ischemia — Clinical Reference</p>
            <p className="text-xs text-slate-400 mt-1">
              Based on WSES 2022 Guidelines, ESTES 2016 Guidelines, and Gastroenterology Report 2025
            </p>
          </div>
          <div className="text-xs text-slate-400 text-center sm:text-right">
            <p>For educational purposes only. Not a substitute for clinical judgment.</p>
            <p className="mt-1">Built by Dr. Amornj • {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}