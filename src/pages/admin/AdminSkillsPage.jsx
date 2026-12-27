import { useEffect, useState } from 'react';
import { Plus, Trash2, Save, Edit3, X } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, inputCls } from '../../components/admin/CrudUI';

const EMPTY = { name: '', category: 'Offensive Security', proficiency: 'Practical', description: '', sort_order: 0, is_published: true };

export default function AdminSkillsPage() {
  const { refreshPublicData } = useSiteData();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [alert, setAlert] = useState(null);

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('skills').select('*').order('sort_order', { ascending: true });
    if (data) setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    const payload = { ...form, sort_order: Number(form.sort_order) || 0 };
    const { error } = editingId
      ? await supabase.from('skills').update(payload).eq('id', editingId)
      : await supabase.from('skills').insert(payload);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: editingId ? 'update' : 'create', entityType: 'skills', entityId: editingId });
    setForm(EMPTY);
    setEditingId(null);
    await load();
    await refreshPublicData();
    setAlert({ type: 'success', text: editingId ? 'Skill updated.' : 'Skill added.' });
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      proficiency: item.proficiency,
      description: item.description || '',
      sort_order: item.sort_order ?? 0,
      is_published: item.is_published ?? true
    });
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'delete', entityType: 'skills', entityId: id });
    await load();
    await refreshPublicData();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Skills</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">Manage offensive security and networking skills.</p>
      </div>
      <AdminAlert message={alert} />

      <form onSubmit={handleSubmit} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">{editingId ? 'Edit Skill' : 'Add Skill'}</h2>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="text-xs text-[#A1A1AA] hover:text-white inline-flex items-center gap-1">
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="Name">
            <input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Category">
            <input className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </Field>
          <Field label="Level">
            <input className={inputCls} value={form.proficiency} onChange={(e) => setForm({ ...form, proficiency: e.target.value })} />
          </Field>
        </div>
        <Field label="Description">
          <textarea rows={2} className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </Field>
        <div className="flex items-center justify-between gap-4">
          <input type="number" className={`${inputCls} w-28`} placeholder="Order" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]">
            {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editingId ? 'Save Changes' : 'Add Skill'}
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-[#27272A] bg-[#121216] divide-y divide-[#27272A]">
        {items.map((item) => (
          <div key={item.id} className="p-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">
                {item.name} <span className="ml-2 text-xs font-normal text-[#A1A1AA]">{item.category} · {item.proficiency}</span>
              </p>
              {item.description && <p className="text-xs text-[#A1A1AA] mt-1">{item.description}</p>}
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
