import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Mail, MapPin, Terminal } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useSiteData } from '../context/SiteDataContext';

export default function ContactPage() {
  const { profile } = useSiteData();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all fields before sending.' });
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setStatus({
        type: 'error',
        text: 'Contact backend is not connected yet. Add your Supabase environment variables to enable message storage.'
      });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim()
      });

      if (error) throw error;

      setForm({ name: '', email: '', subject: '', message: '' });
      setStatus({
        type: 'success',
        text: 'Transmission received. Your message has been stored privately for review.'
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Unable to send your message right now. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#08080A] text-[#F4F4F5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
                // SECURE_CHANNEL
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Get in Touch
              </h1>
              <p className="mt-3 text-[#A1A1AA] leading-relaxed">
                Reach out for collaborations, practical cybersecurity training inquiries, or connecting with Vimal R and EV Cyber Academy Private Limited.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#27272A]">
              {profile.location && (
                <div className="flex items-center gap-3 text-sm font-mono text-slate-300">
                  <MapPin className="h-4 w-4 text-red-400" />
                  <span>{profile.location}</span>
                </div>
              )}
              {profile.email_public && (
                <div className="flex items-center gap-3 text-sm font-mono text-slate-300">
                  <Mail className="h-4 w-4 text-red-400" />
                  <a href={`mailto:${profile.email_public}`} className="hover:text-red-400 transition-colors">
                    {profile.email_public}
                  </a>
                </div>
              )}
              <div className="rounded-xl border border-[#27272A] bg-[#121216] p-4 text-xs font-mono text-[#A1A1AA] leading-relaxed">
                <Terminal className="h-3.5 w-3.5 text-red-400 inline mr-1.5" />
                Submissions are stored in a private RLS-protected database table accessible only to the administrator.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#27272A] bg-[#121216] p-6 sm:p-8 space-y-5 hacker-glow"
            >
              {status.text && (
                <div
                  className={`flex items-start gap-2.5 p-3.5 rounded-lg text-sm font-mono ${
                    status.type === 'success'
                      ? 'bg-red-600/10 border border-red-600/40 text-red-300'
                      : 'bg-rose-500/10 border border-rose-500/40 text-rose-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-[#27272A] bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#27272A] bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What is this regarding?"
                  className="w-full rounded-lg border border-[#27272A] bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#DC2626]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                  className="w-full rounded-lg border border-[#27272A] bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#DC2626] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#DC2626] text-white font-mono text-sm font-semibold hover:bg-[#EF4444] disabled:opacity-60 transition-colors"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'transmitting...' : './send_message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
