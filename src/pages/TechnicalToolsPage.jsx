import { Wrench, ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import TechnicalSubnav from '../components/TechnicalSubnav';

export default function TechnicalToolsPage() {
  const { tools } = useSiteData();

  return (
    <div className="tech-grid-bg min-h-[calc(100vh-4rem)]">
      <TechnicalSubnav />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-red-400">
            <Wrench className="h-3.5 w-3.5" /> ./tools
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Security Tooling
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
            Primary offensive security and network analysis tools used inside controlled testing environments and lab builds.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className="rounded-xl border border-[#27272A] bg-[#121216] p-6 flex flex-col justify-between hover:border-red-600/40 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h2 className="text-base font-mono font-semibold text-white">{tool.name}</h2>
                  {tool.official_url && (
                    <a
                      href={tool.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A1A1AA] hover:text-red-400"
                      aria-label={`Visit ${tool.name}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <p className="text-[11px] font-mono text-red-400 uppercase tracking-wider mb-3">
                  {tool.category}
                </p>
                {tool.description && (
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{tool.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
