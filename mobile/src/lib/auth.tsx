/** Who is signed in. The session token lives in the Keychain / Keystore (SecureStore), never in AsyncStorage. */
import { useQueryClient } from "@tanstack/react-query";
import { getCalendars } from "expo-localization";
import * as SecureStore from "expo-secure-store";
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { api, PLATFORM, setToken, setUnauthorizedHandler, type Plan, type Session, type User } from "@/lib/api";

const KEY = "endureqr.session";

type Auth = {
  ready: boolean;
  user: User | null;
  plan: Plan | null;
  /** `quiet`: an automatic check that must not email a fresh confirmation link when the account isn't confirmed yet. */
  signIn: (email: string, password: string, opts?: { quiet?: boolean }) => Promise<void>;
  signOut: () => Promise<void>;
  /** After deleting the account: forget the session locally without calling the API. */
  forget: () => Promise<void>;
  /** Reads the account and plan again (e.g. after a purchase) and returns them. */
  refresh: () => Promise<{ user: User; plan: Plan }>;
};

const Ctx = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);

  const forget = useCallback(async () => {
    setToken(null);
    setUser(null);
    setPlan(null);
    qc.clear();
    await SecureStore.deleteItemAsync(KEY).catch(() => {});
  }, [qc]);

  const refresh = useCallback(async () => {
    const me = await api<{ user: User; plan: Plan }>("/v1/me");
    setUser(me.user);
    setPlan(me.plan);
    return me;
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => void forget());
    (async () => {
      const saved = await SecureStore.getItemAsync(KEY).catch(() => null);
      if (saved) {
        setToken(saved);
        try {
          await refresh();
        } catch (e) {
          // offline: keep the token and try again later; a 401 has already cleared it
          if ((e as { status?: number }).status === 401) await forget();
        }
      }
      setReady(true);
    })();
    return () => setUnauthorizedHandler(null);
  }, [forget, refresh]);

  const signIn = useCallback(
    async (email: string, password: string, opts?: { quiet?: boolean }) => {
      const s = await api<Session>("/v1/auth/login", { body: { email, password, platform: PLATFORM, quiet: opts?.quiet || undefined }, auth: false });
      await SecureStore.setItemAsync(KEY, s.token);
      setToken(s.token);
      setUser(s.user);
      setPlan(s.plan);
      qc.clear();
      // scans are grouped by the user's own day, so tell the API this phone's time zone
      const tz = getCalendars()[0]?.timeZone;
      if (tz) api("/v1/me", { method: "PATCH", body: { timezone: tz } }).catch(() => {});
    },
    [qc],
  );

  const signOut = useCallback(async () => {
    await api("/v1/auth/logout", { method: "POST" }).catch(() => {});
    await forget();
  }, [forget]);

  const value = useMemo(() => ({ ready, user, plan, signIn, signOut, forget, refresh }), [ready, user, plan, signIn, signOut, forget, refresh]);
  return <Ctx value={value}>{children}</Ctx>;
}

export function useAuth() {
  const a = use(Ctx);
  if (!a) throw new Error("useAuth outside AuthProvider");
  return a;
}
