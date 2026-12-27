import { useState } from 'react';
import { CheckCircle2, AlertCircle, Upload, Loader2 } from 'lucide-react';
import { uploadMediaFile } from '../../lib/supabase';

export function AdminAlert({ message }) {
  if (!message?.text) return null;
  const ok = message.type === 'success';
  return (
    <div
      className={`flex items-start gap-2.5 px-4 py-3 rounded-lg text-sm border font-mono ${
        ok
          ? 'bg-zinc-900 border-zinc-700 text-zinc-100'
          : 'bg-red-600/10 border-red-600/40 text-red-300'
      }`}
    >
      {ok ? (
        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-red-400" />
      ) : (
        <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-red-400" />
      )}
      <span>{message.text}</span>
    </div>
  );
}

export function Field({ label, hint, children }) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-zinc-500 mt-1">{hint}</p>}
    </div>
  );
}

export const inputCls =
  'w-full rounded-lg border border-[#27272A] bg-[#0D0D11] px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/40';

export function ImageUploadInput({ label, value, onChange, folder = 'general' }) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const { publicUrl } = await uploadMediaFile(file, folder);
      onChange(publicUrl);
    } catch (error) {
      setErr(error.message || 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <Field label={label}>
      <div className="space-y-2">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="url"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... or upload an image"
            className={inputCls}
          />
          <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#27272A] bg-[#16161B] hover:border-red-600/50 text-xs font-mono font-medium text-zinc-200 cursor-pointer shrink-0 transition-colors">
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin text-red-400" /> : <Upload className="h-3.5 w-3.5 text-red-400" />}
            {uploading ? 'Uploading...' : 'Upload'}
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
          </label>
        </div>
        {err && <p className="text-xs text-red-400">{err}</p>}
        {value && (
          <img
            src={value}
            alt="Preview"
            className="h-24 w-auto rounded-lg border border-[#27272A] object-cover bg-[#0D0D11]"
          />
        )}
      </div>
    </Field>
  );
}
