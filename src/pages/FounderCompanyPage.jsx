import { Link } from 'react-router-dom';
import { Building2, Compass, Target, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { FounderSubnav } from './FounderPage';

export default function FounderCompanyPage() {
  const { company } = useSiteData();
  const initiatives = Array.isArray(company.initiatives) ? company.initiatives : [];

  return (
    <div className="bg-[#08080A] text-[#F4F4F5]">
      <FounderSubnav />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Company Header — strictly NO start or registration date */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-600/10 border border-red-600/30 text-xs font-mono text-red-400">
            <Building2 className="h-3.5 w-3.5" />
            {company.positioning}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {company.name}
          </h1>
          <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-3xl">
            {company.summary}
          </p>
        </header>

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-red-600/40 bg-[#121216] p-8 space-y-4 hacker-glow">
            <div className="h-10 w-10 rounded-lg bg-red-600/15 border border-red-600/30 flex items-center justify-center">
              <Compass className="h-5 w-5 text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-white font-mono">// VISION</h2>
            <p className="text-slate-200 leading-relaxed">“{company.vision}”</p>
          </div>

          <div className="rounded-2xl border border-[#27272A] bg-[#121216] p-8 space-y-4">
            <div className="h-10 w-10 rounded-lg bg-red-600/10 border border-red-600/30 flex items-center justify-center">
              <Target className="h-5 w-5 text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-white font-mono">// MISSION</h2>
            <p className="text-[#A1A1AA] leading-relaxed">{company.mission}</p>
          </div>
        </section>

        {/* Key Initiatives */}
        {initiatives.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-white">Core Initiatives</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {initiatives.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#27272A] bg-[#121216] p-6 hover:border-red-600/40 transition-colors"
                >
                  <span className="text-xs font-mono text-red-400">0{idx + 1}</span>
                  <h3 className="text-base font-semibold text-white mt-2 mb-2">{item.title}</h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="rounded-2xl border border-[#27272A] bg-[#121216] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Explore our practical builds</h3>
            <p className="text-sm text-[#A1A1AA] mt-1">
              See Operation EV Bank and our 50+ offensive security labs overview.
            </p>
          </div>
          <Link
            to="/technical/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] text-white font-mono text-sm font-semibold hover:bg-[#EF4444] transition-colors shrink-0"
          >
            ./view_projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
