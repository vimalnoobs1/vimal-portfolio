import { useState } from 'react';
import { Check, Eye, Sparkles, Palette } from 'lucide-react';
import { supabase, logAdminActivity } from '../../lib/supabase';
import { useSiteData } from '../../context/SiteDataContext';
import { TEMPLATE_CATEGORIES, TEMPLATE_PRESETS } from '../../lib/templatePresets';
import { AdminAlert } from '../../components/admin/CrudUI';

export default function AdminTemplatesPage() {
  const {
    activeTemplateId,
    setLocalActiveTemplate,
    refreshPublicData
  } = useSiteData();
  const [category, setCategory] = useState('all');
  const [activatingId, setActivatingId] = useState(null);
  const [alert, setAlert] = useState(null);

  const filtered =
    category === 'all'
      ? TEMPLATE_PRESETS
      : TEMPLATE_PRESETS.filter((t) => t.category === category);

  const handleActivate = async (template) => {
    setAlert(null);
    setActivatingId(template.id);
    try {
      // Apply immediately in UI & localStorage for instant feedback
      setLocalActiveTemplate(template.id);

      if (supabase) {
        const { data: existing } = await supabase
          .from('site_settings')
          .select('id')
          .eq('setting_key', 'global')
          .maybeSingle();

        const payload = {
          setting_key: 'global',
          active_template_id: template.id
        };

        const { error } = existing?.id
          ? await supabase
              .from('site_settings')
              .update({ active_template_id: template.id })
              .eq('id', existing.id)
          : await supabase.from('site_settings').insert(payload);

        if (error) {
          setAlert({
            type: 'error',
            text: `Applied locally, but Supabase save failed: ${error.message}`
          });
          return;
        }

        await logAdminActivity({
          action: 'activate_template',
          entityType: 'site_settings',
          details: { active_template_id: template.id }
        });
        await refreshPublicData();
      }

      setAlert({
        type: 'success',
        text: `Template "${template.name}" (${template.id}) is now live across the public website.`
      });
    } catch (err) {
      setAlert({
        type: 'error',
        text: err?.message || 'Unable to activate template.'
      });
    } finally {
      setActivatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-red-400 mb-1">
            <Palette className="h-3.5 w-3.5" /> 24 Cyber Templates Engine
          </div>
          <h1 className="text-2xl font-bold text-white">Templates</h1>
          <p className="text-sm text-[#A1A1AA] mt-1">
            Preview and switch the live public website theme instantaneously — powered by CSS custom properties.
          </p>
        </div>

        <div className="rounded-lg border border-[#27272A] bg-[#121216] px-3.5 py-2 text-xs font-mono text-[#A1A1AA]">
          Live:{' '}
          <span className="text-white font-semibold">{activeTemplateId}</span>
        </div>
      </div>

      <AdminAlert message={alert} />

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#27272A] pb-3">
        {TEMPLATE_CATEGORIES.map((tab) => {
          const isSelected = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-mono transition-colors ${
                isSelected
                  ? 'bg-red-600/15 text-red-400 border border-red-600/40'
                  : 'bg-[#121216] text-[#A1A1AA] border border-[#27272A] hover:text-white hover:border-zinc-600'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((tpl) => {
          const isActive = tpl.id === activeTemplateId;
          const v = tpl.vars;
          const accentFg = v['--accent-fg'] || '#FFFFFF';

          return (
            <div
              key={tpl.id}
              className={`rounded-xl border bg-[#121216] overflow-hidden flex flex-col justify-between transition-all ${
                isActive
                  ? 'border-red-500 shadow-[0_0_24px_-10px_rgba(220,38,38,0.45)]'
                  : 'border-[#27272A] hover:border-zinc-600'
              }`}
            >
              {/* Live Mini Visual Preview */}
              <div
                className="p-4 border-b border-[#27272A] relative"
                style={{ backgroundColor: v['--bg-primary'] }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: v['--accent'] }}
                    />
                    <span
                      className="text-[10px] font-mono uppercase tracking-wider"
                      style={{ color: v['--text-muted'] }}
                    >
                      {tpl.categoryLabel}
                    </span>
                  </div>
                  {isActive && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-red-600 text-white">
                      <Check className="h-2.5 w-2.5" /> Active
                    </span>
                  )}
                </div>

                {/* Mini layout mockup */}
                <div
                  className="p-3 border space-y-2.5"
                  style={{
                    backgroundColor: v['--surface-card'],
                    borderColor: v['--border-subtle'],
                    borderRadius: v['--radius-card']
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="h-2.5 w-20 rounded-sm"
                      style={{ backgroundColor: v['--text-primary'] }}
                    />
                    <div
                      className="h-4 px-1.5 flex items-center text-[9px] font-mono font-bold"
                      style={{
                        backgroundColor: v['--accent-soft'],
                        color: v['--accent-bright'],
                        border: `1px solid ${v['--border-accent']}`,
                        borderRadius: '4px'
                      }}
                    >
                      800+
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div
                      className="p-2 border"
                      style={{
                        backgroundColor: v['--bg-secondary'],
                        borderColor: v['--border-subtle'],
                        borderRadius: '6px'
                      }}
                    >
                      <div
                        className="text-[11px] font-mono font-bold"
                        style={{ color: v['--text-primary'] }}
                      >
                        50+
                      </div>
                      <div
                        className="text-[8px] font-mono"
                        style={{ color: v['--text-muted'] }}
                      >
                        Labs
                      </div>
                    </div>
                    <div
                      className="p-2 border"
                      style={{
                        backgroundColor: v['--accent-soft'],
                        borderColor: v['--border-accent'],
                        borderRadius: '6px'
                      }}
                    >
                      <div
                        className="text-[11px] font-mono font-bold"
                        style={{ color: v['--accent-bright'] }}
                      >
                        VR
                      </div>
                      <div
                        className="text-[8px] font-mono"
                        style={{ color: v['--text-muted'] }}
                      >
                        {tpl.layoutVariant}
                      </div>
                    </div>
                  </div>
                  <div
                    className="h-5 w-24 flex items-center justify-center text-[8px] font-mono font-semibold"
                    style={{
                      backgroundColor: v['--accent'],
                      color: accentFg,
                      borderRadius: v['--radius-btn']
                    }}
                  >
                    Activate
                  </div>
                </div>
              </div>

              {/* Metadata & Actions */}
              <div className="p-4 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-white">{tpl.name}</h2>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {tpl.layoutVariant}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-zinc-500 mt-0.5">{tpl.id}</p>
                  <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`/?preview_template=${encodeURIComponent(tpl.id)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#27272A] bg-[#16161B] text-xs font-mono text-zinc-200 hover:border-red-600/50 hover:text-white transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" /> Live Preview
                  </a>
                  <button
                    type="button"
                    disabled={isActive || activatingId === tpl.id}
                    onClick={() => handleActivate(tpl)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-semibold transition-colors ${
                      isActive
                        ? 'bg-zinc-800 text-zinc-400 cursor-default'
                        : 'bg-[#DC2626] text-white hover:bg-[#EF4444]'
                    }`}
                  >
                    {isActive ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Live
                      </>
                    ) : activatingId === tpl.id ? (
                      'Saving...'
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" /> Activate
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
