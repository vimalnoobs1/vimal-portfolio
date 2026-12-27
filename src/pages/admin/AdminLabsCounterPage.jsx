import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, inputCls } from '../../components/admin/CrudUI';

export default function AdminLabsCounterPage() {
  const { refreshPublicData } = useSiteData();
  const [stat, setStat] = useState(null);
  const [focusText, setFocusText] = useState('');
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const fallback = {
      metric_key: 'offensive_labs',
      count_label: '50+',
      title: 'Offensive Security Labs Created',
      short_description: '',
      details: '',
      focus_areas: [],
      is_published: true
    };
    if (!supabase) {
      setStat(fallback);
      setFocusText('');
      return;
    }
    supabase
      .from('lab_statistics')
      .select('*')
      .eq('metric_key', 'offensive_labs')
      .maybeSingle()
      .then(({ data }) => {
        const record = data || fallback;
        setStat(record);
        setFocusText((record.focus_areas || []).join('\n'));
      })
      .catch(() => {
        setStat(fallback);
        setFocusText('');
      });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!supabase) {
      return setAlert({ type: 'error', text: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.' });
    }
    const { id, created_at, updated_at, ...payload } = stat;
    payload.focus_areas = focusText.split('\n').map((s) => s.trim()).filter(Boolean);
    const { error } = id
      ? await supabase.from('lab_statistics').update(payload).eq('id', id)
      : await supabase.from('lab_statistics').insert(payload);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'update', entityType: 'lab_statistics', entityId: id });
    await refreshPublicData();
    setAlert({ type: 'success', text: 'Labs counter updated.' });
  };

  if (!stat) return <p className="text-sm text-[#A1A1AA]">Loading labs counter...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Labs Counter</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Simplified single stat manager — edit only the overall count (e.g. 50+) and description. No individual lab CRUD.
        </p>
      </div>
      <AdminAlert message={alert} />
      <form onSubmit={handleSave} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="Labs Count Label">
            <input
              required
              className={`${inputCls} font-mono font-semibold text-lg`}
              value={stat.count_label || ''}
              onChange={(e) => setStat({ ...stat, count_label: e.target.value })}
              placeholder="50+"
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Title">
              <input
                required
                className={inputCls}
                value={stat.title || ''}
                onChange={(e) => setStat({ ...stat, title: e.target.value })}
              />
            </Field>
          </div>
        </div>
        <Field label="Short Description">
          <textarea
            rows={3}
            required
            className={inputCls}
            value={stat.short_description || ''}
            onChange={(e) => setStat({ ...stat, short_description: e.target.value })}
          />
        </Field>
        <Field label="Additional Details (shown on /technical/labs)">
          <textarea
            rows={3}
            className={inputCls}
            value={stat.details || ''}
            onChange={(e) => setStat({ ...stat, details: e.target.value })}
          />
        </Field>
        <Field label="Focus Areas (one per line)">
          <textarea
            rows={4}
            className={inputCls}
            value={focusText}
            onChange={(e) => setFocusText(e.target.value)}
          />
        </Field>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]"
        >
          <Save className="h-4 w-4" /> Save Counter
        </button>
      </form>
    </div>
  );
}
