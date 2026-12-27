import { useEffect, useState } from 'react';
import { Plus, Trash2, Save, Edit3, X } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, ImageUploadInput, inputCls } from '../../components/admin/CrudUI';

const EMPTY = {
  slug: '',
  title: '',
  short_summary: '',
  overview: '',
  development_details: '',
  category: 'Application Security',
  status: 'Active',
  technologies: '',
  highlights: '',
  image_url: '',
  repo_url: '',
  live_url: '',
  is_featured: false,
  sort_order: 0,
  is_published: true
};

export default function AdminProjectsPage() {
  const { refreshPublicData } = useSiteData();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [alert, setAlert] = useState(null);

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('projects').select('*').order('sort_order', { ascending: true });
    if (data) setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    const slug = (form.slug || form.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const payload = {
      slug,
      title: form.title,
      short_summary: form.short_summary,
      overview: form.overview,
      development_details: form.development_details,
      category: form.category,
      status: form.status,
      technologies: form.technologies.split(',').map((s) => s.trim()).filter(Boolean),
      highlights: form.highlights.split('\n').map((s) => s.trim()).filter(Boolean),
      image_url: form.image_url,
      repo_url: form.repo_url,
      live_url: form.live_url,
      is_featured: Boolean(form.is_featured),
      sort_order: Number(form.sort_order) || 0,
      is_published: Boolean(form.is_published)
    };
    const { error } = editingId
      ? await supabase.from('projects').update(payload).eq('id', editingId)
      : await supabase.from('projects').insert(payload);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: editingId ? 'update' : 'create', entityType: 'projects', entityId: editingId || slug });
    setForm(EMPTY);
    setEditingId(null);
    await load();
    await refreshPublicData();
    setAlert({ type: 'success', text: editingId ? 'Project updated.' : 'Project added.' });
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      slug: item.slug,
      title: item.title,
      short_summary: item.short_summary || '',
      overview: item.overview || '',
      development_details: item.development_details || '',
      category: item.category || '',
      status: item.status || '',
      technologies: (item.technologies || []).join(', '),
      highlights: (item.highlights || []).join('\n'),
      image_url: item.image_url || '',
      repo_url: item.repo_url || '',
      live_url: item.live_url || '',
      is_featured: Boolean(item.is_featured),
      sort_order: item.sort_order ?? 0,
      is_published: item.is_published ?? true
    });
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'delete', entityType: 'projects', entityId: id });
    await load();
    await refreshPublicData();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Projects</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Manage Cattel Application, Operation EV Bank, and future builds with optional screenshots (no mandatory dates).
        </p>
      </div>
      <AdminAlert message={alert} />

      <form onSubmit={handleSubmit} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">{editingId ? 'Edit Project' : 'Add Project'}</h2>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="text-xs text-[#A1A1AA] hover:text-white inline-flex items-center gap-1">
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Title">
            <input required className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </Field>
          <Field label="Category">
            <input className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </Field>
          <Field label="Status">
            <input className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} placeholder="Completed / Active" />
          </Field>
          <Field label="Sort Order">
            <input type="number" className={inputCls} value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
          </Field>
        </div>

        <Field label="Short Summary">
          <input required className={inputCls} value={form.short_summary} onChange={(e) => setForm({ ...form, short_summary: e.target.value })} />
        </Field>

        <Field label="Full Overview">
          <textarea required rows={3} className={inputCls} value={form.overview} onChange={(e) => setForm({ ...form, overview: e.target.value })} />
        </Field>

        <Field label="Development Details">
          <textarea rows={3} className={inputCls} value={form.development_details} onChange={(e) => setForm({ ...form, development_details: e.target.value })} />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Technologies (comma-separated)">
            <input className={inputCls} value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} placeholder="React, HTTP, Security Testing" />
          </Field>
          <Field label="Highlights (one per line)">
            <textarea rows={2} className={inputCls} value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} />
          </Field>
          <Field label="Repository URL (optional)">
            <input type="url" className={inputCls} value={form.repo_url} onChange={(e) => setForm({ ...form, repo_url: e.target.value })} />
          </Field>
          <Field label="Live URL (optional)">
            <input type="url" className={inputCls} value={form.live_url} onChange={(e) => setForm({ ...form, live_url: e.target.value })} />
          </Field>
        </div>

        <ImageUploadInput
          label="Cover / Screenshot Image"
          value={form.image_url}
          onChange={(url) => setForm({ ...form, image_url: url })}
          folder="projects"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <label className="inline-flex items-center gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
            />
            Featured on Home page
          </label>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]">
            {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editingId ? 'Save Changes' : 'Add Project'}
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-[#27272A] bg-[#121216] divide-y divide-[#27272A]">
        {items.map((item) => (
          <div key={item.id} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {item.image_url && <img src={item.image_url} alt="" className="h-12 w-16 rounded object-cover border border-[#27272A] shrink-0" />}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {item.title} {item.is_featured && <span className="ml-2 text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-red-600/15 border border-red-600/30 text-red-400">Featured</span>}
                </p>
                <p className="text-xs text-[#A1A1AA] truncate">{item.category} · {item.status}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button type="button" onClick={() => startEdit(item)} className="p-1.5 text-[#A1A1AA] hover:text-white"><Edit3 className="h-4 w-4" /></button>
              <button type="button" onClick={() => handleDelete(item.id)} className="p-1.5 text-zinc-500 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
