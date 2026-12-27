import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Terminal, GitBranch, Layers, Wrench, Cpu, BookOpen } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import TechnicalSubnav from '../components/TechnicalSubnav';

export default function TechnicalPage() {
  const { profile, technicalSections, skills, tools, projects, labStats, researchPosts, socialLinks } =
    useSiteData();
  const intro = technicalSections[0];
  const githubProfile = socialLinks.find((l) => l.link_type === 'github_profile');
  const githubRepos = socialLinks.filter((l) => l.link_type === 'github_repo');

  return (
    <div className="tech-grid-bg min-h-[calc(100vh-4rem)]">
      <TechnicalSubnav />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Hero */}
        <section className="space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-red-600/30 bg-red-600/10 font-mono text-xs text-red-400">
            <Terminal className="h-3.5 w-3.5" />
            offensive-security :: {profile.full_name.toLowerCase().replace(/\s+/g, '-')}
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {intro?.title || 'Offensive Security Engineering'}
          </h1>
          <p className="text-lg font-mono text-red-400">
            {intro?.subtitle || 'Minimal. Practical. Built from first principles.'}
          </p>
          <p className="text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
            {intro?.content || profile.short_bio}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/technical/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] text-white font-medium text-sm hover:bg-[#EF4444] transition-colors"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/technical/labs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#27272A] bg-[#121216] text-[#F4F4F5] font-mono text-sm hover:border-red-600/50 transition-colors"
            >
              {labStats.count_label} Labs Overview
            </Link>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Core Skills', value: skills.length, to: '/technical/skills', icon: Cpu },
            { label: 'Security Tools', value: tools.length, to: '/technical/tools', icon: Wrench },
            { label: 'Projects', value: projects.length, to: '/technical/projects', icon: Layers },
            { label: 'Offensive Labs', value: labStats.count_label, to: '/technical/labs', icon: BookOpen }
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.label}
                to={stat.to}
                className="group rounded-xl border border-[#27272A] bg-[#121216]/90 p-5 hover:border-red-600/50 transition-colors"
              >
                <div className="flex items-center justify-between text-[#A1A1AA] mb-3">
                  <Icon className="h-4 w-4 group-hover:text-red-400 transition-colors" />
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 group-hover:text-red-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-mono font-bold text-white">{stat.value}</div>
                <div className="text-xs text-[#A1A1AA] mt-1">{stat.label}</div>
              </Link>
            );
          })}
        </section>

        {/* Featured Builds */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white font-mono">:: featured_projects</h2>
            <Link to="/technical/projects" className="text-xs font-mono text-red-400 hover:underline">
              view all -&gt;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.slice(0, 2).map((project) => (
              <div
                key={project.id || project.slug}
                className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-red-400">{project.category}</span>
                  <span className="text-[#A1A1AA]">{project.status}</span>
                </div>
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{project.short_summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {(project.technologies || []).slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#16161B] border border-[#27272A] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GitHub Integration (Admin-managed) */}
        {(githubProfile || githubRepos.length > 0) && (
          <section className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <GitBranch className="h-5 w-5 text-red-400" />
                <h2 className="text-lg font-semibold text-white font-mono">github_integration</h2>
              </div>
              {githubProfile && (
                <a
                  href={githubProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-red-400 hover:underline"
                >
                  {githubProfile.label || 'GitHub Profile'} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
            {githubRepos.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {githubRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-lg border border-[#27272A] bg-[#08080A] p-4 hover:border-red-600/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm text-white group-hover:text-red-400">
                        {repo.label}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-red-400" />
                    </div>
                    {repo.description && (
                      <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">{repo.description}</p>
                    )}
                  </a>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Approved Research Note */}
        {researchPosts.length > 0 && (
          <section className="flex items-center justify-between rounded-xl border border-[#27272A] bg-[#121216] px-6 py-5">
            <div>
              <p className="font-mono text-xs text-red-400">public_research</p>
              <p className="text-sm text-[#F4F4F5] mt-1">
                {researchPosts.length} approved security research {researchPosts.length === 1 ? 'note' : 'notes'} published.
              </p>
            </div>
            <Link
              to="/technical/research"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-red-400 hover:underline"
            >
              Read -&gt;
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
