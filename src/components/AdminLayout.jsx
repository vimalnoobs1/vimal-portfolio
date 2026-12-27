import { useState, Component } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Building2,
  Terminal,
  Cpu,
  Wrench,
  Layers,
  FlaskConical,
  BookOpen,
  GitBranch,
  Mail,
  Palette,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';

class AdminErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected error rendering this admin module.' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl border border-red-600/40 bg-red-600/10 p-6 text-sm text-red-200 space-y-2">
          <p className="font-semibold">Unable to load this admin section</p>
          <p className="font-mono text-xs">{this.state.errorMessage}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Founder & Bio', to: '/admin/founder', icon: User },
  { label: 'Company', to: '/admin/company', icon: Building2 },
  { label: 'Technical Intro', to: '/admin/technical', icon: Terminal },
  { label: 'Skills', to: '/admin/skills', icon: Cpu },
  { label: 'Tools', to: '/admin/tools', icon: Wrench },
  { label: 'Projects', to: '/admin/projects', icon: Layers },
  { label: 'Labs Counter', to: '/admin/labs-counter', icon: FlaskConical },
  { label: 'Research', to: '/admin/research', icon: BookOpen },
  { label: 'GitHub Links', to: '/admin/github', icon: GitBranch },
  { label: 'Enquiries', to: '/admin/enquiries', icon: Mail },
  { label: 'Templates', to: '/admin/templates', icon: Palette },
  { label: 'Settings & Media', to: '/admin/settings', icon: Settings }
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F4F5] flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0D0D11] border-r border-[#27272A] text-[#A1A1AA] flex flex-col transition-transform lg:translate-x-0 lg:static lg:shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 border-b border-[#27272A] flex items-center justify-between">
          <div>
            <p className="text-sm font-display font-bold text-white">Vimal R CMS</p>
            <p className="text-[11px] font-mono text-red-400">Super Admin</p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#A1A1AA] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-red-600/15 text-red-400 border border-red-600/30'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-[#16161B] border border-transparent'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#27272A] space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono text-[#A1A1AA] hover:text-white hover:bg-[#16161B]"
          >
            View Live Site <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <div className="px-3 py-1 text-[11px] font-mono text-zinc-500 truncate">{user?.email}</div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-600/10"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-[#0D0D11] border-b border-[#27272A] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md text-[#A1A1AA] hover:bg-[#16161B]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-mono text-zinc-300">Content Management Panel</span>
          </div>
          <Link to="/" className="text-xs font-mono text-[#A1A1AA] hover:text-red-400 transition-colors">
            ← Back to Website
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {!isSupabaseConfigured && (
            <div className="rounded-xl border border-red-600/30 bg-red-600/10 px-4 py-3 text-xs font-mono text-red-200">
              Supabase is not connected yet (missing <code className="font-mono">.env</code> with{' '}
              <code className="font-mono">VITE_SUPABASE_URL</code> and <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>). Preview mode is active.
            </div>
          )}
          <AdminErrorBoundary>
            <Outlet />
          </AdminErrorBoundary>
        </main>
      </div>
    </div>
  );
}
