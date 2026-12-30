"use client";

import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  api,
  API_BASE,
  type IngestPayload,
  type ReportCreatePayload,
  type Transaction,
} from "./api";
import { useLive } from "./store";

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: () => api.health(),
    refetchInterval: 10_000,
  });
}

export function useModels() {
  return useQuery({
    queryKey: ["models"],
    queryFn: () => api.models(),
    refetchInterval: 30_000,
  });
}

export function useModelMetrics() {
  return useQuery({
    queryKey: ["models", "metrics"],
    queryFn: () => api.modelMetrics(),
  });
}

export function useModelVersions() {
  return useQuery({
    queryKey: ["models", "versions"],
    queryFn: () => api.modelVersions(),
  });
}

export function useOverview(windowMinutes?: number) {
  return useQuery({
    queryKey: ["metrics", "overview", windowMinutes],
    queryFn: () => api.overview(windowMinutes),
    refetchInterval: 5_000,
  });
}

export function useTimeseries(minutes?: number) {
  return useQuery({
    queryKey: ["metrics", "timeseries", minutes],
    queryFn: () => api.timeseries(minutes),
    refetchInterval: 10_000,
  });
}

export function useMerchants(limit?: number) {
  return useQuery({
    queryKey: ["metrics", "merchants", limit],
    queryFn: () => api.merchants(limit),
    refetchInterval: 15_000,
  });
}

export function useRealtime(windowMinutes?: number) {
  return useQuery({
    queryKey: ["metrics", "realtime", windowMinutes],
    queryFn: () => api.realtime(windowMinutes),
    refetchInterval: 5_000,
  });
}

export function useGeo(minutes?: number) {
  return useQuery({
    queryKey: ["metrics", "geo", minutes],
    queryFn: () => api.geo(minutes),
    refetchInterval: 15_000,
  });
}

export function useHourly(minutes?: number) {
  return useQuery({
    queryKey: ["metrics", "hourly", minutes],
    queryFn: () => api.hourly(minutes),
    refetchInterval: 15_000,
  });
}

export function useTopPayees(limit?: number) {
  return useQuery({
    queryKey: ["metrics", "top-payees", limit],
    queryFn: () => api.topPayees(limit),
    refetchInterval: 15_000,
  });
}

export function useDrift(windowHours?: number) {
  return useQuery({
    queryKey: ["metrics", "drift", windowHours],
    queryFn: () => api.drift(windowHours),
    refetchInterval: 30_000,
  });
}

export function useTransactions(params?: {
  limit?: number;
  offset?: number;
  decision?: string;
  min_risk?: number;
  merchant?: string;
  q?: string;
}) {
  return useQuery({
    queryKey: ["transactions", params],
    queryFn: () => api.transactions(params),
    refetchInterval: 5_000,
  });
}

export function useTransaction(id: string | null) {
  return useQuery({
    queryKey: ["transaction", id],
    queryFn: () => api.transaction(id as string),
    enabled: Boolean(id),
  });
}

export function useIngest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: IngestPayload) => api.ingest(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
      qc.invalidateQueries({ queryKey: ["alerts"] });
    },
  });
}

export function useAlerts(acknowledged?: boolean, limit?: number) {
  return useQuery({
    queryKey: ["alerts", { acknowledged, limit }],
    queryFn: () => api.alerts({ acknowledged, limit }),
    refetchInterval: 5_000,
  });
}

export function useCases(params?: { status?: string; limit?: number }) {
  return useQuery({
    queryKey: ["cases", params],
    queryFn: () => api.cases(params),
    refetchInterval: 10_000,
  });
}

export function useRules() {
  return useQuery({
    queryKey: ["rules"],
    queryFn: () => api.rules(),
  });
}

export function useAudit(params?: { limit?: number; entity_type?: string }) {
  return useQuery({
    queryKey: ["audit", params],
    queryFn: () => api.audit(params),
    refetchInterval: 10_000,
  });
}

export function useAuditVerify() {
  return useQuery({
    queryKey: ["audit", "verify"],
    queryFn: () => api.auditVerify(),
  });
}

export function useThreats(limit?: number) {
  return useQuery({
    queryKey: ["threats", limit],
    queryFn: () => api.threats({ limit }),
  });
}

export function useCreateThreat() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      type: string;
      value: string;
      risk?: number;
      source?: string;
    }) => api.createThreat(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["threats"] });
    },
  });
}

export function useUpdateThreat() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string;
      body: { active?: boolean; risk?: number };
    }) => api.updateThreat(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["threats"] });
    },
  });
}

export function useNetworkGraph(focus?: "all" | "flagged", limit?: number) {
  return useQuery({
    queryKey: ["network", { focus, limit }],
    queryFn: () => api.networkGraph({ focus, limit }),
    refetchInterval: 15_000,
  });
}

export function useTeam() {
  return useQuery({
    queryKey: ["team"],
    queryFn: () => api.team(),
  });
}

export function useUpdateTeamMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string;
      body: { role?: string; status?: string };
    }) => api.updateTeamMember(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["team"] });
    },
  });
}

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: () => api.me(),
    retry: false,
  });
}

export function useDemoInfo() {
  return useQuery({
    queryKey: ["demo", "info"],
    queryFn: () => api.demoInfo(),
  });
}

export function useDemoReset() {
  const qc = useQueryClient();
  const clearFeed = useLive((s) => s.clearFeed);
  return useMutation({
    mutationFn: () => api.demoReset(),
    onSuccess: () => {
      clearFeed();
      qc.invalidateQueries();
    },
  });
}

export function useReports(limit?: number) {
  return useQuery({
    queryKey: ["reports", limit],
    queryFn: () => api.reports(limit),
  });
}

export function useCreateReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: ReportCreatePayload) => api.createReport(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reports"] });
      qc.invalidateQueries({ queryKey: ["cases"] });
    },
  });
}

export function useScamCheck() {
  return useMutation({
    mutationFn: (text: string) => api.scamCheck(text),
  });
}

export function useSimulateScenarios() {
  return useQuery({
    queryKey: ["simulate", "scenarios"],
    queryFn: () => api.simulateScenarios(),
  });
}

export function useRunScenario() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { scenario: string; count?: number }) =>
      api.runScenario(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
      qc.invalidateQueries({ queryKey: ["alerts"] });
      qc.invalidateQueries({ queryKey: ["cases"] });
    },
  });
}

export function useLiveStream() {
  const setConnected = useLive((s) => s.setConnected);
  const pushTransaction = useLive((s) => s.pushTransaction);
  const setFeed = useLive((s) => s.setFeed);
  const qc = useQueryClient();

  useEffect(() => {
    let active = true;
    let ws: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let pingTimer: ReturnType<typeof setInterval> | null = null;

    // Seed initial feed from recent transactions
    api
      .transactions({ limit: 40 })
      .then((rows) => {
        if (active && rows.length) {
          setFeed(rows);
        }
      })
      .catch(() => {
        /* initial seed optional */
      });

    const connect = () => {
      if (!active) return;
      const wsBase = API_BASE.replace(/^http/i, "ws");
      ws = new WebSocket(`${wsBase}/api/stream`);

      ws.onopen = () => {
        if (!active) return;
        setConnected(true);
        pingTimer = setInterval(() => {
          if (ws?.readyState === WebSocket.OPEN) {
            ws.send("ping");
          }
        }, 25_000);
      };

      ws.onmessage = (event) => {
        if (!active) return;
        try {
          const msg = JSON.parse(event.data) as {
            type?: string;
            data?: unknown;
          };
          if (msg.type === "transaction" && msg.data) {
            pushTransaction(msg.data as Transaction);
          } else if (msg.type === "metrics" && msg.data) {
            qc.setQueryData(["metrics", "overview", undefined], msg.data);
          }
        } catch {
          /* ignore malformed frames */
        }
      };

      ws.onclose = () => {
        if (pingTimer) {
          clearInterval(pingTimer);
          pingTimer = null;
        }
        setConnected(false);
        if (active) {
          reconnectTimer = setTimeout(connect, 3_000);
        }
      };

      ws.onerror = () => {
        ws?.close();
      };
    };

    connect();

    return () => {
      active = false;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (pingTimer) clearInterval(pingTimer);
      ws?.close();
      setConnected(false);
    };
  }, [setConnected, pushTransaction, setFeed, qc]);
}
