import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, ImageUploadInput, inputCls } from '../../components/admin/CrudUI';

export default function AdminCompanyPage() {
  const { refreshPublicData, company: fallbackCompany } = useSiteData();
  const [company, setCompany] = useState(null);
  const [initiativesText, setInitiativesText] = useState('[]');
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (!supabase) {
      setCompany(fallbackCompany);
      setInitiativesText(JSON.stringify(fallbackCompany?.initiatives || [], null, 2));
      return;
    }
    supabase
      .from('company_profile')
      .select('*')
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        const record = data || fallbackCompany;
        setCompany(record);
        setInitiativesText(JSON.stringify(record?.initiatives || [], null, 2));
      })
      .catch(() => {
        setCompany(fallbackCompany);
        setInitiativesText(JSON.stringify(fallbackCompany?.initiatives || [], null, 2));
      });
  }, [fallbackCompany]);

  const handleSave = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!supabase) {
      return setAlert({ type: 'error', text: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.' });
    }
    let parsedInitiatives = [];
    try {
      parsedInitiatives = JSON.parse(initiativesText || '[]');
    } catch {
      return setAlert({ type: 'error', text: 'Initiatives must be valid JSON array.' });
    }
    const { id, created_at, updated_at, ...payload } = company;
    payload.initiatives = parsedInitiatives;
    const { error } = id
      ? await supabase.from('company_profile').update(payload).eq('id', id)
      : await supabase.from('company_profile').insert(payload);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'update', entityType: 'company_profile', entityId: id });
    await refreshPublicData();
    setAlert({ type: 'success', text: 'EV Cyber Academy profile saved.' });
  };

  if (!company) return <p className="text-sm text-[#A1A1AA]">Loading company profile...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">EV Cyber Academy Profile</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Edit positioning, vision, mission, and initiatives. Start/registration dates are intentionally excluded.
        </p>
      </div>

      <AdminAlert message={alert} />

      <form onSubmit={handleSave} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Company Name">
            <input
              className={inputCls}
              value={company.name || ''}
              onChange={(e) => setCompany({ ...company, name: e.target.value })}
            />
          </Field>
          <Field label="Short Name">
            <input
              className={inputCls}
              value={company.short_name || ''}
              onChange={(e) => setCompany({ ...company, short_name: e.target.value })}
            />
          </Field>
        </div>

        <Field label="Positioning">
          <input
            className={inputCls}
            value={company.positioning || ''}
            onChange={(e) => setCompany({ ...company, positioning: e.target.value })}
          />
        </Field>

        <Field label="Summary">
          <textarea
            rows={3}
            className={inputCls}
            value={company.summary || ''}
            onChange={(e) => setCompany({ ...company, summary: e.target.value })}
          />
        </Field>

        <Field label="Vision Statement">
          <textarea
            rows={3}
            className={inputCls}
            value={company.vision || ''}
            onChange={(e) => setCompany({ ...company, vision: e.target.value })}
          />
        </Field>

        <Field label="Mission Statement">
          <textarea
            rows={3}
            className={inputCls}
            value={company.mission || ''}
            onChange={(e) => setCompany({ ...company, mission: e.target.value })}
          />
        </Field>

        <Field label="Initiatives (JSON)" hint='Array of {"title": "...", "description": "..."} objects.'>
          <textarea
            rows={7}
            className={`${inputCls} font-mono text-xs`}
            value={initiativesText}
            onChange={(e) => setInitiativesText(e.target.value)}
          />
        </Field>

        <ImageUploadInput
          label="Company Logo (optional)"
          value={company.logo_url}
          onChange={(url) => setCompany({ ...company, logo_url: url })}
          folder="company"
        />

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]"
        >
          <Save className="h-4 w-4" /> Save Company Profile
        </button>
      </form>
    </div>
  );
}
