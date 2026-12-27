import { Cpu } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import TechnicalSubnav from '../components/TechnicalSubnav';

export default function TechnicalSkillsPage() {
  const { skills } = useSiteData();

  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Offensive Security';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <div className="tech-grid-bg min-h-[calc(100vh-4rem)]">
      <TechnicalSubnav />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-red-400">
            <Cpu className="h-3.5 w-3.5" /> ./skills
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Offensive Security Skills
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
            Focused core competencies built through hands-on experimentation, lab engineering, and practical security testing.
          </p>
        </header>

        <div className="space-y-10">
          {Object.entries(grouped).map(([category, items]) => (
            <section key={category} className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA] border-b border-[#27272A] pb-2">
                // {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((skill) => (
                  <div
                    key={skill.id}
                    className="rounded-xl border border-[#27272A] bg-[#121216] p-6 hover:border-red-600/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-semibold text-white">{skill.name}</h3>
                      {skill.proficiency && (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-red-600/10 border border-red-600/30 text-red-400">
                          {skill.proficiency}
                        </span>
                      )}
                    </div>
                    {skill.description && (
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">{skill.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
