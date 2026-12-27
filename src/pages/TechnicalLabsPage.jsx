import { FlaskConical, Check } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import TechnicalSubnav from '../components/TechnicalSubnav';

export default function TechnicalLabsPage() {
  const { labStats } = useSiteData();
  const focusAreas = Array.isArray(labStats.focus_areas) ? labStats.focus_areas : [];

  return (
    <div className="tech-grid-bg min-h-[calc(100vh-4rem)]">
      <TechnicalSubnav />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-red-400">
            <FlaskConical className="h-3.5 w-3.5" /> ./labs
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {labStats.title}
          </h1>
        </header>

        <section className="rounded-2xl border border-red-600/30 bg-[#121216] p-8 sm:p-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="text-6xl sm:text-7xl font-mono font-bold tracking-tight text-red-400">
              {labStats.count_label}
            </div>
            <div className="pb-2 text-sm font-mono text-[#A1A1AA] uppercase tracking-wider">
              Practical Offensive Security Labs
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            {labStats.short_description}
          </p>

          {labStats.details && (
            <p className="text-sm text-[#A1A1AA] leading-relaxed whitespace-pre-line">
              {labStats.details}
            </p>
          )}

          {focusAreas.length > 0 && (
            <div className="pt-4 border-t border-[#27272A] space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                Primary Focus Areas
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {focusAreas.map((area, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-lg border border-[#27272A] bg-[#08080A] px-4 py-3 text-sm text-slate-200"
                  >
                    <Check className="h-4 w-4 text-red-400 shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
