import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  DEFAULT_PROFILE,
  DEFAULT_FOUNDER_SECTIONS,
  DEFAULT_EDUCATION,
  DEFAULT_COMPANY,
  DEFAULT_TECHNICAL_SECTIONS,
  DEFAULT_SKILLS,
  DEFAULT_TOOLS,
  DEFAULT_PROJECTS,
  DEFAULT_LAB_STATS,
  DEFAULT_RESEARCH_POSTS,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_SITE_SETTINGS
} from '../lib/defaultData';
import {
  DEFAULT_TEMPLATE_ID,
  applyTemplateToDocument,
  getTemplateById
} from '../lib/templatePresets';

const LOCAL_TEMPLATE_KEY = 'vimal_active_template_id';

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [founderSections, setFounderSections] = useState(DEFAULT_FOUNDER_SECTIONS);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [company, setCompany] = useState(DEFAULT_COMPANY);
  const [technicalSections, setTechnicalSections] = useState(DEFAULT_TECHNICAL_SECTIONS);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [tools, setTools] = useState(DEFAULT_TOOLS);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [labStats, setLabStats] = useState(DEFAULT_LAB_STATS);
  const [researchPosts, setResearchPosts] = useState(DEFAULT_RESEARCH_POSTS);
  const [socialLinks, setSocialLinks] = useState(DEFAULT_SOCIAL_LINKS);
  const [settings, setSettings] = useState(() => {
    const savedLocal =
      typeof window !== 'undefined' ? window.localStorage.getItem(LOCAL_TEMPLATE_KEY) : null;
    return savedLocal
      ? { ...DEFAULT_SITE_SETTINGS, active_template_id: savedLocal }
      : DEFAULT_SITE_SETTINGS;
  });
  const [previewTemplateId, setPreviewTemplateId] = useState(() => {
    if (typeof window === 'undefined') return null;
    const param = new URLSearchParams(window.location.search).get('preview_template');
    return param || null;
  });
  const [loading, setLoading] = useState(isSupabaseConfigured);

  const refreshPublicData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    try {
      const [
        profileRes,
        founderRes,
        eduRes,
        companyRes,
        techRes,
        skillsRes,
        toolsRes,
        projectsRes,
        labsRes,
        researchRes,
        socialRes,
        settingsRes
      ] = await Promise.all([
        supabase.from('profiles').select('*').eq('is_published', true).limit(1).maybeSingle(),
        supabase.from('founder_sections').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('education').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('company_profile').select('*').eq('is_published', true).limit(1).maybeSingle(),
        supabase.from('technical_sections').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('skills').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('tools').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('projects').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('lab_statistics').select('*').eq('metric_key', 'offensive_labs').eq('is_published', true).maybeSingle(),
        supabase
          .from('research_posts')
          .select('*')
          .eq('is_published', true)
          .eq('is_approved', true)
          .order('created_at', { ascending: false }),
        supabase.from('social_links').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('site_settings').select('*').eq('setting_key', 'global').maybeSingle()
      ]);

      if (profileRes.data) setProfile(profileRes.data);
      if (founderRes.data?.length) setFounderSections(founderRes.data);
      if (eduRes.data?.length) setEducation(eduRes.data);
      if (companyRes.data) setCompany(companyRes.data);
      if (techRes.data?.length) setTechnicalSections(techRes.data);
      if (skillsRes.data?.length) setSkills(skillsRes.data);
      if (toolsRes.data?.length) setTools(toolsRes.data);
      if (projectsRes.data?.length) setProjects(projectsRes.data);
      if (labsRes.data) setLabStats(labsRes.data);
      if (researchRes.data) setResearchPosts(researchRes.data);
      if (socialRes.data) setSocialLinks(socialRes.data);
      if (settingsRes.data) {
        const merged = {
          ...DEFAULT_SITE_SETTINGS,
          ...settingsRes.data,
          active_template_id:
            settingsRes.data.active_template_id ||
            window.localStorage.getItem(LOCAL_TEMPLATE_KEY) ||
            DEFAULT_TEMPLATE_ID
        };
        setSettings(merged);
      }
    } catch {
      // Keep default fallback content cleanly on transient errors
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  // Sync URL query param ?preview_template= when navigating
  useEffect(() => {
    const syncPreviewFromUrl = () => {
      const param = new URLSearchParams(window.location.search).get('preview_template');
      setPreviewTemplateId(param || null);
    };
    window.addEventListener('popstate', syncPreviewFromUrl);
    return () => window.removeEventListener('popstate', syncPreviewFromUrl);
  }, []);

  const activeTemplateId = settings?.active_template_id || DEFAULT_TEMPLATE_ID;
  const effectiveTemplateId = previewTemplateId || activeTemplateId;
  const activeTemplate = getTemplateById(effectiveTemplateId);

  // Apply active or previewed template CSS variables immediately
  useEffect(() => {
    applyTemplateToDocument(effectiveTemplateId);
  }, [effectiveTemplateId]);

  const setLocalActiveTemplate = useCallback((templateId) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCAL_TEMPLATE_KEY, templateId);
    }
    setSettings((prev) => ({
      ...prev,
      active_template_id: templateId
    }));
  }, []);

  const clearPreviewTemplate = useCallback(() => {
    setPreviewTemplateId(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('preview_template');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }, []);

  // Apply SEO metadata dynamically from site_settings
  useEffect(() => {
    if (settings?.seo_title) {
      document.title = settings.seo_title;
    }
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag && settings?.seo_description) {
      descTag.setAttribute('content', settings.seo_description);
    }
  }, [settings]);

  return (
    <SiteDataContext.Provider
      value={{
        profile,
        founderSections,
        education,
        company,
        technicalSections,
        skills,
        tools,
        projects,
        labStats,
        researchPosts,
        socialLinks,
        settings,
        activeTemplateId,
        activeTemplate,
        previewTemplateId,
        setPreviewTemplateId,
        clearPreviewTemplate,
        setLocalActiveTemplate,
        loading,
        isSupabaseConfigured,
        refreshPublicData
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteDataProvider');
  return ctx;
}
