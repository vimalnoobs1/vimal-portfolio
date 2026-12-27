import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Terminal, ArrowUpRight, Lock, Eye } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function PublicLayout({ theme = 'corporate' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    settings,
    profile,
    socialLinks,
    activeTemplate,
    previewTemplateId,
    clearPreviewTemplate
  } = useSiteData();
  const location = useLocation();
  const isTech = theme === 'technical';

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Founder', to: '/founder' },
    { label: 'Technical', to: '/technical' },
    { label: 'Company', to: '/founder/company' },
    ...(settings?.show_blog_nav ? [{ label: 'Blog', to: '/blog' }] : []),
    ...(settings?.show_resume_nav ? [{ label: 'Resume', to: '/resume' }] : []),
    { label: 'Contact', to: '/contact' }
  ];

  const githubProfile = socialLinks.find((l) => l.link_type === 'github_profile');

  const isActivePath = (to) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/founder') {
      return (
        location.pathname === '/founder' ||
        location.pathname === '/founder/journey' ||
        location.pathname === '/founder/education'
      );
    }
    return location.pathname.startsWith(to);
  };

  return (
    <div className="min-h-screen flex flex-col tpl-bg">
      {/* Live Template Preview Banner */}
      {previewTemplateId && (
        <div className="sticky top-0 z-50 border-b tpl-border-accent bg-[#0D0D11]/95 backdrop-blur px-4 py-2">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2 text-zinc-200">
              <Eye className="h-3.5 w-3.5 tpl-text-accent" />
              <span>
                Live Preview: <strong className="text-white">{activeTemplate?.name}</strong> ({previewTemplateId})
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/admin/templates"
                className="tpl-text-accent hover:underline"
              >
                Back to Admin Templates
              </Link>
              <button
                type="button"
                onClick={clearPreviewTemplate}
                className="px-2.5 py-1 rounded border tpl-border text-zinc-300 hover:text-white"
              >
                Exit Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header
        className="sticky top-0 z-40 border-b tpl-border backdrop-blur-md"
        style={{ backgroundColor: 'color-mix(in srgb, var(--bg-primary) 88%, transparent)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            {settings?.logo_url ? (
              <img
                src={settings.logo_url}
                alt={settings.logo_text || 'Vimal R'}
                className="h-9 w-9 object-cover border tpl-border-accent"
                style={{ borderRadius: 'var(--radius-btn)' }}
              />
            ) : (
              <div
                className="h-9 w-9 tpl-badge-accent flex items-center justify-center font-mono text-xs font-bold"
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                {isTech ? <Terminal className="h-4 w-4" /> : 'VR'}
              </div>
            )}
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-white group-hover:tpl-text-accent transition-colors">
                {settings?.logo_text || profile?.full_name || 'Vimal R'}
              </span>
              <span className="block text-[10px] font-mono tpl-text-muted uppercase tracking-wider">
                {isTech ? 'Offensive Security' : 'EV Cyber Academy'}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActivePath(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`px-3 py-1.5 text-xs font-mono transition-colors ${
                    active
                      ? 'tpl-badge-accent'
                      : 'tpl-text-muted hover:text-white border border-transparent'
                  }`}
                  style={{ borderRadius: 'var(--radius-btn)' }}
                >
                  {item.label}
                </NavLink>
              );
            })}
            {githubProfile && (
              <a
                href={githubProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono tpl-btn-ghost"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 tpl-text-muted hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t tpl-border tpl-bg-alt px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-xs font-mono ${
                  isActivePath(item.to)
                    ? 'tpl-badge-accent'
                    : 'tpl-text-muted hover:text-white'
                }`}
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t tpl-border tpl-bg-alt tpl-text-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-white">
              {settings?.footer_text || '© Vimal R · Founder & CEO, EV Cyber Academy Private Limited'}
            </p>
            <p className="text-xs font-mono tpl-text-muted mt-1">
              {settings?.footer_note || 'Self-learned. Practice-driven. Building through work.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <Link to="/founder" className="hover:text-white transition-colors">
              Founder
            </Link>
            <Link to="/technical" className="hover:text-white transition-colors">
              Technical
            </Link>
            <Link to="/technical/projects" className="hover:text-white transition-colors">
              Projects
            </Link>
            <Link to="/technical/research" className="hover:text-white transition-colors">
              Research
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1 opacity-75 hover:opacity-100 hover:text-white transition-colors"
            >
              <Lock className="h-3 w-3" /> Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
