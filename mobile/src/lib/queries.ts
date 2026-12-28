import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api, type Analytics, type AppConfig, type CodeInput, type DashCode, type Plan } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export const useConfig = () => useQuery({ queryKey: ["config"], queryFn: () => api<AppConfig>("/v1/config", { auth: false }), staleTime: 60 * 60_000 });

export function useCodes(kind?: "link" | "card") {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["codes", kind ?? "all"],
    queryFn: async () => (await api<{ codes: DashCode[] }>(`/v1/codes${kind ? `?kind=${kind}` : ""}`)).codes,
    enabled: !!user,
  });
}

export function useCode(id: string) {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useQuery({
    queryKey: ["code", id],
    queryFn: async () => (await api<{ code: DashCode }>(`/v1/codes/${id}`)).code,
    enabled: !!user && !!id,
    // open instantly from the list, then refresh
    initialData: () => qc.getQueriesData<DashCode[]>({ queryKey: ["codes"] }).flatMap(([, list]) => list ?? []).find((c) => c.id === id),
  });
}

export function useAnalytics(range: 7 | 30 | 90, code = "all") {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["analytics", range, code],
    queryFn: () => api<Analytics>(`/v1/analytics?range=${range}&code=${encodeURIComponent(code)}`),
    enabled: !!user,
  });
}

export function useBilling() {
  const { user } = useAuth();
  return useQuery({ queryKey: ["billing"], queryFn: () => api<{ plan: Plan }>("/v1/billing"), enabled: !!user });
}

function useInvalidate() {
  const qc = useQueryClient();
  const { refresh } = useAuth();
  return () => {
    qc.invalidateQueries({ queryKey: ["codes"] });
    qc.invalidateQueries({ queryKey: ["analytics"] });
    refresh().catch(() => {});
  };
}

export function useCreateCode() {
  const done = useInvalidate();
  return useMutation({
    mutationFn: async (input: CodeInput) => (await api<{ code: DashCode }>("/v1/codes", { body: input })).code,
    onSuccess: done,
  });
}

export function useUpdateCode(id: string) {
  const qc = useQueryClient();
  const done = useInvalidate();
  return useMutation({
    mutationFn: async (patch: CodeInput) => (await api<{ code: DashCode }>(`/v1/codes/${id}`, { method: "PATCH", body: patch })).code,
    onSuccess: (code) => {
      qc.setQueryData(["code", id], code);
      done();
    },
  });
}

export function useDeleteCode() {
  const done = useInvalidate();
  return useMutation({ mutationFn: (id: string) => api(`/v1/codes/${id}`, { method: "DELETE" }), onSuccess: done });
}
