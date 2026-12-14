declare global {
  interface Window {
    gtag?: (
      command: "event" | "config",
      eventName: string,
      parameters?: Record<string, string | number | boolean | undefined>
    ) => void;
  }
}

const recommendedGaEvents: Partial<Record<string, string>> = {
  cv_generated: "generate_lead",
  // Only a checkout created by the provider starts the GA checkout funnel.
  payment_started: "begin_checkout",
  payment_completed: "purchase",
};

type GaParameters = Record<string, string | number | boolean | undefined>;
const pendingEvents: Array<[string, GaParameters?]> = [];
let configured = false;

// Mount effects can run before Next loads the afterInteractive tag.
export function flushPendingGaEvents() {
  if (typeof window === "undefined" || !window.gtag) return;
  configured = true;
  for (const [name, params] of pendingEvents.splice(0)) {
    window.gtag("event", name, params);
  }
}

export function recordGaEvent(
  eventName: string,
  parameters?: GaParameters,
) {
  if (typeof window === "undefined" || window.location.pathname.startsWith("/abelardo")) return;
  const params = parameters && { ...parameters };
  // The internal session UUID is not the numeric GA session identifier.
  if (params) delete params.session_id;
  if (!configured || !window.gtag || pendingEvents.length) {
    if (pendingEvents.length >= 50) pendingEvents.shift();
    pendingEvents.push([eventName, params]);
    return;
  }
  window.gtag("event", eventName, params);
}

export function recordGaFunnelEvent(
  eventName: string,
  parameters?: Record<string, string | number | boolean | undefined>,
) {
  recordGaEvent(eventName, parameters);

  const recommendedEvent = recommendedGaEvents[eventName];
  if (recommendedEvent) {
    recordGaEvent(recommendedEvent, parameters);
  }
}
