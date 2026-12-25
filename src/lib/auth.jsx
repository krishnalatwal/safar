// Customer auth: Supabase Auth (Google + email OTP), sign-in modal state.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSupabase } from './supabase.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // { reason, next } | null

  useEffect(() => {
    let sub;
    getSupabase().then(async (supabase) => {
      if (!supabase) { setLoading(false); return; }
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
      setLoading(false);
      sub = supabase.auth.onAuthStateChange((_e, session) => {
        setUser(session?.user ?? null);
        if (session?.user) setModal(null);
      }).data.subscription;
    });
    return () => sub?.unsubscribe();
  }, []);

  const openSignIn = useCallback((reason = 'Sign in to continue', next = null) => {
    setModal({ reason, next });
  }, []);
  const closeSignIn = useCallback(() => setModal(null), []);

  const signInWithGoogle = useCallback(async () => {
    const supabase = await getSupabase();
    const next = modal?.next || window.location.pathname;
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}${next}` },
    });
  }, [modal]);

  const sendOtp = useCallback(async (email) => {
    const supabase = await getSupabase();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true },
    });
    return error;
  }, []);

  const verifyOtp = useCallback(async (email, token) => {
    const supabase = await getSupabase();
    const { error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });
    return error;
  }, []);

  const signOut = useCallback(async () => {
    const supabase = await getSupabase();
    await supabase.auth.signOut();
    setUser(null);
  }, []);

  const accessToken = useCallback(async () => {
    const supabase = await getSupabase();
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token ?? null;
  }, []);

  const value = useMemo(
    () => ({ user, loading, modal, openSignIn, closeSignIn, signInWithGoogle, sendOtp, verifyOtp, signOut, accessToken }),
    [user, loading, modal, openSignIn, closeSignIn, signInWithGoogle, sendOtp, verifyOtp, signOut, accessToken]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
