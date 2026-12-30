export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:8000";

export const DECISIONS = [
  "APPROVE",
  "WARN",
  "STEP_UP",
  "HOLD",
  "BLOCK",
] as const;

export type Decision = (typeof DECISIONS)[number];

export interface HealthInfo {
  status: string;
  uptime_s: number;
  models_loaded: number;
  models_total: number;
  db: string;
  simulated: boolean;
}

export interface ModelMetrics {
  auc?: number;
  precision?: number;
  recall?: number;
}

export interface ModelInfo {
  name: string;
  version: string;
  type: string;
  status: string;
  loaded: boolean;
  path: string;
  metrics: ModelMetrics | null;
}

export interface ModelMetricsRow {
  name: string;
  algorithm: string;
  auc: number | null;
  pr_auc: number | null;
  precision: number | null;
  recall: number | null;
  f1: number | null;
  fpr: number | null;
  trained_at: string | null;
}

export interface ModelVersion {
  version: string;
  algorithm: string;
  trained_at: string;
  auc: number | null;
  pr_auc: number | null;
  precision: number | null;
  recall: number | null;
  f1: number | null;
  fpr: number | null;
  p95_latency_ms: number | null;
  active: boolean;
  notes: string;
}

export interface OverviewMetrics {
  total_transactions: number;
  fraud_count: number;
  fraud_rate: number;
  blocked_count: number;
  actions_required: number;
  avg_risk: number;
  avg_latency_ms: number;
  pending_alerts: number;
  open_cases: number;
  window_minutes: number;
  decisions: Record<Decision, number>;
}

export interface TimeseriesPoint {
  ts: string;
  total: number;
  fraud: number;
  blocked: number;
  avg_risk: number;
}

export interface MerchantStat {
  merchant: string;
  count: number;
  fraud_count: number;
  avg_amount: number;
}

export interface RiskBucket {
  bucket: string;
  count: number;
}

export interface RealtimeMetrics {
  payments_per_sec: number;
  fraud_rate: number;
  value_blocked_inr: number;
  false_alarm_rate: number;
  p95_latency_ms: number;
  total_payments: number;
  window_minutes: number;
}

export interface GeoStat {
  state: string;
  total: number;
  fraud: number;
  fraud_rate: number;
}

export interface HourStat {
  hour: number;
  total: number;
  fraud: number;
  fraud_rate: number;
}

export interface TopPayee {
  identifier: string;
  type: string;
  total: number;
  fraud: number;
  avg_risk: number;
  risk: number;
}

export interface DriftFeature {
  feature: string;
  train_mean: number;
  live_mean: number;
  psi: number;
}

export interface DriftReport {
  status: string;
  psi: number;
  window_hours: number;
  features: DriftFeature[];
}

export interface Contribution {
  feature: string;
  value: number;
  contribution: number;
}

export interface Transaction {
  id: string;
  ts: string;
  upi_id: string;
  merchant: string;
  merchant_category: string;
  amount: number;
  currency: string;
  location: string;
  device_id: string;
  channel: string;
  hour: number;
  device_risk_score: number;
  location_risk_score: number;
  user_behavior_score: number;
  velocity_1h: number;
  risk_score: number;
  decision: Decision;
  confidence: number;
  reasons: string[];
  model_scores: Record<string, number>;
  latency_ms: number;
  contributions?: Contribution[];
}

export interface IngestPayload {
  upi_id?: string | null;
  merchant?: string | null;
  merchant_category?: string | null;
  amount: number;
  currency?: string;
  location?: string | null;
  device_id?: string | null;
  channel?: string | null;
  hour?: number | null;
  device_risk_score?: number | null;
  location_risk_score?: number | null;
  user_behavior_score?: number | null;
  velocity_1h?: number | null;
}

export interface AlertInfo {
  id: string;
  ts: string;
  severity: string;
  title: string;
  message: string;
  transaction_id: string | null;
  acknowledged: boolean;
}

export interface CaseNote {
  ts: string;
  author: string | null;
  text: string;
}

export interface CaseInfo {
  id: string;
  transaction_id: string;
  title: string;
  status: string;
  priority: string;
  assignee: string | null;
  notes: CaseNote[];
  created_at: string;
  updated_at: string;
}

export interface RuleInfo {
  id: string;
  name: string;
  description: string;
  type: string;
  threshold: number;
  enabled: boolean;
  severity: string;
}

export interface AuditEntry {
  id: string;
  ts: string;
  entity_type: string;
  entity_id: string;
  action: string;
  actor: string | null;
  detail: Record<string, unknown>;
  prev_hash?: string | null;
  entry_hash?: string | null;
}

export interface AuditVerify {
  ok: boolean;
  total: number;
  broken: number;
  broken_ids: string[];
}

export interface ThreatIndicator {
  id: string;
  type: string;
  value: string;
  risk: number;
  source: string;
  first_seen: string;
  last_seen: string;
  hits: number;
  active: boolean;
}

export interface ThreatSummary {
  total: number;
  active: number;
  high_risk: number;
  total_hits: number;
  types: Record<string, number>;
}

export interface ThreatList {
  indicators: ThreatIndicator[];
  summary: ThreatSummary;
}

export type GraphNodeType = "upi_id" | "merchant" | "device" | string;

export interface GraphNode {
  id: string;
  type: GraphNodeType;
  risk: number;
  count: number;
  amount: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  weight: number;
  amount: number;
  risk: number;
}

export interface GraphSummary {
  nodes: number;
  edges: number;
  flagged_nodes: number;
  flagged_edges: number;
}

export interface NetworkGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  summary: GraphSummary;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  last_active: string;
  cases_open: number;
  cases_total: number;
  alerts_acked: number;
}

export interface RoleInfo {
  key: string;
  name: string;
  description: string;
  permissions: string[];
  members: number;
}

export interface TeamData {
  members: TeamMember[];
  roles: RoleInfo[];
}

export interface MeInfo {
  name: string;
  role: string;
  permissions: string[];
}

export interface DemoInfo {
  simulated: boolean;
  read_only: boolean;
  notice: string;
}

export interface DemoResetOut {
  ok: boolean;
  cleared: Record<string, number>;
}

export interface TraceHop {
  hop: number;
  account: string;
  amount: number;
  ts: string;
}

export interface FraudReport {
  id: string;
  ts: string;
  status: string;
  transaction_id: string | null;
  identifier: string | null;
  reason: string;
  note: string;
  reporter: string | null;
  case_id: string | null;
  frozen_accounts: string[];
  trace: TraceHop[];
}

export interface ReportCreatePayload {
  reason: string;
  transaction_id?: string | null;
  identifier?: string | null;
  note?: string | null;
  reporter?: string | null;
}

export interface ScamSignal {
  code: string;
  label: string;
}

export interface ScamCheckResult {
  risk: number;
  verdict: string;
  signals: ScamSignal[];
  matched: string[];
  language: string;
}

export interface ScenarioInfo {
  key: string;
  name: string;
  description: string;
  severity: string;
}

export interface SimulateResult {
  scenario: string;
  created: string[];
  summary: string;
}

function getAuthHeader(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`;
    try {
      const body = await res.json();
      if (body?.detail) {
        detail =
          typeof body.detail === "string"
            ? body.detail
            : JSON.stringify(body.detail);
      }
    } catch {
      /* ignore */
    }
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}

function qs(params?: Record<string, string | number | boolean | undefined | null>): string {
  if (!params) return "";
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") {
      sp.set(k, String(v));
    }
  }
  const str = sp.toString();
  return str ? `?${str}` : "";
}

export const api = {
  health: () => request<HealthInfo>("/api/health"),
  models: () => request<ModelInfo[]>("/api/models"),
  modelMetrics: () => request<ModelMetricsRow[]>("/api/models/metrics"),
  modelVersions: () => request<ModelVersion[]>("/api/models/versions"),

  overview: (windowMinutes?: number) =>
    request<OverviewMetrics>(
      `/api/metrics/overview${qs({ window_minutes: windowMinutes })}`,
    ),
  timeseries: (minutes?: number) =>
    request<TimeseriesPoint[]>(
      `/api/metrics/timeseries${qs({ window_minutes: minutes })}`,
    ),
  merchants: (limit?: number) =>
    request<MerchantStat[]>(`/api/metrics/merchants${qs({ limit })}`),
  realtime: (windowMinutes?: number) =>
    request<RealtimeMetrics>(
      `/api/metrics/realtime${qs({ window_minutes: windowMinutes })}`,
    ),
  geo: (minutes?: number) =>
    request<GeoStat[]>(`/api/metrics/geo${qs({ window_minutes: minutes })}`),
  hourly: (minutes?: number) =>
    request<HourStat[]>(`/api/metrics/hourly${qs({ window_minutes: minutes })}`),
  topPayees: (limit?: number) =>
    request<TopPayee[]>(`/api/metrics/top-payees${qs({ limit })}`),
  drift: (windowHours?: number) =>
    request<DriftReport>(`/api/metrics/drift${qs({ window_hours: windowHours })}`),

  transactions: (params?: {
    limit?: number;
    offset?: number;
    decision?: string;
    min_risk?: number;
    merchant?: string;
    q?: string;
  }) => request<Transaction[]>(`/api/transactions${qs(params)}`),
  transaction: (id: string) =>
    request<Transaction>(`/api/transactions/${encodeURIComponent(id)}`),
  ingest: (payload: IngestPayload) =>
    request<Transaction>("/api/transactions/ingest", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  alerts: (params?: { acknowledged?: boolean; limit?: number }) =>
    request<AlertInfo[]>(`/api/alerts${qs(params)}`),
  ackAlert: (id: string, actor?: string) =>
    request<AlertInfo>(
      `/api/alerts/${encodeURIComponent(id)}/ack${qs({ actor })}`,
      {
        method: "POST",
      },
    ),

  cases: (params?: { status?: string; limit?: number }) =>
    request<CaseInfo[]>(`/api/cases${qs(params)}`),
  createCase: (payload: {
    transaction_id: string;
    title: string;
    priority?: string;
    assignee?: string | null;
  }) =>
    request<CaseInfo>("/api/cases", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateCase: (
    id: string,
    payload: {
      status?: string;
      priority?: string;
      assignee?: string | null;
      note?: string;
    },
  ) =>
    request<CaseInfo>(`/api/cases/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  rules: () => request<RuleInfo[]>("/api/rules"),
  updateRule: (
    id: string,
    payload: { enabled?: boolean; threshold?: number },
  ) =>
    request<RuleInfo>(`/api/rules/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  audit: (params?: { limit?: number; entity_type?: string }) =>
    request<AuditEntry[]>(`/api/audit${qs(params)}`),
  auditVerify: () => request<AuditVerify>("/api/audit/verify"),

  threats: (params?: { type?: string; active?: boolean; limit?: number }) =>
    request<ThreatList>(`/api/threats${qs(params)}`),
  createThreat: (payload: {
    type: string;
    value: string;
    risk?: number;
    source?: string;
  }) =>
    request<ThreatIndicator>("/api/threats", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateThreat: (
    id: string,
    payload: { active?: boolean; risk?: number },
  ) =>
    request<ThreatIndicator>(`/api/threats/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  networkGraph: (params?: { focus?: "all" | "flagged"; limit?: number }) =>
    request<NetworkGraph>(`/api/network/graph${qs(params)}`),

  team: () => request<TeamData>("/api/team"),
  updateTeamMember: (
    id: string,
    payload: { role?: string; status?: string },
  ) =>
    request<TeamMember>(`/api/team/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  me: () => request<MeInfo>("/api/auth/me"),
  demoInfo: () => request<DemoInfo>("/api/demo/info"),
  demoReset: () => request<DemoResetOut>("/api/demo/reset", { method: "POST" }),

  reports: (limit?: number) =>
    request<FraudReport[]>(`/api/reports${qs({ limit })}`),
  createReport: (payload: ReportCreatePayload) =>
    request<FraudReport>("/api/reports", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  scamCheck: (text: string) =>
    request<ScamCheckResult>("/api/scam/check", {
      method: "POST",
      body: JSON.stringify({ text }),
    }),

  simulateScenarios: () => request<ScenarioInfo[]>("/api/simulate/scenarios"),
  runScenario: (payload: { scenario: string; count?: number }) =>
    request<SimulateResult>("/api/simulate/scenario", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
