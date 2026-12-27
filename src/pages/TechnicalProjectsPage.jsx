import { Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import TechnicalSubnav from '../components/TechnicalSubnav';

export default function TechnicalProjectsPage() {
  const { projects } = useSiteData();

  return (
    <div className="tech-grid-bg min-h-[calc(100vh-4rem)]">
      <TechnicalSubnav />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-red-400">
            <Layers className="h-3.5 w-3.5" /> ./projects
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Projects &amp; Environments
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
            Application development and practical cybersecurity training environments — built through work.
          </p>
        </header>

        <div className="space-y-8">
          {projects.map((project) => (
            <article
              key={project.id || project.slug}
              className="rounded-2xl border border-[#27272A] bg-[#121216] overflow-hidden"
            >
              {project.image_url && (
                <div className="h-60 sm:h-72 overflow-hidden border-b border-[#27272A] bg-[#08080A]">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="p-7 sm:p-9 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded bg-red-600/10 border border-red-600/30 text-red-400">
                        {project.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#16161B] border border-[#27272A] text-[#A1A1AA]">
                        {project.status}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  </div>

                  <div className="flex gap-2">
                    {project.repo_url && (
                      <a
                        href={project.repo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#27272A] text-xs font-mono text-[#F4F4F5] hover:border-red-600/50 hover:text-red-400"
                      >
                        Repo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#DC2626] text-white text-xs font-mono font-medium hover:bg-[#EF4444]"
                      >
                        Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-base text-slate-200 leading-relaxed">{project.overview}</p>

                {project.development_details && (
                  <div className="rounded-xl border border-[#27272A] bg-[#08080A]/70 p-5 space-y-1.5">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-red-400">
                      Development Details
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed whitespace-pre-line">
                      {project.development_details}
                    </p>
                  </div>
                )}

                {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {Array.isArray(project.technologies) && project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#27272A]">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[#16161B] border border-[#27272A] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {Array.isArray(project.gallery_urls) && project.gallery_urls.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {project.gallery_urls.map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        className="rounded-lg border border-[#27272A] w-full h-48 object-cover"
                      />
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
