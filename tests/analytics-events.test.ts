import { beforeEach, describe, expect, it, vi } from "vitest";
import { flushPendingGaEvents, recordGaFunnelEvent } from "../lib/ga-events";

describe("GA4 funnel events", () => {
  beforeEach(() => {
    window.gtag = vi.fn();
    flushPendingGaEvents();
  });

  it("conserva la llegada y la compra hasta configurar GA, sin duplicar ni pisar su sesión", () => {
    delete window.gtag;
    const params = { session_id: "internal", transaction_id: "order-1" };
    recordGaFunnelEvent("landing_viewed");
    recordGaFunnelEvent("payment_completed", params);
    flushPendingGaEvents();
    const tag = vi.fn();
    window.gtag = tag;
    flushPendingGaEvents();
    flushPendingGaEvents();
    expect(tag.mock.calls).toEqual([
      ["event", "landing_viewed", undefined],
      ["event", "payment_completed", { transaction_id: "order-1" }],
      ["event", "purchase", { transaction_id: "order-1" }],
    ]);
    expect(params.session_id).toBe("internal");
  });

  it("envía el evento propio y su equivalente recomendado", () => {
    recordGaFunnelEvent("payment_completed", {
      transaction_id: "payment-123",
      value: 1999,
      currency: "ARS",
    });

    expect(window.gtag).toHaveBeenNthCalledWith(
      1,
      "event",
      "payment_completed",
      {
        transaction_id: "payment-123",
        value: 1999,
        currency: "ARS",
      },
    );
    expect(window.gtag).toHaveBeenNthCalledWith(2, "event", "purchase", {
      transaction_id: "payment-123",
      value: 1999,
      currency: "ARS",
    });
  });

  it("no atribuye un checkout al ver el precio o hacer clic antes de la redirección", () => {
    recordGaFunnelEvent("checkout_viewed");
    recordGaFunnelEvent("payment_clicked");
    expect(window.gtag).toHaveBeenCalledTimes(2);
    recordGaFunnelEvent("payment_started", { value: 1999, currency: "ARS" });
    expect(window.gtag).toHaveBeenCalledTimes(4);
    expect(window.gtag).toHaveBeenLastCalledWith("event", "begin_checkout", { value: 1999, currency: "ARS" });
  });

  it("no inventa equivalencias para eventos ajenos al funnel", () => {
    recordGaFunnelEvent("blog_scroll_depth", { percent: 50 });

    expect(window.gtag).toHaveBeenCalledOnce();
    expect(window.gtag).toHaveBeenCalledWith(
      "event",
      "blog_scroll_depth",
      { percent: 50 },
    );
  });
});
