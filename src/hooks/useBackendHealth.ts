import { useCallback, useEffect, useState } from 'react';
import { isConfigured, supabaseKey, supabaseUrl } from '../lib/supabase';

/** Pings the auth health endpoint once at startup (and on retry). 'down' = unreachable or paused. */
export function useBackendHealth() {
  const [state, setState] = useState<'checking' | 'ok' | 'down'>(isConfigured ? 'checking' : 'ok');
  const check = useCallback(async () => {
    if (!isConfigured) return;
    setState((s) => (s === 'ok' ? s : 'checking'));
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 10000);
    try {
      const r = await fetch(`${supabaseUrl}/auth/v1/health`, { headers: { apikey: supabaseKey }, signal: ctl.signal });
      setState(r.ok ? 'ok' : 'down');
    } catch {
      setState('down');
    } finally { clearTimeout(t); }
  }, []);
  useEffect(() => { void check(); }, [check]);
  return { state, retry: check };
}
