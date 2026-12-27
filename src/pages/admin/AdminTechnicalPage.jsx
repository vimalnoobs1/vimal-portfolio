import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, inputCls } from '../../components/admin/CrudUI';

export default function AdminTechnicalPage() {
  const { refreshPublicData } = useSiteData();
  const [section, setSection] = useState(null);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const fallback = {
      slug: 'technical-overview',
      title: 'Offensive Security Engineering',
      subtitle: 'Minimal. Practical. Built from first principles.',
      content: '',
      sort_order: 1,
      is_published: true
    };
    if (!supabase) {
      setSection(fallback);
      return;
    }
    supabase
      .from('technical_sections')
      .select('*')
      .eq('slug', 'technical-overview')
      .maybeSingle()
      .then(({ data }) => setSection(data || fallback))
      .catch(() => setSection(fallback));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!supabase) {
      return setAlert({ type: 'error', text: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.' });
    }
    const { id, created_at, updated_at, ...payload } = section;
    const { error } = id
      ? await supabase.from('technical_sections').update(payload).eq('id', id)
      : await supabase.from('technical_sections').insert(payload);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'update', entityType: 'technical_sections', entityId: id });
    await refreshPublicData();
    setAlert({ type: 'success', text: 'Technical intro saved.' });
  };

  if (!section) return <p className="text-sm text-[#A1A1AA]">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Technical Intro</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">Edit the overview copy shown on the dark `/technical` page.</p>
      </div>
      <AdminAlert message={alert} />
      <form onSubmit={handleSave} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-4">
        <Field label="Title">
          <input
            className={inputCls}
            value={section.title || ''}
            onChange={(e) => setSection({ ...section, title: e.target.value })}
          />
        </Field>
        <Field label="Subtitle">
          <input
            className={inputCls}
            value={section.subtitle || ''}
            onChange={(e) => setSection({ ...section, subtitle: e.target.value })}
          />
        </Field>
        <Field label="Overview Content">
          <textarea
            rows={6}
            className={inputCls}
            value={section.content || ''}
            onChange={(e) => setSection({ ...section, content: e.target.value })}
          />
        </Field>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]"
        >
          <Save className="h-4 w-4" /> Save Technical Intro
        </button>
      </form>
    </div>
  );
}
