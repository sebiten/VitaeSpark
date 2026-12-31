import { describe, expect, it } from "vitest";
import { creatorProgress, matchesConfirmedPayment, reconcileFunnel, sessionProgression, sessionTimelines, type FunnelEvent, type CheckoutAttempt, type ConfirmedPayment } from "../lib/analytics-funnel";
import { analyticsDiagnosticSchema, isGuestAnalyticsEvent, ANALYTICS_EVENT_LABELS } from "../lib/analytics-diagnostics";
import { isCommercialPath } from "../lib/analytics-pages";
import { generationLabels, vacancyConversions, vacancyLabels } from "../lib/vacancy-conversions";

const event = (name: string, extra: Partial<FunnelEvent> = {}): FunnelEvent => ({ id: name, event_name: name, created_at: "2026-10-01T10:00:00Z", session_id: "session-1", cv_id: "cv-1", payment_id: null, payment_provider: "paypal", ...extra });
const attempt: CheckoutAttempt = { id: "attempt-1", cv_id: "cv-1", profile_id: "guest-1", provider: "paypal", provider_checkout_id: "order-1", status: "pending", created_at: "2026-10-01T10:00:00Z", attribution: { session_id: "session-1" } };
const payment: ConfirmedPayment = { id: "payment-row-1", cv_id: "cv-1", payment_id: "capture-1", status: "approved", payment_method: "paypal", payment_type: "paypal" };

describe("conversión por vacante", () => {
  const submit = (mode: keyof typeof generationLabels, session_id = "session-1") => ({
    ...event("form_step_completed", { id: mode + session_id, session_id, step_id: "experience" }),
    cta_label: generationLabels[mode],
  });
  const completion = event("payment_completed", { payment_id: payment.payment_id, attempt_id: attempt.id });
  const flow = [submit("tailored"), event("cv_generated"), event("preview_viewed"), event("payment_clicked"),
    event("payment_started", { attempt_id: attempt.id }), completion];
  it("sigue el informe hasta el envío con aviso, sin duplicar usuarios ni mezclar sesiones", () => {
    const report = { ...event("tool_result_generated"), cta_label: vacancyLabels.report };
    const imported = { ...event("landing_cta_clicked"), cta_label: vacancyLabels.import };
    const result = vacancyConversions([
      ...flow, report, report, imported, imported, { ...report, session_id: "b" },
      { ...imported, session_id: "b", created_at: "2026-09-30T10:00:00Z" },
      { ...report, session_id: "c" }, { ...imported, session_id: "c" }, submit("general", "c"),
    ], [payment]);
    expect(result.analyzer).toEqual({ reports: 3, imports: 2, submitted: 1 });
  });
  it("cuenta una vez por sesión y requiere un pago aprobado del mismo checkout", () => {
    const { rows } = vacancyConversions([...flow, ...flow], [payment]);
    expect(rows[0]).toMatchObject({ mode: "tailored", submitted: 1, generated: 1, previewed: 1, clicked: 1, checkout: 1, paid: 1 });
    expect(vacancyConversions(flow, [{...payment, status: "pending"}]).rows[0].paid).toBe(0);
    expect(vacancyConversions([...flow.slice(0, -1), {...completion, attempt_id: "other"}], [payment]).rows[0].paid).toBe(0);
  });
  it("excluye sesiones mixtas, eventos previos y envíos antiguos sin etiqueta", () => {
    const result = vacancyConversions([
      ...flow, submit("general"), submit("unmatched", "b"), submit("general", "c"),
      event("form_step_completed", {session_id: "older", step_id: "experience"}),
      event("cv_generated", {session_id: "c", created_at: "2026-09-30T10:00:00Z"}),
      event("preview_viewed", {session_id: "c"}),
    ], [payment]);
    expect(result.mixed).toBe(1);
    expect(result.rows.map(row => [row.mode, row.submitted, row.generated, row.previewed])).toEqual([
      ["tailored", 0, 0, 0], ["general", 1, 0, 0], ["unmatched", 1, 0, 0],
    ]);
  });
});

describe("conciliación mínima", () => {
  it("rechaza IDs nulos y CV equivocado, pero permite proveedor ausente en historial", () => {
    expect(matchesConfirmedPayment(event("payment_completed"), { ...payment, payment_id: null })).toBe(false);
    expect(matchesConfirmedPayment(event("payment_completed", { payment_id: "capture-1", cv_id: "other-cv" }), payment)).toBe(false);
    expect(matchesConfirmedPayment(event("payment_completed", { payment_id: "capture-1", payment_provider: null }), payment)).toBe(true);
  });
  it("separa dos transacciones, una sesión convertida y un intento reutilizado", () => {
    const completion = event("payment_completed", { payment_id: "capture-1" });
    const result = reconcileFunnel([event("payment_started"), event("payment_started"), completion, completion], [payment, { ...payment, id: "payment-row-2", payment_id: "capture-2" }], [attempt]);
    expect(result).toMatchObject({ checkoutAttempts: 1, convertedSessions: 1, confirmedTransactions: 2, attributedTransactions: 1, unattributedTransactions: 1, historicalAttemptsWithoutRecord: 0 });
  });
  it("no convierte eventos de pago en transacciones reales", () => {
    expect(reconcileFunnel([event("payment_completed", { payment_id: "capture-1" })], [], []).confirmedTransactions).toBe(0);
    expect(reconcileFunnel([], [{ ...payment, status: "pending" }], []).confirmedTransactions).toBe(0);
  });
  it("conserva referencias históricas y evita atribuir por proveedor equivocado", () => {
    const result = reconcileFunnel([event("payment_started"), event("payment_started"), event("payment_completed", { payment_id: "capture-1", payment_provider: "mercado_pago" })], [payment], []);
    expect(result.historicalAttemptsWithoutRecord).toBe(1);
    expect(result.attributedTransactions).toBe(0);
    expect(result.convertedSessions).toBe(0);
  });
  it("no asigna una venta a dos sesiones si el enlace histórico es ambiguo", () => {
    expect(reconcileFunnel([], [payment], [attempt, { ...attempt, id: "attempt-2", attribution: { session_id: "session-2" } }]).convertedSessions).toBe(0);
  });
});

describe("recorrido por sesión", () => {
  it("separa la versión nueva, deduplica reintentos y distingue errores de falta de avance", () => {
    const entry = event("creator_entered", {cta_label: "creator_role_first"});
    const role = event("form_step_completed", {step_id: "basic", cta_label: "role_deferred_details"});
    const submit = event("form_step_completed", {step_id: "experience"});
    const flow = [entry, role, submit, event("generation_failed")];
    expect(creatorProgress(sessionTimelines([
      ...flow, ...flow, event("cv_generated"), ...flow.map(e => ({...e, session_id: "b"})),
      {...entry, session_id: "c"}, event("creator_entered", {session_id: "old"}),
      event("cv_generated", {session_id: "b", created_at: "2025-01-02T00:00:00Z"}),
    ]))).toEqual({ entered: 3, started: 2, role: 2, deferred: 2, submitted: 2, generated: 1, failed: 1 });
  });
  it("recorre visita → creación → checkout → pago confirmado → descarga", () => {
    const stages = ["landing_viewed", "creator_entered", "form_step_completed", "cv_generated", "preview_viewed", "checkout_viewed", "payment_clicked", "checkout_email_opened", "guest_email_submitted", "payment_started", "payment_completed", "download_completed"];
    const events = stages.map((name, index) => event(name, {
      created_at: new Date(Date.UTC(2026, 9, 1, 10, index)).toISOString(),
      payment_id: name === "payment_completed" ? "capture-1" : null,
      attempt_id: name === "payment_started" ? attempt.id : null,
    }));
    events.push({ ...events[9], id: "reused-link" });
    const measured = events.filter(e => e.event_name !== "payment_completed" || matchesConfirmedPayment(e, payment));
    expect(sessionProgression(measured, "landing_viewed", "creator_entered").rate).toBe(100);
    expect(sessionProgression(measured, "payment_clicked", "payment_started").rate).toBe(100);
    expect(sessionProgression(measured, "payment_completed", "download_completed").rate).toBe(100);
    expect(reconcileFunnel(events, [payment], [attempt])).toMatchObject({ checkoutAttempts: 1, confirmedTransactions: 1, convertedSessions: 1 });
  });
  it("mide visitas reales, deduplica y exige progresión temporal", () => {
    const events = [event("landing_cta_clicked", { session_id: "cta-only" }), event("landing_viewed"), event("landing_viewed"), event("creator_entered", { created_at: "2026-10-01T11:00:00Z" }), event("landing_viewed", { session_id: "session-2" }), event("creator_entered", { session_id: "session-2", created_at: "2026-10-01T09:00:00Z" })];
    expect(sessionProgression(events, "landing_viewed", "creator_entered")).toEqual({ total: 2, converted: 1, rate: 50 });
    expect(sessionProgression([event("landing_cta_clicked")], "landing_viewed", "creator_entered").total).toBe(0);
  });
  it("ordena los pasos y permite ver el último error sin inventar un abandono", () => {
    const timelines = sessionTimelines([event("generation_failed", { created_at: "2026-10-01T11:00:00Z", error_code: "generation_limit", stage: "generation" }), event("form_step_completed", { step_id: "skills" }), event("cv_generated", { session_id: null })]);
    expect(timelines).toHaveLength(1);
    expect(timelines[0].events.at(-1)?.error_code).toBe("generation_limit");
  });
  it("incluye anónimos Supabase y respeta el marcador histórico explícito", () => {
    expect(isGuestAnalyticsEvent({ user_id: "anonymous-id", is_guest: true })).toBe(true);
    expect(isGuestAnalyticsEvent({ user_id: null, is_guest: null })).toBe(true);
    expect(isGuestAnalyticsEvent({ user_id: null, is_guest: false })).toBe(false);
    expect(isGuestAnalyticsEvent({ user_id: "registered-id", is_guest: null })).toBe(false);
  });
});

describe("contrato y privacidad", () => {
  it("acepta códigos cerrados y descarta datos personales fuera del contrato", () => {
    expect(analyticsDiagnosticSchema.parse({ stage: "form", step_id: "basic", email: "private@example.com", cv_text: "private" })).toEqual({ stage: "form", step_id: "basic" });
    expect(analyticsDiagnosticSchema.safeParse({ error_code: "private@example.com" }).success).toBe(false);
    expect(analyticsDiagnosticSchema.safeParse({ attempt_id: "email@example.com" }).success).toBe(false);
  });
  it("excluye URLs privadas y no confunde clic de descarga con archivo entregado", () => {
    for (const path of ["/", "/cv-para-mineria", "/curriculum-sin-experiencia", "/resume-ready", "/comparar/cv-ats-vs-cv-convencional", "/comparar/cv-harvard-vs-cv-tradicional", "/comparar/plantilla-harvard-vs-moderna"]) expect(isCommercialPath(path)).toBe(true);
    expect(isCommercialPath("/comparar/cv-ats-vs-cv-convencional?token=secret")).toBe(false);
    for (const path of ["/crear", "/perfil", "/pago/resultado", "/acceso-cv", "/cv-private?email=a@b.com"]) expect(isCommercialPath(path)).toBe(false);
    expect(ANALYTICS_EVENT_LABELS.download_completed).toBe("Descarga solicitada");
  });
});
