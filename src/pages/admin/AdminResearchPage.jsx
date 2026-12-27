import { useEffect, useState } from 'react';
import { Plus, Trash2, Save, Edit3, X, ShieldAlert } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, inputCls } from '../../components/admin/CrudUI';

const EMPTY = {
  slug: '',
  metric_label: '',
  title: '',
  summary: '',
  content: '',
  category: 'Security Research',
  tags: '',
  reference_url: '',
  is_approved: true,
  is_published: true
};

export default function AdminResearchPage() {
  const { refreshPublicData, researchPosts: fallbackPosts } = useSiteData();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [alert, setAlert] = useState(null);

  const load = async () => {
    if (!supabase) {
      setItems(fallbackPosts || []);
      return;
    }
    const { data } = await supabase
      .from('research_posts')
      .select('*')
      .order('created_at', { ascending: false });
    setItems(data?.length ? data : fallbackPosts || []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!supabase) {
      return setAlert({
        type: 'error',
        text: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.'
      });
    }

    const slug = (form.slug || form.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const payload = {
      slug,
      metric_label: form.metric_label?.trim() || null,
      title: form.title.trim(),
      summary: form.summary.trim(),
      content: form.content.trim(),
      category: form.category.trim() || 'Security Research',
      tags: form.tags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      reference_url: form.reference_url?.trim() || '',
      is_approved: Boolean(form.is_approved),
      is_published: Boolean(form.is_published)
    };

    const { error } = editingId
      ? await supabase.from('research_posts').update(payload).eq('id', editingId)
      : await supabase.from('research_posts').insert(payload);

    if (error) return setAlert({ type: 'error', text: error.message });

    await logAdminActivity({
      action: editingId ? 'update' : 'create',
      entityType: 'research_posts',
      entityId: editingId || slug
    });
    setForm(EMPTY);
    setEditingId(null);
    await load();
    await refreshPublicData();
    setAlert({
      type: 'success',
      text: editingId ? 'Research highlight updated.' : 'Research highlight published.'
    });
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      slug: item.slug || '',
      metric_label: item.metric_label || '',
      title: item.title || '',
      summary: item.summary || '',
      content: item.content || '',
      category: item.category || 'Security Research',
      tags: (item.tags || []).join(', '),
      reference_url: item.reference_url || '',
      is_approved: Boolean(item.is_approved),
      is_published: Boolean(item.is_published)
    });
  };

  const togglePublish = async (item) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('research_posts')
      .update({ is_published: !item.is_published })
      .eq('id', item.id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({
      action: item.is_published ? 'unpublish' : 'publish',
      entityType: 'research_posts',
      entityId: item.id
    });
    await load();
    await refreshPublicData();
  };

  const handleDelete = async (id) => {
    if (!supabase) return;
    const { error } = await supabase.from('research_posts').delete().eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'delete', entityType: 'research_posts', entityId: id });
    await load();
    await refreshPublicData();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Public Security Research</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Manage the headline research highlight (e.g., <span className="font-mono text-red-400">800+</span>) and approved public findings. Never upload raw leaked images, personal data, or credentials.
        </p>
      </div>
      <AdminAlert message={alert} />

      <form onSubmit={handleSubmit} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            {editingId ? 'Edit Research Entry' : 'New Research Entry'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY);
              }}
              className="text-xs text-[#A1A1AA] hover:text-white inline-flex items-center gap-1"
            >
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Field label="Headline Metric" hint="e.g. 800+">
            <input
              className={`${inputCls} font-mono font-semibold text-red-400`}
              value={form.metric_label}
              onChange={(e) => setForm({ ...form, metric_label: e.target.value })}
              placeholder="800+"
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Title">
              <input
                required
                className={inputCls}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="College Students' Images Breach / Exposure Finding"
              />
            </Field>
          </div>
          <Field label="Category">
            <input
              className={inputCls}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </Field>
        </div>

        <Field label="Short Summary">
          <textarea
            required
            rows={2}
            className={inputCls}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            placeholder="High-level summary shown on Home and /technical/research..."
          />
        </Field>

        <Field label="Notes / Scope Disclaimer (optional)">
          <textarea
            rows={4}
            className={inputCls}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Tags (comma-separated)">
            <input
              className={inputCls}
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />
          </Field>
          <Field label="Reference URL (optional)">
            <input
              type="url"
              className={inputCls}
              value={form.reference_url}
              onChange={(e) => setForm({ ...form, reference_url: e.target.value })}
            />
          </Field>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-5 text-sm text-zinc-300">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_approved}
                onChange={(e) => setForm({ ...form, is_approved: e.target.checked })}
                className="accent-red-600"
              />
              Approved for public sharing
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                className="accent-red-600"
              />
              Published
            </label>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-semibold hover:bg-[#EF4444] transition-colors"
          >
            {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editingId ? 'Save Changes' : 'Publish Research'}
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-[#27272A] bg-[#121216] divide-y divide-[#27272A]">
        {items.length === 0 ? (
          <p className="p-6 text-sm text-[#A1A1AA]">No research posts created yet.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="p-4 flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  {item.metric_label && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-bold px-2 py-0.5 rounded bg-red-600/15 border border-red-600/30 text-red-400">
                      <ShieldAlert className="h-3 w-3" /> {item.metric_label}
                    </span>
                  )}
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  {!item.is_published && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                      Unpublished
                    </span>
                  )}
                  {!item.is_approved && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">
                      Unapproved
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#A1A1AA]">{item.summary}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => togglePublish(item)}
                  className="text-xs font-mono px-2.5 py-1 rounded border border-[#27272A] bg-[#16161B] text-zinc-300 hover:border-red-600/50 hover:text-white"
                >
                  {item.is_published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="p-1.5 text-[#A1A1AA] hover:text-white"
                  aria-label="Edit research"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 text-[#A1A1AA] hover:text-red-400"
                  aria-label="Delete research"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
