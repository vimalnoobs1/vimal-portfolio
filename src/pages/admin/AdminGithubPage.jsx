import { useEffect, useState } from 'react';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, inputCls } from '../../components/admin/CrudUI';

const EMPTY = {
  platform: 'GitHub',
  label: '',
  url: '',
  description: '',
  link_type: 'github_repo',
  sort_order: 0,
  is_published: true
};

export default function AdminGithubPage() {
  const { refreshPublicData } = useSiteData();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [alert, setAlert] = useState(null);

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('social_links').select('*').order('sort_order', { ascending: true });
    if (data) setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setAlert(null);
    const { error } = await supabase.from('social_links').insert({
      ...form,
      sort_order: Number(form.sort_order) || 0
    });
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'create', entityType: 'social_links', details: { label: form.label } });
    setForm(EMPTY);
    await load();
    await refreshPublicData();
    setAlert({ type: 'success', text: 'Link added.' });
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from('social_links').delete().eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await load();
    await refreshPublicData();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">GitHub &amp; Social Links</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Manage your GitHub profile URL, featured repository links, and social profiles.
        </p>
      </div>
      <AdminAlert message={alert} />

      <form onSubmit={handleAdd} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="Type">
            <select className={inputCls} value={form.link_type} onChange={(e) => setForm({ ...form, link_type: e.target.value })}>
              <option value="github_profile">GitHub Profile</option>
              <option value="github_repo">GitHub Repository</option>
              <option value="social">Social Link</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Label">
            <input required className={inputCls} value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="github.com/username or repo name" />
          </Field>
          <Field label="Platform">
            <input className={inputCls} value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} />
          </Field>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="URL">
            <input required type="url" className={inputCls} value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://github.com/..." />
          </Field>
          <Field label="Description (optional)">
            <input className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
        </div>
        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]">
          <Plus className="h-4 w-4" /> Add Link
        </button>
      </form>

      <div className="rounded-xl border border-[#27272A] bg-[#121216] divide-y divide-[#27272A]">
        {items.length === 0 ? (
          <p className="p-6 text-sm text-[#A1A1AA]">No links added yet.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  {item.label} <span className="ml-2 text-xs font-mono text-[#A1A1AA]">[{item.link_type}]</span>
                </p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline truncate">
                  {item.url} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <button type="button" onClick={() => handleDelete(item.id)} className="p-1.5 text-zinc-500 hover:text-red-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
