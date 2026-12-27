import { Link, NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export function FounderSubnav() {
  const links = [
    { label: 'overview', to: '/founder', end: true },
    { label: 'journey', to: '/founder/journey' },
    { label: 'education', to: '/founder/education' },
    { label: 'ev_cyber_academy', to: '/founder/company' }
  ];
  return (
    <div className="border-b border-[#27272A] bg-[#0D0D11]/90 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-2.5">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `whitespace-nowrap px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                isActive
                  ? 'bg-red-600/15 text-red-400 border border-red-600/30'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#16161B] border border-transparent'
              }`
            }
          >
            ./{link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default function FounderPage() {
  const { profile, founderSections, company } = useSiteData();
  const overviewSections = founderSections.filter(
    (s) => s.section_type === 'overview' || s.section_type === 'philosophy'
  );
  const journeyPreview = founderSections.filter((s) => s.section_type === 'journey').slice(0, 3);

  return (
    <div className="bg-[#08080A] text-[#F4F4F5]">
      <FounderSubnav />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Header */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-8 space-y-5">
            <p className="text-xs font-mono uppercase tracking-wider text-red-400">
              // FOUNDER_PROFILE
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              About {profile.full_name}
            </h1>
            <p className="text-sm sm:text-base font-mono text-red-400">{profile.headline}</p>
            <p className="text-base text-[#A1A1AA] leading-relaxed whitespace-pre-line">
              {profile.full_bio || profile.short_bio}
            </p>
            <p className="text-sm font-mono text-slate-200 border-l-2 border-[#DC2626] pl-4 py-1 bg-[#121216] rounded-r-md">
              {profile.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#27272A] bg-[#121216] hacker-glow">
              {profile.photo_url ? (
                <img src={profile.photo_url} alt={profile.full_name} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#16161B] to-[#08080A] text-white p-6 flex flex-col justify-between font-mono">
                  <span className="text-xs text-red-400">[ FOUNDER // UID:001 ]</span>
                  <div>
                    <p className="text-3xl font-bold tracking-tight text-white">{profile.full_name}</p>
                    <p className="text-xs text-red-400 mt-1">{company.name}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Overview Sections */}
        {overviewSections.length > 0 && (
          <section className="grid grid-cols-1 gap-6">
            {overviewSections.map((sec) => (
              <div key={sec.id} className="rounded-2xl border border-[#27272A] bg-[#121216] p-8">
                {sec.subtitle && (
                  <p className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
                    // {sec.subtitle}
                  </p>
                )}
                <h2 className="text-xl font-bold text-white mb-3">{sec.title}</h2>
                <p className="text-[#A1A1AA] leading-relaxed whitespace-pre-line">{sec.content}</p>
              </div>
            ))}
          </section>
        )}

        {/* Journey Preview */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Education to Entrepreneurship
              </h2>
              <p className="text-sm text-[#A1A1AA] mt-1">
                A practice-driven progression built through execution.
              </p>
            </div>
            <Link
              to="/founder/journey"
              className="inline-flex items-center gap-1 text-sm font-mono font-medium text-red-400 hover:text-red-300"
            >
              ./full_journey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {journeyPreview.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#27272A] bg-[#121216] p-6 hover:border-red-600/40 transition-colors"
              >
                {item.step_label && (
                  <span className="inline-block text-xs font-mono text-red-400 mb-2">
                    {item.step_label}
                  </span>
                )}
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
