import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext(null);
const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN?.trim() || '4101';
const PIN_STORAGE_KEY = 'vimal_admin_pin_unlocked';

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [adminRecord, setAdminRecord] = useState(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAdminAccess = useCallback(async (authUser) => {
    if (!supabase || !authUser) {
      return false;
    }
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('id, user_id, email, full_name, role, is_active')
        .eq('user_id', authUser.id)
        .eq('role', 'super_admin')
        .eq('is_active', true)
        .maybeSingle();

      if (error || !data) {
        return false;
      }
      setAdminRecord(data);
      setIsSuperAdmin(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const pinUnlocked = sessionStorage.getItem(PIN_STORAGE_KEY) === 'true';
      if (pinUnlocked) {
        setUser({ id: 'pin-super-admin', email: 'vimal@evcyber.local' });
        setAdminRecord({ full_name: 'Vimal R', role: 'super_admin', is_active: true });
        setIsSuperAdmin(true);
      }

      if (isSupabaseConfigured && supabase) {
        const {
          data: { session: currentSession }
        } = await supabase.auth.getSession();
        if (!mounted) return;
        if (currentSession?.user) {
          setSession(currentSession);
          setUser(currentSession.user);
          await checkAdminAccess(currentSession.user);
        }
      }

      if (mounted) setLoading(false);
    };

    init();

    if (!isSupabaseConfigured || !supabase) {
      return () => {
        mounted = false;
      };
    }

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!mounted) return;
      if (nextSession?.user) {
        setSession(nextSession);
        setUser(nextSession.user);
        await checkAdminAccess(nextSession.user);
      }
      if (mounted) setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [checkAdminAccess]);

  const signInWithPin = async (pin) => {
    const cleaned = String(pin || '').trim();
    if (cleaned !== ADMIN_PIN) {
      throw new Error('ACCESS DENIED: Invalid security PIN.');
    }

    // Optional silent Supabase Auth session if service credentials are configured in env
    const serviceEmail = import.meta.env.VITE_ADMIN_EMAIL?.trim();
    const servicePassword = import.meta.env.VITE_ADMIN_PASSWORD?.trim();
    if (isSupabaseConfigured && supabase && serviceEmail && servicePassword) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: serviceEmail,
        password: servicePassword
      });
      if (!error && data?.user) {
        setSession(data.session);
        setUser(data.user);
        await checkAdminAccess(data.user);
      }
    }

    sessionStorage.setItem(PIN_STORAGE_KEY, 'true');
    setUser((prev) => prev || { id: 'pin-super-admin', email: 'vimal@evcyber.local' });
    setAdminRecord((prev) => prev || { full_name: 'Vimal R', role: 'super_admin', is_active: true });
    setIsSuperAdmin(true);
    return true;
  };

  const signOut = async () => {
    sessionStorage.removeItem(PIN_STORAGE_KEY);
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
    setSession(null);
    setUser(null);
    setAdminRecord(null);
    setIsSuperAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        adminRecord,
        isSuperAdmin,
        loading,
        isSupabaseConfigured,
        signInWithPin,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
