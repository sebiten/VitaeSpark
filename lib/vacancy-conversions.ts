import { matchesConfirmedPayment, sessionTimelines, type ConfirmedPayment, type FunnelEvent } from "./analytics-funnel";

export const vacancyLabels = { report: "cv_vacancy_report", import: "cv_vacancy_import" };

// Solo en el evento de envío. La atribución original se mantiene en el resto del recorrido.
export const generationLabels = {
  tailored: "generate_cv_tailored",
  general: "generate_cv_general",
  unmatched: "generate_cv_unmatched",
} as const;

type Mode = keyof typeof generationLabels;
const modes = Object.keys(generationLabels) as Mode[];

export function vacancyConversions(events: FunnelEvent[], payments: ConfirmedPayment[]) {
  const rows = modes.map(mode => ({
    mode, submitted: 0, generated: 0, previewed: 0, clicked: 0, checkout: 0, paid: 0,
  }));
  let mixed = 0;
  const analyzer = { reports: 0, imports: 0, submitted: 0 };

  for (const { events: timeline } of sessionTimelines(events)) {
    const submissions = timeline.filter(event => event.event_name === "form_step_completed" && event.step_id === "experience" &&
      modes.some(key => generationLabels[key] === event.cta_label));
    const report = timeline.find(event => event.event_name === "tool_result_generated" && event.cta_label === vacancyLabels.report);
    if (report) {
      analyzer.reports++;
      const imported = timeline.find(event => event.event_name === "landing_cta_clicked" && event.cta_label === vacancyLabels.import &&
        event.created_at >= report.created_at);
      if (imported) {
        analyzer.imports++;
        if (submissions.some(event => event.created_at >= imported.created_at && event.cta_label !== generationLabels.general)) analyzer.submitted++;
      }
    }
    if (!submissions.length) continue;
    const label = submissions[0].cta_label;
    if (submissions.some(event => event.cta_label !== label)) {
      mixed++;
      continue;
    }
    const row = rows.find(item => generationLabels[item.mode] === label)!;
    row.submitted++;
    const generated = timeline.find(event => event.event_name === "cv_generated" && event.created_at >= submissions[0].created_at);
    if (!generated) continue;
    row.generated++;
    const after = timeline.filter(event => event.created_at >= generated.created_at);
    if (after.some(event => event.event_name === "preview_viewed")) row.previewed++;
    if (after.some(event => event.event_name === "payment_clicked")) row.clicked++;
    const checkouts = after.filter(event => event.event_name === "payment_started");
    if (checkouts.length) row.checkout++;
    if (after.some(event => event.event_name === "payment_completed" &&
      checkouts.some(start => start.created_at <= event.created_at && start.cv_id && start.cv_id === event.cv_id &&
        (start.attempt_id && event.attempt_id ? start.attempt_id === event.attempt_id : start.payment_provider === event.payment_provider)) &&
      payments.some(payment => matchesConfirmedPayment(event, payment)))) row.paid++;
  }
  return { rows, mixed, analyzer };
}
