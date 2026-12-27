import { BookOpen, ArrowUpRight, ShieldAlert, ShieldCheck, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import TechnicalSubnav from '../components/TechnicalSubnav';

export default function TechnicalResearchPage() {
  const { researchPosts, labStats } = useSiteData();
  const featuredFinding =
    researchPosts.find((p) => p.metric_label) || researchPosts[0] || null;
  const remainingPosts = featuredFinding
    ? researchPosts.filter((p) => p.id !== featuredFinding.id)
    : [];

  return (
    <div className="tech-grid-bg min-h-[calc(100vh-4rem)]">
      <TechnicalSubnav />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-red-400">
            <BookOpen className="h-3.5 w-3.5" /> Security Research
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Public Security Research
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
            High-level, approved security research findings only. No leaked images, personal data, portal credentials, or downloadable datasets are published here.
          </p>
        </header>

        {/* Featured Finding Card alongside 50+ Labs Counter */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 cyber-card-red rounded-2xl p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-red-600/15 border border-red-600/35 text-red-400">
                <ShieldAlert className="h-3.5 w-3.5" /> Security Research
              </span>
              {featuredFinding?.reference_url && (
                <a
                  href={featuredFinding.reference_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-red-400 hover:text-red-300"
                >
                  Reference <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight text-[#EF4444]">
                {featuredFinding?.metric_label || '800+'}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug max-w-md">
                {featuredFinding?.title || "College Students' Images Breach / Exposure Finding"}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {featuredFinding?.summary ||
                'Documented a security vulnerability involving the exposure/breach of 800+ college student images during independent security research.'}
            </p>

            {featuredFinding?.content && (
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed border-t border-red-600/20 pt-4">
                {featuredFinding.content}
              </p>
            )}

            {Array.isArray(featuredFinding?.tags) && featuredFinding.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {featuredFinding.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#16161B] border border-[#27272A] text-[#A1A1AA]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 cyber-card rounded-2xl p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                <FlaskConical className="h-3.5 w-3.5 text-red-500" /> Labs Metric
              </div>
              <div className="font-mono text-4xl sm:text-5xl font-bold text-white">
                {labStats.count_label}
              </div>
              <h3 className="text-base font-semibold text-zinc-200">{labStats.title}</h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                {labStats.short_description}
              </p>
            </div>
            <Link
              to="/technical/labs"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-red-400 hover:text-red-300"
            >
              View Labs Overview <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Additional Approved Posts */}
        {remainingPosts.length > 0 ? (
          <div className="space-y-6">
            {remainingPosts.map((post) => (
              <article
                key={post.id}
                className="cyber-card rounded-2xl p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-red-600/10 border border-red-600/30 text-red-400">
                      {post.category}
                    </span>
                    {post.metric_label && (
                      <span className="font-mono text-sm font-bold text-white">
                        {post.metric_label}
                      </span>
                    )}
                  </div>
                  {post.reference_url && (
                    <a
                      href={post.reference_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-red-400 hover:underline"
                    >
                      Reference <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <h2 className="text-xl font-bold text-white">{post.title}</h2>
                <p className="text-sm text-zinc-300 leading-relaxed">{post.summary}</p>
                {post.content && (
                  <p className="text-sm text-[#A1A1AA] leading-relaxed whitespace-pre-line border-t border-[#27272A] pt-4">
                    {post.content}
                  </p>
                )}
                {Array.isArray(post.tags) && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#16161B] border border-[#27272A] text-[#A1A1AA]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="cyber-card rounded-2xl p-6 flex items-center gap-3 text-xs font-mono text-[#A1A1AA]">
            <ShieldCheck className="h-4 w-4 text-red-500 shrink-0" />
            <span>Additional approved research entries published from Admin → Research will appear here automatically.</span>
          </div>
        )}
      </div>
    </div>
  );
}
