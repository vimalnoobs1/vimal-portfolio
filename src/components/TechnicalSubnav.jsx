import { NavLink } from 'react-router-dom';

export default function TechnicalSubnav() {
  const links = [
    { label: 'overview', to: '/technical', end: true },
    { label: 'skills', to: '/technical/skills' },
    { label: 'tools', to: '/technical/tools' },
    { label: 'projects', to: '/technical/projects' },
    { label: 'labs', to: '/technical/labs' },
    { label: 'research', to: '/technical/research' }
  ];

  return (
    <div className="border-b border-[#27272A] bg-[#0D0D11]/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto py-2.5">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `whitespace-nowrap px-3 py-1.5 rounded-md font-mono text-xs transition-colors ${
                isActive
                  ? 'bg-red-600/15 text-red-400 border border-red-600/40'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-[#16161B] border border-transparent'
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
