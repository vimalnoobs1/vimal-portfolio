import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { AdminAlert, inputCls } from '../../components/admin/CrudUI';

export default function AdminEnquiriesPage() {
  const [messages, setMessages] = useState([]);
  const [alert, setAlert] = useState(null);

  const load = async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return setAlert({ type: 'error', text: error.message });
    setMessages(data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await logAdminActivity({ action: 'update_status', entityType: 'contact_messages', entityId: id, details: { status } });
    await load();
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from('contact_messages').delete().eq('id', id);
    if (error) return setAlert({ type: 'error', text: error.message });
    await load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Enquiries</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Private messages submitted via the public `/contact` form.
        </p>
      </div>
      <AdminAlert message={alert} />

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="rounded-xl border border-[#27272A] bg-[#121216] p-8 text-center text-sm text-[#A1A1AA]">
            No enquiries received yet.
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="rounded-xl border border-[#27272A] bg-[#121216] p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">{msg.subject}</h2>
                  <p className="text-xs text-[#A1A1AA]">
                    {msg.name} · <a href={`mailto:${msg.email}`} className="underline">{msg.email}</a> ·{' '}
                    {new Date(msg.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={msg.status}
                    onChange={(e) => updateStatus(msg.id, e.target.value)}
                    className={`${inputCls} w-28 py-1 text-xs`}
                  >
                    <option value="new">new</option>
                    <option value="read">read</option>
                    <option value="replied">replied</option>
                    <option value="archived">archived</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    className="p-1.5 text-zinc-500 hover:text-red-400"
                    aria-label="Delete message"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-zinc-300 whitespace-pre-line border-t border-[#27272A] pt-3">
                {msg.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
