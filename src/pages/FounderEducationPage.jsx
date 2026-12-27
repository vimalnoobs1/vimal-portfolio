import { GraduationCap, MapPin } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { FounderSubnav } from './FounderPage';

export default function FounderEducationPage() {
  const { education } = useSiteData();

  return (
    <div className="bg-[#08080A] text-[#F4F4F5]">
      <FounderSubnav />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <header className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-red-400">
            // ACADEMIC_AND_SELF_LEARNING
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education
          </h1>
          <p className="text-base text-[#A1A1AA] max-w-2xl">
            Combining formal education with rigorous, self-directed practice in offensive security and application development.
          </p>
        </header>

        <div className="space-y-5">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-[#27272A] bg-[#121216] p-7 hover:border-red-600/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-red-600/10 border border-red-600/30 text-red-400 flex items-center justify-center shrink-0">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-white">{edu.degree}</h2>
                    {edu.period && (
                      <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#16161B] border border-[#27272A] text-red-400">
                        {edu.period}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-red-400">{edu.institution}</p>
                  {edu.field_of_study && (
                    <p className="text-xs font-mono text-[#A1A1AA]">{edu.field_of_study}</p>
                  )}
                  {edu.description && (
                    <p className="text-sm text-[#A1A1AA] leading-relaxed pt-2 whitespace-pre-line">
                      {edu.description}
                    </p>
                  )}
                  {edu.location && (
                    <div className="inline-flex items-center gap-1 text-xs font-mono text-[#A1A1AA] pt-2">
                      <MapPin className="h-3.5 w-3.5 text-red-400" /> {edu.location}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
