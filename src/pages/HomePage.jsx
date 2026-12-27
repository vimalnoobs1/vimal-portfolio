import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Terminal,
  Briefcase,
  Building2,
  Layers,
  Mail,
  ChevronRight,
  ShieldAlert,
  Cpu,
  FlaskConical
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function HomePage() {
  const {
    profile,
    company,
    projects,
    labStats,
    researchPosts,
    skills,
    tools,
    activeTemplate
  } = useSiteData();
  const featuredProjects = projects.filter((p) => p.is_featured).slice(0, 2);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 2);
  const researchHighlight =
    researchPosts.find((p) => p.metric_label) || researchPosts[0] || null;
  const variant = activeTemplate?.layoutVariant || 'default';

  const portraitCard = (
    <div className="relative mx-auto max-w-sm lg:max-w-none cyber-card-red overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b tpl-border tpl-bg-alt">
        <span className="text-[11px] font-mono tpl-text-muted tracking-wider uppercase">
          Identity // {profile.full_name}
        </span>
        <span className="text-[10px] font-mono tpl-text-accent">VERIFIED</span>
      </div>

      <div className="aspect-[4/5] tpl-bg-alt relative overflow-hidden">
        {profile.photo_url ? (
          <img
            src={profile.photo_url}
            alt={profile.full_name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full flex flex-col justify-between p-8 text-white">
            <div className="flex items-center justify-between text-xs font-mono tpl-text-accent">
              <span>PROFILE // 01</span>
              <span className="tpl-text-muted">VR</span>
            </div>

            <div className="space-y-4">
              <div className="text-6xl font-bold tracking-tighter text-white">
                VR<span className="tpl-text-accent">.</span>
              </div>
              <div className="h-px w-14" style={{ backgroundColor: 'var(--accent)' }} />
              <p className="text-sm tpl-text-muted leading-relaxed">
                Self-learned. Practice-driven. Building through work.
              </p>
            </div>

            <div className="text-[11px] font-mono tpl-text-muted border-t tpl-border pt-3">
              Upload founder portrait in Admin → Founder / Settings
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-3 border-t tpl-border tpl-bg-alt flex items-center justify-between text-xs font-mono">
        <span className="text-white">{profile.full_name}</span>
        <span className="tpl-text-accent">{company.short_name}</span>
      </div>
    </div>
  );

  // Structural Variant: Split Dossier (fixed left identity sidebar + scrolling content feed)
  if (variant === 'split') {
    return (
      <div className="tpl-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {portraitCard}
            <div className="cyber-card p-6 space-y-4">
              <h1 className="text-2xl font-bold text-white">{profile.full_name}</h1>
              <p className="text-xs font-mono tpl-text-accent">{profile.role_primary}</p>
              <p className="text-xs tpl-text-muted leading-relaxed">{profile.tagline}</p>
              <div className="flex flex-col gap-2 pt-2">
                <Link to="/technical" className="tpl-btn-accent px-4 py-2 text-xs font-semibold text-center">
                  Technical Profile
                </Link>
                <Link to="/contact" className="tpl-btn-ghost px-4 py-2 text-xs font-medium text-center">
                  Contact
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-8">
            <div className="cyber-card p-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded text-[11px] font-mono tpl-badge-accent">
                Dossier // Overview
              </span>
              <h2 className="text-3xl font-bold text-white">{profile.role_secondary}</h2>
              <p className="text-base tpl-text-muted leading-relaxed">{profile.short_bio}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="cyber-card p-7 space-y-3">
                <span className="text-[11px] font-mono uppercase tpl-text-muted">Practical Labs</span>
                <div className="font-mono text-5xl font-bold text-white">{labStats.count_label}</div>
                <p className="text-sm font-semibold text-white">{labStats.title}</p>
                <p className="text-xs tpl-text-muted leading-relaxed">{labStats.short_description}</p>
              </div>

              <div className="cyber-card-red p-7 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tpl-text-accent">
                  <ShieldAlert className="h-3.5 w-3.5" /> Security Research
                </span>
                <div className="font-mono text-5xl font-bold tpl-text-accent">
                  {researchHighlight?.metric_label || '800+'}
                </div>
                <p className="text-sm font-semibold text-white">
                  {researchHighlight?.title || "College Students' Images Breach / Exposure Finding"}
                </p>
                <p className="text-xs tpl-text-muted leading-relaxed">
                  {researchHighlight?.summary}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Featured Projects</h2>
              {displayProjects.map((project) => (
                <div key={project.id || project.slug} className="cyber-card p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="tpl-text-accent">{project.category}</span>
                    <span className="tpl-text-muted">{project.status}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="text-sm tpl-text-muted">{project.short_summary}</p>
                </div>
              ))}
            </div>

            <div className="cyber-card p-8 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider tpl-text-accent">{company.name}</div>
              <blockquote className="text-base text-white border-l-2 pl-4" style={{ borderColor: 'var(--accent)' }}>
                “{company.vision}”
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tpl-bg">
      {/* Hero Section */}
      <section className="tech-grid-bg border-b tpl-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className={`${variant === 'editorial' ? 'lg:col-span-12 max-w-4xl' : 'lg:col-span-7'} space-y-6 animate-fade-in`}>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs font-mono tpl-badge-accent">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-bright)' }} />
                <span>OFFENSIVE SECURITY // FOUNDER</span>
              </div>

              <div className="space-y-3">
                <h1 className={`${variant === 'brutalist' ? 'text-5xl sm:text-7xl uppercase' : variant === 'editorial' ? 'text-5xl sm:text-6xl' : 'text-4xl sm:text-5xl lg:text-6xl'} font-bold tracking-tight text-white`}>
                  {profile.full_name}
                </h1>
                <p className="text-base sm:text-lg font-medium text-white leading-snug">
                  {profile.role_primary}
                  <span className="mx-2.5 tpl-text-accent">/</span>
                  <span className="tpl-text-muted">{profile.role_secondary}</span>
                </p>
              </div>

              <p className="text-base sm:text-lg tpl-text-muted leading-relaxed max-w-2xl">
                {profile.short_bio}
              </p>

              <p
                className="text-sm font-mono text-zinc-200 border-l-2 pl-4 py-1"
                style={{ borderColor: 'var(--accent)' }}
              >
                {profile.tagline}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/technical"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold tpl-btn-accent"
                >
                  <Terminal className="h-4 w-4" /> Technical Profile
                </Link>
                <Link
                  to="/founder"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium tpl-btn-ghost"
                >
                  Founder Profile <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium tpl-text-muted hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" /> Contact
                </Link>
              </div>
            </div>

            {variant !== 'editorial' && (
              <div className="lg:col-span-5">{portraitCard}</div>
            )}
          </div>
        </div>
      </section>

      {/* Key Highlights: 50+ Offensive Labs + 800+ Security Research Finding */}
      <section className="border-b tpl-border tpl-bg-alt">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className={`grid grid-cols-1 ${variant === 'command' ? 'lg:grid-cols-4' : 'lg:grid-cols-2'} gap-6`}>
            {/* 50+ Offensive Security Labs Created */}
            <div className={`${variant === 'command' ? 'lg:col-span-2' : ''} cyber-card p-8 flex flex-col justify-between gap-6`}>
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded border tpl-border font-mono text-[11px] uppercase tracking-wider tpl-text-muted">
                  <FlaskConical className="h-3.5 w-3.5 tpl-text-accent" />
                  Practical Labs
                </div>
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight text-white">
                    {labStats.count_label}
                  </span>
                  <span className="text-base font-semibold text-zinc-200">
                    {labStats.title}
                  </span>
                </div>
                <p className="text-sm tpl-text-muted leading-relaxed">
                  {labStats.short_description}
                </p>
              </div>
              <div className="pt-3 border-t tpl-border">
                <Link
                  to="/technical/labs"
                  className="inline-flex items-center gap-1.5 text-sm font-mono tpl-text-accent hover:opacity-80 transition-opacity"
                >
                  Explore Labs Overview <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* 800+ Security Research Finding */}
            <div className={`${variant === 'command' ? 'lg:col-span-2' : ''} cyber-card-red p-8 flex flex-col justify-between gap-6`}>
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded font-mono text-[11px] uppercase tracking-wider tpl-badge-accent">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Security Research
                </div>
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight tpl-text-accent">
                    {researchHighlight?.metric_label || '800+'}
                  </span>
                  <span className="text-base font-semibold text-white">
                    {researchHighlight?.title || "College Students' Images Breach / Exposure Finding"}
                  </span>
                </div>
                <p className="text-sm tpl-text-muted leading-relaxed">
                  {researchHighlight?.summary ||
                    'Documented a security vulnerability involving the exposure/breach of 800+ college student images during independent security research.'}
                </p>
              </div>
              <div className="pt-3 border-t tpl-border-accent flex items-center justify-between gap-4">
                <Link
                  to="/technical/research"
                  className="inline-flex items-center gap-1.5 text-sm font-mono tpl-text-accent hover:opacity-80 transition-opacity"
                >
                  View Research Highlight <ChevronRight className="h-4 w-4" />
                </Link>
                <span className="text-[11px] font-mono tpl-text-muted">
                  Summary Only
                </span>
              </div>
            </div>

            {variant === 'command' && (
              <>
                <div className="cyber-card p-5">
                  <span className="text-[11px] font-mono tpl-text-muted">CORE SKILLS</span>
                  <div className="text-3xl font-mono font-bold text-white mt-1">{skills.length}</div>
                </div>
                <div className="cyber-card p-5">
                  <span className="text-[11px] font-mono tpl-text-muted">SECURITY TOOLS</span>
                  <div className="text-3xl font-mono font-bold text-white mt-1">{tools.length}</div>
                </div>
                <div className="cyber-card p-5">
                  <span className="text-[11px] font-mono tpl-text-muted">PROJECTS</span>
                  <div className="text-3xl font-mono font-bold text-white mt-1">{projects.length}</div>
                </div>
                <div className="cyber-card p-5">
                  <span className="text-[11px] font-mono tpl-text-muted">ACTIVE TEMPLATE</span>
                  <div className="text-sm font-mono font-bold tpl-text-accent mt-2 truncate">
                    {activeTemplate?.id}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Dual Identity Preview: Founder vs Technical */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono uppercase tracking-wider tpl-text-accent mb-2">
            Architecture
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Two Perspectives, One Journey
          </h2>
          <p className="mt-2 tpl-text-muted">
            Explore the entrepreneurial journey behind EV Cyber Academy or dive into the offensive security engineering workspace.
          </p>
        </div>

        <div className={`grid grid-cols-1 ${variant === 'bento' ? 'md:grid-cols-12' : 'md:grid-cols-2'} gap-6`}>
          <Link to="/founder" className={`${variant === 'bento' ? 'md:col-span-5' : ''} group cyber-card p-8`}>
            <div className="flex items-center justify-between mb-6">
              <div className="h-10 w-10 rounded-lg border tpl-border text-white flex items-center justify-center group-hover:tpl-text-accent transition-colors">
                <Briefcase className="h-5 w-5" />
              </div>
              <span className="text-xs font-mono tpl-text-muted">01 / FOUNDER</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Founder Profile</h3>
            <p className="text-sm tpl-text-muted leading-relaxed mb-6">
              From self-directed education to entrepreneurship. Read about the journey, educational foundation, and building EV Cyber Academy Private Limited.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300 mb-6">
              <span className="px-2.5 py-1 rounded border tpl-border">Journey</span>
              <span className="px-2.5 py-1 rounded border tpl-border">Education</span>
              <span className="px-2.5 py-1 rounded border tpl-border">EV Cyber Academy</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium tpl-text-accent group-hover:gap-2.5 transition-all">
              View Founder Profile <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <Link to="/technical" className={`${variant === 'bento' ? 'md:col-span-7' : ''} group cyber-card-red p-8`}>
            <div className="flex items-center justify-between mb-6">
              <div className="h-10 w-10 rounded-lg tpl-badge-accent flex items-center justify-center">
                <Terminal className="h-5 w-5" />
              </div>
              <span className="text-xs font-mono tpl-text-accent">02 / OFFENSIVE SECURITY</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Technical Profile</h3>
            <p className="text-sm tpl-text-muted leading-relaxed mb-6">
              Engineering-focused offensive security workspace covering core skills, security tooling, practical builds, labs, and approved public research.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono mb-6">
              <span className="px-2.5 py-1 rounded tpl-badge-accent">
                {skills.length} Skills
              </span>
              <span className="px-2.5 py-1 rounded tpl-badge-accent">
                {tools.length} Tools
              </span>
              <span className="px-2.5 py-1 rounded tpl-badge-accent">
                {labStats.count_label} Labs
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium tpl-text-accent group-hover:gap-2.5 transition-all">
              Enter Technical Workspace <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t tpl-border tpl-bg-alt">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider tpl-text-accent mb-2">
                <Layers className="h-3.5 w-3.5" /> Selected Work
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/technical/projects"
              className="inline-flex items-center gap-1.5 text-sm font-mono tpl-text-accent hover:opacity-80"
            >
              View all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProjects.map((project, index) => (
              <div
                key={project.id || project.slug}
                className="cyber-card overflow-hidden flex flex-col justify-between"
              >
                {project.image_url && (
                  <div className="h-48 overflow-hidden border-b tpl-border tpl-bg">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono px-2.5 py-1 rounded tpl-badge-accent">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono tpl-text-muted">
                        0{index + 1} · {project.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                      <Cpu className="h-4 w-4 tpl-text-accent shrink-0" />
                      {project.title}
                    </h3>
                    <p className="text-sm tpl-text-muted leading-relaxed mb-5">
                      {project.short_summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(project.technologies || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2 py-0.5 rounded border tpl-border text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EV Cyber Academy Intro */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="cyber-card p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider tpl-text-accent">
                <Building2 className="h-4 w-4" />
                {company.name}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {company.positioning}
              </h2>
              <blockquote
                className="text-base sm:text-lg text-zinc-200 leading-relaxed border-l-2 pl-4"
                style={{ borderColor: 'var(--accent)' }}
              >
                “{company.vision}”
              </blockquote>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/founder/company"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium tpl-btn-ghost"
              >
                About the Academy <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t tpl-border tpl-bg-alt">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider tpl-text-accent mb-1">
              Direct Contact
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Let’s Connect
            </h2>
            <p className="mt-2 text-sm sm:text-base tpl-text-muted max-w-xl">
              Reach out for collaborations, practical cybersecurity environments, or connecting with EV Cyber Academy.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold tpl-btn-accent shrink-0"
          >
            Send a Message <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
