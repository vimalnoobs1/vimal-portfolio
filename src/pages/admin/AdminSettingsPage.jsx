import { useEffect, useState } from 'react';
import { Save, Upload, Copy, Loader2 } from 'lucide-react';
import { supabase, uploadMediaFile, logAdminActivity, STORAGE_BUCKET } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminAlert, Field, ImageUploadInput, inputCls } from '../../components/admin/CrudUI';

export default function AdminSettingsPage() {
  const { refreshPublicData } = useSiteData();
  const [settings, setSettings] = useState(null);
  const [alert, setAlert] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const loadFiles = async () => {
    try {
      const { data } = await supabase.storage.from(STORAGE_BUCKET).list('media-manager', {
        limit: 30,
        sortBy: { column: 'created_at', order: 'desc' }
      });
      if (data) {
        setUploadedFiles(
          data
            .filter((f) => f.name && f.name !== '.emptyFolderPlaceholder')
            .map((f) => ({
              name: f.name,
              url: supabase.storage.from(STORAGE_BUCKET).getPublicUrl(`media-manager/${f.name}`).data.publicUrl
            }))
        );
      }
    } catch {
      // Bucket may not exist yet
    }
  };

  useEffect(() => {
    if (!supabase) {
      setSettings({
        setting_key: 'global',
        site_title: 'Vimal R',
        seo_title: '',
        seo_description: '',
        seo_keywords: '',
        logo_url: '',
        logo_text: 'Vimal R',
        footer_text: '',
        footer_note: '',
        show_blog_nav: false,
        show_resume_nav: false
      });
      return;
    }
    supabase
      .from('site_settings')
      .select('*')
      .eq('setting_key', 'global')
      .maybeSingle()
      .then(({ data }) => {
        setSettings(
          data || {
            setting_key: 'global',
            site_title: 'Vimal R',
            seo_title: '',
            seo_description: '',
            seo_keywords: '',
            logo_url: '',
            logo_text: 'Vimal R',
            footer_text: '',
            footer_note: '',
            show_blog_nav: false,
            show_resume_nav: false
          }
        );
      })
      .catch(() => {
        setSettings({
          setting_key: 'global',
          site_title: 'Vimal R',
          seo_title: '',
          seo_description: '',
          seo_keywords: '',
          logo_url: '',
          logo_text: 'Vimal R',
          footer_text: '',
          footer_note: '',
          show_blog_nav: false,
          show_resume_nav: false
        });
      });
    loadFiles();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!supabase) {
      return setAlert({ type: 'error', text: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.' });
    }
    const { id, created_at, updated_at, ...payload } = settings;
    const { error } = id
      ? await supabase.from('site_settings').update(payload).eq('id', id)
      : await supabase.from('site_settings').insert(payload);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'update', entityType: 'site_settings', entityId: id });
    await refreshPublicData();
    setAlert({ type: 'success', text: 'Site settings saved.' });
  };

  const handleUploadAsset = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setAlert(null);
    try {
      await uploadMediaFile(file, 'media-manager');
      await loadFiles();
      setAlert({ type: 'success', text: 'Image uploaded to Supabase Storage.' });
    } catch (err) {
      setAlert({ type: 'error', text: err.message || 'Upload failed.' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (!settings) return <p className="text-sm text-[#A1A1AA]">Loading settings...</p>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings &amp; Media Manager</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Configure SEO metadata, logo, navigation toggles, footer text, and Supabase Storage media assets.
        </p>
      </div>
      <AdminAlert message={alert} />

      <form onSubmit={handleSave} className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-5">
        <h2 className="text-base font-semibold text-white">SEO, Branding &amp; Navigation</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Logo Text">
            <input className={inputCls} value={settings.logo_text || ''} onChange={(e) => setSettings({ ...settings, logo_text: e.target.value })} />
          </Field>
          <Field label="Site Title">
            <input className={inputCls} value={settings.site_title || ''} onChange={(e) => setSettings({ ...settings, site_title: e.target.value })} />
          </Field>
        </div>

        <Field label="SEO Title">
          <input className={inputCls} value={settings.seo_title || ''} onChange={(e) => setSettings({ ...settings, seo_title: e.target.value })} />
        </Field>
        <Field label="SEO Description">
          <textarea rows={2} className={inputCls} value={settings.seo_description || ''} onChange={(e) => setSettings({ ...settings, seo_description: e.target.value })} />
        </Field>
        <Field label="SEO Keywords">
          <input className={inputCls} value={settings.seo_keywords || ''} onChange={(e) => setSettings({ ...settings, seo_keywords: e.target.value })} />
        </Field>

        <ImageUploadInput
          label="Logo Image (optional)"
          value={settings.logo_url}
          onChange={(url) => setSettings({ ...settings, logo_url: url })}
          folder="branding"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Footer Text">
            <input className={inputCls} value={settings.footer_text || ''} onChange={(e) => setSettings({ ...settings, footer_text: e.target.value })} />
          </Field>
          <Field label="Footer Note">
            <input className={inputCls} value={settings.footer_note || ''} onChange={(e) => setSettings({ ...settings, footer_note: e.target.value })} />
          </Field>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-zinc-300 pt-1">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={Boolean(settings.show_blog_nav)} onChange={(e) => setSettings({ ...settings, show_blog_nav: e.target.checked })} />
            Show Blog in Navigation
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={Boolean(settings.show_resume_nav)} onChange={(e) => setSettings({ ...settings, show_resume_nav: e.target.checked })} />
            Show Resume in Navigation
          </label>
        </div>

        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444]">
          <Save className="h-4 w-4" /> Save Settings
        </button>
      </form>

      {/* Media Manager */}
      <div className="rounded-xl border border-[#27272A] bg-[#121216] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">Media Manager</h2>
            <p className="text-xs text-[#A1A1AA]">Upload founder photos and project images to Supabase Storage (`{STORAGE_BUCKET}` bucket).</p>
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#27272A] bg-[#16161B] hover:bg-[#16161B] text-xs font-medium text-zinc-200 cursor-pointer">
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input type="file" accept="image/*" onChange={handleUploadAsset} className="hidden" disabled={uploading} />
          </label>
        </div>

        {uploadedFiles.length === 0 ? (
          <p className="text-sm text-[#A1A1AA]">No files in `media-manager/` yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {uploadedFiles.map((file) => (
              <div key={file.name} className="rounded-lg border border-[#27272A] overflow-hidden bg-[#16161B]">
                <img src={file.url} alt={file.name} className="h-24 w-full object-cover" />
                <div className="p-2 flex items-center justify-between gap-1">
                  <span className="text-[10px] text-[#A1A1AA] truncate">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(file.url);
                      setAlert({ type: 'success', text: 'Copied image URL to clipboard.' });
                    }}
                    className="p-1 text-[#A1A1AA] hover:text-white shrink-0"
                    title="Copy URL"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
