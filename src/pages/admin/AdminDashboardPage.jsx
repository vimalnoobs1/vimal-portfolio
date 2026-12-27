import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Cpu, Wrench, FlaskConical, Mail, BookOpen, ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    skills: 0,
    tools: 0,
    projects: 0,
    research: 0,
    messagesNew: 0,
    labsCount: '50+'
  });
  const [recentLogs, setRecentLogs] = useState([]);

  useEffect(() => {
    if (!supabase) return;
    Promise.all([
      supabase.from('skills').select('id', { count: 'exact', head: true }),
      supabase.from('tools').select('id', { count: 'exact', head: true }),
      supabase.from('projects').select('id', { count: 'exact', head: true }),
      supabase.from('research_posts').select('id', { count: 'exact', head: true }),
      supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      supabase.from('lab_statistics').select('count_label').eq('metric_key', 'offensive_labs').maybeSingle(),
      supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(6)
    ]).then(([sk, tl, pr, res, msg, labs, logs]) => {
      setStats({
        skills: sk.count ?? 0,
        tools: tl.count ?? 0,
        projects: pr.count ?? 0,
        research: res.count ?? 0,
        messagesNew: msg.count ?? 0,
        labsCount: labs.data?.count_label || '50+'
      });
      if (logs.data) setRecentLogs(logs.data);
    });
  }, []);

  const cards = [
    { label: 'Offensive Labs Counter', value: stats.labsCount, to: '/admin/labs-counter', icon: FlaskConical },
    { label: 'Projects', value: stats.projects, to: '/admin/projects', icon: Layers },
    { label: 'Skills', value: stats.skills, to: '/admin/skills', icon: Cpu },
    { label: 'Tools', value: stats.tools, to: '/admin/tools', icon: Wrench },
    { label: 'Research Posts', value: stats.research, to: '/admin/research', icon: BookOpen },
    { label: 'New Enquiries', value: stats.messagesNew, to: '/admin/enquiries', icon: Mail }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Overview of your personal brand platform and simplified CMS.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              to={c.to}
              className="group rounded-xl border border-[#27272A] bg-[#121216] p-6 hover:border-red-600/50 transition-colors"
            >
              <div className="flex items-center justify-between text-[#A1A1AA] mb-3">
                <Icon className="h-5 w-5" />
                <ArrowRight className="h-4 w-4 opacity-40 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-3xl font-bold text-white">{c.value}</div>
              <div className="text-xs text-[#A1A1AA] mt-1">{c.label}</div>
            </Link>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-4">
        <h2 className="text-base font-semibold text-white">Recent Activity</h2>
        {recentLogs.length === 0 ? (
          <p className="text-sm text-[#A1A1AA]">No admin changes recorded yet.</p>
        ) : (
          <div className="divide-y divide-[#27272A]">
            {recentLogs.map((log) => (
              <div key={log.id} className="py-2.5 flex items-center justify-between text-sm gap-4">
                <div>
                  <span className="font-medium text-white">{log.action}</span>
                  <span className="text-[#A1A1AA]"> · {log.entity_type}</span>
                </div>
                <span className="text-xs text-zinc-500 whitespace-nowrap">
                  {new Date(log.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
