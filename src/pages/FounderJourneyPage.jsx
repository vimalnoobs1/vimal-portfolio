import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { FounderSubnav } from './FounderPage';

export default function FounderJourneyPage() {
  const { founderSections, profile } = useSiteData();
  const journeySteps = founderSections.filter(
    (s) => s.section_type === 'journey' || s.section_type === 'milestone'
  );

  return (
    <div className="bg-[#08080A] text-[#F4F4F5]">
      <FounderSubnav />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <header className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-red-400">
            // EXECUTION_LOG
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            From Education to Entrepreneurship
          </h1>
          <p className="text-base font-mono text-[#A1A1AA] max-w-2xl">{profile.tagline}</p>
        </header>

        <div className="relative border-l-2 border-[#27272A] pl-6 sm:pl-10 space-y-10">
          {journeySteps.map((step, index) => (
            <article key={step.id} className="relative">
              <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 h-4 w-4 rounded-full bg-[#DC2626] ring-4 ring-[#08080A]" />
              <div className="rounded-2xl border border-[#27272A] bg-[#121216] p-6 sm:p-8 hover:border-red-600/40 transition-colors">
                <span className="inline-block text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
                  {step.step_label || `Phase 0${index + 1}`}
                </span>
                <h2 className="text-xl font-bold text-white">{step.title}</h2>
                {step.subtitle && (
                  <p className="text-sm font-mono text-red-400 mt-1">{step.subtitle}</p>
                )}
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mt-4 whitespace-pre-line">
                  {step.content}
                </p>
                {step.image_url && (
                  <img
                    src={step.image_url}
                    alt={step.title}
                    className="mt-5 rounded-xl border border-[#27272A] w-full max-h-80 object-cover"
                  />
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap gap-4">
          <Link
            to="/founder/company"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] text-white font-mono text-sm font-semibold hover:bg-[#EF4444] transition-colors"
          >
            ./ev_cyber_academy <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/technical"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#27272A] bg-[#121216] text-[#F4F4F5] font-mono text-sm font-medium hover:border-red-600/50 hover:text-red-400 transition-colors"
          >
            ./technical_profile
          </Link>
        </div>
      </div>
    </div>
  );
}
