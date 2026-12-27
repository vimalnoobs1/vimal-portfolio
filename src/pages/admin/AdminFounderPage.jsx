import { useEffect, useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, ImageUploadInput, inputCls } from '../../components/admin/CrudUI';

export default function AdminFounderPage() {
  const { refreshPublicData, profile: fallbackProfile, founderSections: fallbackSections, education: fallbackEdu } = useSiteData();
  const [alert, setAlert] = useState(null);
  const [profile, setProfile] = useState(null);
  const [sections, setSections] = useState([]);
  const [educations, setEducations] = useState([]);
  const [newSection, setNewSection] = useState({
    slug: '',
    section_type: 'journey',
    title: '',
    subtitle: '',
    step_label: '',
    content: '',
    sort_order: 10
  });
  const [newEdu, setNewEdu] = useState({
    institution: '',
    degree: '',
    field_of_study: '',
    period: '',
    location: '',
    description: ''
  });

  const loadAll = async () => {
    if (!supabase) {
      setProfile(fallbackProfile);
      setSections(fallbackSections || []);
      setEducations(fallbackEdu || []);
      return;
    }
    try {
      const [p, s, e] = await Promise.all([
        supabase.from('profiles').select('*').limit(1).maybeSingle(),
        supabase.from('founder_sections').select('*').order('sort_order', { ascending: true }),
        supabase.from('education').select('*').order('sort_order', { ascending: true })
      ]);
      setProfile(p.data || fallbackProfile);
      setSections(s.data || fallbackSections || []);
      setEducations(e.data || fallbackEdu || []);
    } catch {
      setProfile(fallbackProfile);
      setSections(fallbackSections || []);
      setEducations(fallbackEdu || []);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!supabase) {
      return setAlert({ type: 'error', text: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.' });
    }
    const { id, created_at, updated_at, ...payload } = profile;
    const { error } = id
      ? await supabase.from('profiles').update(payload).eq('id', id)
      : await supabase.from('profiles').insert(payload);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'update', entityType: 'profiles', entityId: id });
    await refreshPublicData();
    await loadAll();
    setAlert({ type: 'success', text: 'Founder profile saved.' });
  };

  const addSection = async (e) => {
    e.preventDefault();
    const slug = (newSection.slug || newSection.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const { error } = await supabase.from('founder_sections').insert({ ...newSection, slug });
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'create', entityType: 'founder_sections', details: { slug } });
    setNewSection({ slug: '', section_type: 'journey', title: '', subtitle: '', step_label: '', content: '', sort_order: 10 });
    await loadAll();
    await refreshPublicData();
    setAlert({ type: 'success', text: 'Founder section added.' });
  };

  const deleteSection = async (id) => {
    const { error } = await supabase.from('founder_sections').delete().eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await loadAll();
    await refreshPublicData();
  };

  const addEdu = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('education').insert(newEdu);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'create', entityType: 'education' });
    setNewEdu({ institution: '', degree: '', field_of_study: '', period: '', location: '', description: '' });
    await loadAll();
    await refreshPublicData();
    setAlert({ type: 'success', text: 'Education entry added.' });
  };

  const deleteEdu = async (id) => {
    const { error } = await supabase.from('education').delete().eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await loadAll();
    await refreshPublicData();
  };

  if (!profile) {
    return <p className="text-sm text-[#A1A1AA]">Loading founder profile...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Founder Profile, Journey &amp; Education</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Manage hero identity, portrait photo, narrative sections, and education entries.
        </p>
      </div>

      <AdminAlert message={alert} />

      {/* Core Profile */}
      <form onSubmit={saveProfile} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-5">
        <h2 className="text-base font-semibold text-white">Profile Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name">
            <input
              className={inputCls}
              value={profile.full_name || ''}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
            />
          </Field>
          <Field label="Location">
            <input
              className={inputCls}
              value={profile.location || ''}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
            />
          </Field>
          <Field label="Primary Role">
            <input
              className={inputCls}
              value={profile.role_primary || ''}
              onChange={(e) => setProfile({ ...profile, role_primary: e.target.value })}
            />
          </Field>
          <Field label="Secondary Role">
            <input
              className={inputCls}
              value={profile.role_secondary || ''}
              onChange={(e) => setProfile({ ...profile, role_secondary: e.target.value })}
            />
          </Field>
        </div>

        <Field label="Headline">
          <input
            className={inputCls}
            value={profile.headline || ''}
            onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
          />
        </Field>

        <Field label="Tagline">
          <input
            className={inputCls}
            value={profile.tagline || ''}
            onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
          />
        </Field>

        <Field label="Short Bio (Home Hero)">
          <textarea
            rows={3}
            className={inputCls}
            value={profile.short_bio || ''}
            onChange={(e) => setProfile({ ...profile, short_bio: e.target.value })}
          />
        </Field>

        <Field label="Full Bio (Founder Page)">
          <textarea
            rows={5}
            className={inputCls}
            value={profile.full_bio || ''}
            onChange={(e) => setProfile({ ...profile, full_bio: e.target.value })}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Public Email (optional)">
            <input
              type="email"
              className={inputCls}
              value={profile.email_public || ''}
              onChange={(e) => setProfile({ ...profile, email_public: e.target.value })}
            />
          </Field>
          <Field label="Resume URL (optional)">
            <input
              type="url"
              className={inputCls}
              value={profile.resume_url || ''}
              onChange={(e) => setProfile({ ...profile, resume_url: e.target.value })}
            />
          </Field>
        </div>

        <ImageUploadInput
          label="Founder Portrait Photo"
          value={profile.photo_url}
          onChange={(url) => setProfile({ ...profile, photo_url: url })}
          folder="founder"
        />

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]"
        >
          <Save className="h-4 w-4" /> Save Profile
        </button>
      </form>

      {/* Founder Sections / Journey */}
      <div className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-5">
        <h2 className="text-base font-semibold text-white">Founder &amp; Journey Sections</h2>
        <div className="divide-y divide-[#27272A]">
          {sections.map((s) => (
            <div key={s.id} className="py-3 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">
                  {s.title}{' '}
                  <span className="ml-2 text-xs font-mono text-[#A1A1AA]">[{s.section_type}]</span>
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-2">{s.content}</p>
              </div>
              <button
                type="button"
                onClick={() => deleteSection(s.id)}
                className="p-1.5 text-zinc-500 hover:text-red-400"
                aria-label="Delete section"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={addSection} className="pt-4 border-t border-[#27272A] space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">Add Section</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              required
              placeholder="Title"
              className={inputCls}
              value={newSection.title}
              onChange={(e) => setNewSection({ ...newSection, title: e.target.value })}
            />
            <select
              className={inputCls}
              value={newSection.section_type}
              onChange={(e) => setNewSection({ ...newSection, section_type: e.target.value })}
            >
              <option value="overview">overview</option>
              <option value="journey">journey</option>
              <option value="milestone">milestone</option>
              <option value="philosophy">philosophy</option>
            </select>
            <input
              placeholder="Step label (e.g. Phase 4)"
              className={inputCls}
              value={newSection.step_label}
              onChange={(e) => setNewSection({ ...newSection, step_label: e.target.value })}
            />
          </div>
          <textarea
            required
            rows={3}
            placeholder="Content..."
            className={inputCls}
            value={newSection.content}
            onChange={(e) => setNewSection({ ...newSection, content: e.target.value })}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#27272A] bg-[#16161B] hover:bg-[#16161B] text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" /> Add Section
          </button>
        </form>
      </div>

      {/* Education */}
      <div className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-5">
        <h2 className="text-base font-semibold text-white">Education Entries</h2>
        <div className="divide-y divide-[#27272A]">
          {educations.map((ed) => (
            <div key={ed.id} className="py-3 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">{ed.degree}</p>
                <p className="text-xs text-[#A1A1AA]">{ed.institution}</p>
              </div>
              <button
                type="button"
                onClick={() => deleteEdu(ed.id)}
                className="p-1.5 text-zinc-500 hover:text-red-400"
                aria-label="Delete education"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={addEdu} className="pt-4 border-t border-[#27272A] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              required
              placeholder="Degree / Program"
              className={inputCls}
              value={newEdu.degree}
              onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
            />
            <input
              required
              placeholder="Institution"
              className={inputCls}
              value={newEdu.institution}
              onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })}
            />
            <input
              placeholder="Field of study"
              className={inputCls}
              value={newEdu.field_of_study}
              onChange={(e) => setNewEdu({ ...newEdu, field_of_study: e.target.value })}
            />
            <input
              placeholder="Period (optional)"
              className={inputCls}
              value={newEdu.period}
              onChange={(e) => setNewEdu({ ...newEdu, period: e.target.value })}
            />
          </div>
          <textarea
            rows={2}
            placeholder="Description"
            className={inputCls}
            value={newEdu.description}
            onChange={(e) => setNewEdu({ ...newEdu, description: e.target.value })}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#27272A] bg-[#16161B] hover:bg-[#16161B] text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" /> Add Education
          </button>
        </form>
      </div>
    </div>
  );
}
