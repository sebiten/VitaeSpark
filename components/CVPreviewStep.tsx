// components/CVPreviewStepPurple.tsx
"use client";
import { useEffect, useState, useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import { track } from "@vercel/analytics";
import { Button } from "@/components/ui/button";
import type { RespuestaCV } from "@/lib/types/cv";
import { contactLines, CVSchema } from "@/lib/schemas/cv";
import {
  ShieldCheck,
  Loader2,
  CheckCircle,
  ArrowLeft,
  LockKeyhole,
  Maximize2,
  Palette,
  Mail,
  X,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import { getLandingAttribution } from "@/lib/analytics-attribution";
import {
  recordAnalyticsEvent,
  recordGaFunnelEvent,
} from "@/lib/analytics-events";
import type { AppLanguage } from "@/lib/i18n";
import { PRICING } from "@/lib/pricing";
import { calculateCvScore } from "@/lib/cv-score";
import { CommercialOffer } from "@/components/CommercialOffer";
import { MarketSelector } from "@/components/MarketSelector";
import { MobileCvPreview } from "@/components/MobileCvPreview";
import { useMarket } from "@/hooks/use-market";
import type { PhotoSyncState } from "@/lib/guest-photo";
import {
  GUEST_CHECKOUT_EMAIL_KEY,
  normalizeCheckoutEmail,
  type CheckoutUser,
} from "@/lib/guest-checkout";

// A touch device can be wider than 640px in landscape. Keep native PDF gestures in the dialog.
const inlinePdfQuery = "(min-width: 640px) and (pointer: fine)";

const MobilePdfPreview = dynamic(() => import("./pdf/MobilePdfPreview"), {
  ssr: false,
  loading: () => <Loader2 className="mx-auto animate-spin" />,
});

const PDFViewerPane = dynamic(() => import("./pdf/PDFViewerPane"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-white text-sm text-slate-500">
      Preparing preview...
    </div>
  ),
});

const checkoutCopy = {
  es: {
    loadingPreview: "Preparando vista previa...",
    title: "Tu CV está listo para revisar",
    subtitle:
      "Revisá el contenido y elegí el diseño. Al pagar, descargás el PDF sin marca de agua.",
    protectedTitle: "Tu CV, antes de descargarlo",
    protectedText: "La marca de agua se elimina después del pago.",
    viewCv: "Ampliar CV",
    unlock: "Desbloquear PDF",
    close: "Cerrar",
    closePreview: "Seguir viendo",
    back: "Editar antes de pagar",
    changeTemplate: "Cambiar plantilla",
    finalTitle: "Desbloquea el PDF final",
    finalText:
      "Tu CV queda guardado en tu perfil para editar datos y volver a descargarlo con la plantilla elegida.",
    singlePayment: "Pago único",
    noSubscription: "Sin suscripción",
    previewBeforePay: "Marca de agua temporal",
    secure: "Mercado Pago procesa el pago de forma segura",
    priceValue: PRICING.mercadoPago.shortLabel,
    priceCurrency: PRICING.mercadoPago.currency,
    processingPayment: "Procesando pago...",
    processing: "Procesando...",
    also: "o también",
    includedTitle: "Después del pago",
    includedItems: [
      "Descarga inmediata del PDF sin marca de agua",
      "CV guardado y editable desde tu perfil",
      "Nuevas descargas con la plantilla elegida",
    ],
    mpButton: "Pagar con Mercado Pago",
    paypalButton: "Pagar con PayPal",
    paypalButtonNote: "Alternativa internacional",
    mpError: "No se pudo iniciar el pago. Intenta nuevamente.",
    paypalError: "No se pudo iniciar el pago con PayPal. Intenta nuevamente.",
    paymentError: "Error al procesar el pago. Intenta nuevamente.",
    signInToPay: `Iniciá sesión para pagar ${PRICING.mercadoPago.label}`,
    signInToPayInternational: `Iniciá sesión para pagar ${PRICING.paypal.label}`,
    signInReturn:
      "Después volvés a este mismo CV para completar el pago, sin generarlo otra vez.",
    paymentMethodsAfterLogin:
      "Mercado Pago y PayPal se habilitan después de iniciar sesión.",
    photoSyncing: "Guardando tu foto de forma segura...",
    photoSyncingDetail:
      "El CV ya está listo. El pago se habilita apenas termina esta carga.",
    photoSyncError: "No pudimos guardar la foto todavía.",
    photoSyncErrorDetail:
      "Reintentá la carga o continuá sin foto. El resto del CV está guardado.",
    retryPhoto: "Reintentar",
    continueWithoutPhoto: "Continuar sin foto",
    emailTitle: "¿Dónde te enviamos tu CV?",
    emailText:
      "Después del pago te enviamos el enlace para volver a descargar y editar tu CV.",
    emailLabel: "Email de entrega",
    emailPlaceholder: "tu@email.com",
    emailContinue: "Continuar a",
    emailPrivacy: "Sin suscripción ni mensajes promocionales.",
    emailInvalid: "Ingresá un email válido para recibir tu CV.",
    guestAccess:
      "Después del pago podés descargarlo en este navegador y te enviamos un acceso permanente por email.",
  },
  en: {
    loadingPreview: "Preparing preview...",
    title: "Your resume is ready to review",
    subtitle:
      "Review the AI-written content and edit anything you need before paying to download the PDF without a watermark.",
    protectedTitle: "Your resume, before downloading",
    protectedText: "The watermark is removed after payment.",
    viewCv: "Expand resume",
    unlock: "Unlock PDF",
    close: "Close",
    closePreview: "Keep viewing",
    back: "Edit before paying",
    changeTemplate: "Change template",
    finalTitle: "Unlock the final PDF",
    finalText:
      "Your resume stays saved in your profile, ready to edit and download again with the selected template.",
    singlePayment: "One-time payment",
    noSubscription: "No subscription",
    previewBeforePay: "Temporary watermark",
    secure: "Secure checkout with trusted payment providers",
    priceValue: PRICING.paypal.shortLabel,
    priceCurrency: PRICING.paypal.currency,
    processingPayment: "Processing payment...",
    processing: "Processing...",
    also: "or pay with",
    includedTitle: "After payment",
    includedItems: [
      "Immediate PDF download without watermark",
      "Resume saved and editable from your profile",
      "New downloads with the selected template",
    ],
    mpButton: "Mercado Pago",
    paypalButton: "Unlock PDF",
    paypalButtonNote: "International payment in USD",
    mpError: "Could not start Mercado Pago checkout. Try again.",
    paypalError: "Could not start PayPal checkout. Try again.",
    paymentError: "Payment error. Try again.",
    signInToPay: `Sign in to pay ${PRICING.mercadoPago.label}`,
    signInToPayInternational: `Sign in to pay ${PRICING.paypal.label}`,
    signInReturn:
      "You will return to this same resume to complete payment without generating it again.",
    paymentMethodsAfterLogin:
      "Mercado Pago and PayPal become available after you sign in.",
    photoSyncing: "Saving your photo securely...",
    photoSyncingDetail:
      "Your resume is ready. Payment becomes available when this upload finishes.",
    photoSyncError: "We could not save the photo yet.",
    photoSyncErrorDetail:
      "Retry the upload or continue without a photo. The rest of your resume is saved.",
    retryPhoto: "Retry",
    continueWithoutPhoto: "Continue without photo",
    emailTitle: "Where should we send your resume?",
    emailText:
      "After payment, we’ll send a link to edit and download your resume again.",
    emailLabel: "Delivery email",
    emailPlaceholder: "you@email.com",
    emailContinue: "Continue to",
    emailPrivacy: "No subscription or promotional emails.",
    emailInvalid: "Enter a valid email to receive your resume.",
    guestAccess:
      "After payment, download it in this browser and receive permanent access by email.",
  },
} as const;

type Props = {
  cvData: RespuestaCV["cv"];
  onCompleteDetails: (cv: RespuestaCV["cv"]) => void;
  template: string;
  onBack: () => void;
  pendingCvId: string | null;
  purchaseKey?: string;
  onPendingCvId: (id: string) => void;
  onChangeTemplate: () => void;
  currentUser: CheckoutUser | null;
  guestCheckoutEnabled: boolean;
  onPrepareGuestCheckout: (
    contactEmail: string,
  ) => Promise<RespuestaCV["cv"]>;
  onAuthRequired: () => void;
  photoSyncState: PhotoSyncState;
  onRetryPhotoSync: () => void;
  onContinueWithoutPhoto: () => void;
  language: AppLanguage;
  initialCountryCode?: string | null;
};

export default function CVPreviewStepPurple({
  cvData,
  onCompleteDetails,
  template,
  onBack,
  pendingCvId,
  purchaseKey,
  onPendingCvId,
  onChangeTemplate,
  currentUser,
  guestCheckoutEnabled,
  onPrepareGuestCheckout,
  onAuthRequired,
  photoSyncState,
  onRetryPhotoSync,
  onContinueWithoutPhoto,
  language,
  initialCountryCode,
}: Props) {
  const needsDetails = !cvData.nombre.trim() || !cvData.contacto.length;
  const [loading, setLoading] = useState(false);
  const [loadingPayPal, setLoadingPayPal] = useState(false);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [mobilePdfView, setMobilePdfView] = useState(false);
  const [canRenderInlinePreview, setCanRenderInlinePreview] = useState(
    () => typeof window !== "undefined" && window.matchMedia(inlinePdfQuery).matches,
  );
  const [guestEmailOpen, setGuestEmailOpen] = useState(false);
  const [guestEmail, setGuestEmail] = useState("");
  const [guestEmailError, setGuestEmailError] = useState("");
  const [preparingGuestCheckout, setPreparingGuestCheckout] = useState(false);
  const [pendingPaymentMethod, setPendingPaymentMethod] = useState<
    "mercado_pago" | "paypal" | null
  >(null);
  const { market, setMarket } = useMarket(initialCountryCode);
  const previewViewedTracked = useRef(false);
  const checkoutViewedTracked = useRef(false);
  const checkoutInFlight = useRef(false);
  const preparingGuestRef = useRef(false);
  const [checkoutRecoveryUrl, setCheckoutRecoveryUrl] = useState<string | null>(null);
  const copy = checkoutCopy[language];
  const cvScore = useMemo(() => calculateCvScore(cvData, language), [cvData, language]);
  const passedChecks = cvScore.items.filter((item) => item.passed).length;

  const recordPaymentFailure = (provider: "mercado_pago" | "paypal", code: "checkout_http_error" | "checkout_network_error" | "checkout_missing_url", cvId: string | null = pendingCvId) => {
    recordAnalyticsEvent({ event_name: "payment_failed", stage: "checkout", error_code: code, payment_provider: provider, template, language, is_guest: !currentUser || currentUser.isAnonymous, cv_id: cvId ?? undefined });
  };

  const handlePayPal = async (
    paymentCv: RespuestaCV["cv"] = cvData,
    contactEmail?: string,
  ) => {
    if (photoSyncState !== "idle" || checkoutInFlight.current) return;
    checkoutInFlight.current = true;
    setCheckoutRecoveryUrl(null);

    let failureTracked = false;
    const attribution = getLandingAttribution();

    setLoadingPayPal(true);
    track("Payment Started", {
      template,
      price: PRICING.paypal.amount,
      currency: PRICING.paypal.currency,
      method: "paypal",
      language,
      ...attribution,
    });
    try {
      const res = await fetch("/api/create-paypal-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cvId: pendingCvId ?? undefined,
          purchaseKey,
          cvData: paymentCv,
          template,
          language,
          contactEmail,
          attribution,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        if (errorData?.cvId) onPendingCvId(errorData.cvId);
        if (errorData?.recoveryUrl) setCheckoutRecoveryUrl(errorData.recoveryUrl);
        recordPaymentFailure("paypal", "checkout_http_error", errorData?.cvId ?? pendingCvId);
        track("PayPal Order Failed", {
          status: res.status,
          template,
          language,
          ...attribution,
        });
        failureTracked = true;
        console.error("Error creating PayPal order:", errorData);
        toast.error(copy.paypalError);
        return;
      }

      const { cvId, approveUrl } = await res.json();

      if (cvId) onPendingCvId(cvId);

      if (approveUrl) {
        track("Payment Redirected", {
          template,
          price: PRICING.paypal.amount,
          currency: PRICING.paypal.currency,
          method: "paypal",
          language,
          ...attribution,
        });
        recordGaFunnelEvent("payment_started", {
          template,
          language,
          value: PRICING.paypal.amount,
          currency: PRICING.paypal.currency,
          payment_type: "paypal",
          ...attribution,
        });
        window.location.href = approveUrl;
      } else {
        recordPaymentFailure("paypal", "checkout_missing_url", cvId ?? pendingCvId);
        track("PayPal Order Failed", { template, ...attribution });
        failureTracked = true;
        toast.error(copy.paypalError);
      }
    } catch (error) {
      if (!failureTracked) {
        recordPaymentFailure("paypal", "checkout_network_error");
        track("PayPal Order Failed", { template, ...attribution });
      }
      console.error("Error en handlePayPal:", error);
      toast.error(copy.paymentError);
    } finally {
      checkoutInFlight.current = false;
      setLoadingPayPal(false);
    }
  };

  const handlePay = async (
    paymentCv: RespuestaCV["cv"] = cvData,
    contactEmail?: string,
  ) => {
    if (photoSyncState !== "idle" || checkoutInFlight.current) return;
    checkoutInFlight.current = true;
    setCheckoutRecoveryUrl(null);

    let failureTracked = false;
    const attribution = getLandingAttribution();

    setLoading(true);
    track("Payment Started", {
      template,
      price: PRICING.mercadoPago.amount,
      currency: PRICING.mercadoPago.currency,
      method: "mercado_pago",
      language,
      ...attribution,
    });
    try {
      const res = await fetch("/api/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cvId: pendingCvId ?? undefined,
          purchaseKey,
          cvData: paymentCv,
          template,
          language,
          contactEmail,
          attribution,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        if (errorData?.cvId) onPendingCvId(errorData.cvId);
        if (errorData?.recoveryUrl) setCheckoutRecoveryUrl(errorData.recoveryUrl);
        recordPaymentFailure("mercado_pago", "checkout_http_error", errorData?.cvId ?? pendingCvId);
        track("Payment Preference Failed", {
          status: res.status,
          template,
          language,
          ...attribution,
        });
        failureTracked = true;
        console.error("Error al crear preferencia:", errorData);
        toast.error(copy.mpError);
        return;
      }

      const { cvId, init_point } = await res.json();

      if (cvId) onPendingCvId(cvId);

      if (init_point) {
        track("Payment Redirected", {
          template,
          price: PRICING.mercadoPago.amount,
          currency: PRICING.mercadoPago.currency,
          method: "mercado_pago",
          language,
          ...attribution,
        });
        recordGaFunnelEvent("payment_started", {
          template,
          language,
          value: PRICING.mercadoPago.amount,
          currency: PRICING.mercadoPago.currency,
          payment_type: "mercado_pago",
          ...attribution,
        });
        window.location.href = init_point;
      } else {
        recordPaymentFailure("mercado_pago", "checkout_missing_url", cvId ?? pendingCvId);
        track("Payment Preference Failed", { template, ...attribution });
        failureTracked = true;
        toast.error(copy.mpError);
      }
    } catch (error) {
      if (!failureTracked) {
        recordPaymentFailure("mercado_pago", "checkout_network_error");
        track("Payment Preference Failed", {
          template,
          ...getLandingAttribution(),
        });
      }
      console.error("Error en handlePay:", error);
      toast.error(copy.paymentError);
    } finally {
      checkoutInFlight.current = false;
      setLoading(false);
    }
  };

  const renderTemplate = useMemo(() => {
    return (
      <PDFViewerPane
        cv={cvData}
        template={template}
        watermark
        className="h-full w-full border-0"
      />
    );
  }, [cvData, template]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(inlinePdfQuery);
    const syncPreviewMode = () => {
      setCanRenderInlinePreview(mediaQuery.matches);
      if (mediaQuery.matches) setMobilePreviewOpen(false);
    };

    syncPreviewMode();
    mediaQuery.addEventListener("change", syncPreviewMode);

    return () => {
      mediaQuery.removeEventListener("change", syncPreviewMode);
    };
  }, []);

  useEffect(() => {
    const storedEmail = window.sessionStorage.getItem(
      GUEST_CHECKOUT_EMAIL_KEY,
    );
    if (storedEmail) setGuestEmail(storedEmail);
  }, []);

  useEffect(() => {
    if (previewViewedTracked.current) return;
    previewViewedTracked.current = true;
    const attribution = getLandingAttribution();
    const isGuest = !currentUser || currentUser.isAnonymous;
    track("Preview Viewed", {
      template,
      language,
      is_guest: isGuest,
      ...attribution,
    });
    recordAnalyticsEvent({
      event_name: "preview_viewed",
      language,
      template,
      is_guest: isGuest,
      ...attribution,
    });
  }, [currentUser, language, template]);

  useEffect(() => {
    if (needsDetails || checkoutViewedTracked.current || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const offerVisible = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5,
        );
        if (checkoutViewedTracked.current || !offerVisible) return;
        checkoutViewedTracked.current = true;
        const payload = {
          language,
          template,
          is_guest: !currentUser || currentUser.isAnonymous,
          ...getLandingAttribution(),
        };
        track("Checkout Viewed", payload);
        recordAnalyticsEvent({ event_name: "checkout_viewed", ...payload });
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    // Includes the mobile purchase bar; hidden desktop/mobile controls do not intersect.
    document.querySelectorAll("[data-checkout-offer]").forEach((element) => {
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [currentUser, language, template, needsDetails]);

  const paymentInProgress = loading || loadingPayPal || preparingGuestCheckout;
  const paymentUnavailable =
    paymentInProgress || photoSyncState !== "idle";
  const isPermanentUser = Boolean(currentUser && !currentUser.isAnonymous);
  const showDirectCheckout = isPermanentUser || guestCheckoutEnabled;
  const paypalIsPrimary = market === "international";
  const primaryPayment = paypalIsPrimary ? PRICING.paypal : PRICING.mercadoPago;
  const primaryPaymentPrice = primaryPayment.label;
  const primaryProvider = paypalIsPrimary ? "PayPal" : "Mercado Pago";
  const primaryPaymentCta = needsDetails
    ? language === "en" ? "Add my details" : "Completar mis datos"
    : !showDirectCheckout
    ? language === "en" ? "Sign in to pay" : "Ingresar para pagar"
    : language === "en" ? "Pay and unlock PDF" : "Pagar y desbloquear PDF";
  const mobileCta = paymentInProgress
    ? copy.processing
    : photoSyncState === "uploading"
      ? copy.photoSyncing
      : photoSyncState === "error" ? copy.photoSyncError : primaryPaymentCta;
  const securePaymentCopy = paypalIsPrimary
    ? language === "en"
      ? copy.secure
      : "Pago internacional seguro con PayPal, en USD"
    : copy.secure;

  const selectedPayment =
    pendingPaymentMethod === "paypal" ? PRICING.paypal : PRICING.mercadoPago;
  const selectedProvider = pendingPaymentMethod === "paypal" ? "PayPal" : "Mercado Pago";

  const openGuestEmail = (method: "mercado_pago" | "paypal") => {
    recordAnalyticsEvent({ event_name: "checkout_email_opened", stage: "email", payment_provider: method, template, language, is_guest: true });
    setPendingPaymentMethod(method);
    setGuestEmailError("");
    setGuestEmailOpen(true);
    track("Checkout Email Opened", { method, template, language, ...getLandingAttribution() });
  };

  const requestPayment = (method: "mercado_pago" | "paypal") => {
    if (needsDetails) {
      requestAnimationFrame(() => {
        document.getElementById(cvData.nombre ? "preview-contact" : "preview-name")?.focus();
      });
      return;
    }
    if (paymentUnavailable || checkoutInFlight.current || preparingGuestRef.current) return;
    recordAnalyticsEvent({ event_name: "payment_clicked", stage: "checkout", payment_provider: method, template, language, is_guest: !currentUser || currentUser.isAnonymous, cv_id: pendingCvId ?? undefined });
    track("Checkout Payment Clicked", { method, template, language, ...getLandingAttribution() });
    if (!currentUser && guestCheckoutEnabled) {
      openGuestEmail(method);
      return;
    }
    if (currentUser?.isAnonymous) {
      if (!guestCheckoutEnabled) {
        onAuthRequired();
        return;
      }
      const email = normalizeCheckoutEmail(guestEmail);
      if (!email) {
        openGuestEmail(method);
        return;
      }
      void (method === "paypal"
        ? handlePayPal(cvData, email)
        : handlePay(cvData, email));
      return;
    }
    if (!currentUser) {
      onAuthRequired();
      return;
    }
    void (method === "paypal" ? handlePayPal() : handlePay());
  };

  const handleGuestEmailSubmit = async () => {
    if (preparingGuestRef.current || checkoutInFlight.current) return;
    const email = normalizeCheckoutEmail(guestEmail);
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setGuestEmailError(copy.emailInvalid);
      return;
    }

    const method = pendingPaymentMethod ?? (paypalIsPrimary ? "paypal" : "mercado_pago");
    preparingGuestRef.current = true;
    setGuestEmailError("");
    setPreparingGuestCheckout(true);
    recordAnalyticsEvent({
      event_name: "guest_email_submitted",
      language,
      template,
      is_guest: true,
      ...getLandingAttribution(),
    });

    try {
      const preparedCv = await onPrepareGuestCheckout(email);
      setGuestEmail(email);
      setGuestEmailOpen(false);
      if (method === "paypal") {
        await handlePayPal(preparedCv, email);
      } else {
        await handlePay(preparedCv, email);
      }
    } catch (error) {
      console.error("No se pudo preparar el checkout invitado", error);
      recordAnalyticsEvent({ event_name: "payment_failed", stage: "email", error_code: "guest_session_error", payment_provider: method, template, language, is_guest: true });
      toast.error(
        error instanceof Error ? error.message : copy.paymentError,
      );
    } finally {
      preparingGuestRef.current = false;
      setPreparingGuestCheckout(false);
      setPendingPaymentMethod(null);
    }
  };

  const handlePrimaryPayment = () => {
    requestPayment(paypalIsPrimary ? "paypal" : "mercado_pago");
  };

  const handlePrimaryPaymentFromPreview = () => {
    setMobilePreviewOpen(false);
    handlePrimaryPayment();
  };

  return (
    <div className={`mx-auto w-full max-w-6xl space-y-3 sm:space-y-6 ${canRenderInlinePreview ? "" : "pb-[calc(8rem+env(safe-area-inset-bottom))]"}`}>
      <div className="mx-auto max-w-[340px] space-y-2 text-left sm:max-w-none sm:text-center">
        <h2 className="text-[1.65rem] font-bold leading-tight text-white sm:text-3xl">
          <span className="sm:hidden">{language === "en" ? "Review your resume" : "Revisá tu CV"}</span>
          <span className="hidden sm:inline">{copy.title}</span>
        </h2>
        <p className="max-w-[320px] text-sm leading-6 text-slate-400 sm:mx-auto sm:max-w-none sm:text-base">
          <span className="sm:hidden">{language === "en" ? "Pay once for a watermark-free PDF and future edits." : "Pagá una vez por el PDF sin marca de agua y editalo después desde tu perfil."}</span>
          <span className="hidden sm:inline">{copy.subtitle}</span>
        </p>
      </div>

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#2A2A2D] shadow-2xl shadow-black/30 sm:bg-white">
          {!canRenderInlinePreview && (
            <>
              <div className="flex items-center justify-between gap-1 border-b border-white/10 bg-[#15151A] px-2 py-1 text-white">
                <button type="button" disabled={paymentInProgress} onClick={onBack} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[#A78BFA]">
                  <ArrowLeft className="size-4" />
                  {language === "en" ? "Edit details" : "Editar datos"}
                </button>
                <button type="button" disabled={paymentInProgress} onClick={onChangeTemplate} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#C4B5FD] focus-visible:ring-2 focus-visible:ring-[#A78BFA]">
                  <Palette className="size-4" />
                  {copy.changeTemplate}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 bg-[#15151A] px-2 pb-2">
                <button
                  type="button"
                  onClick={() => { setMobilePdfView(false); setMobilePreviewOpen(true); }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111113] px-1 text-sm font-bold text-white shadow-lg shadow-black/25 transition hover:bg-[#1C1C22]"
                >
                  <Maximize2 className="h-4 w-4" />
                  {copy.viewCv}
                </button>
                <button
                  type="button"
                  onClick={() => { setMobilePdfView(true); setMobilePreviewOpen(true); }}
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-[#111113] px-1 text-sm font-bold text-white transition hover:bg-[#1C1C22]"
                >
                  {language === "en" ? "View PDF layout" : "Ver diseño PDF"}
                </button>
              </div>
            </>
          )}
          <div
            className={canRenderInlinePreview ? "relative flex aspect-[1/1.414] w-full overflow-hidden" : "w-full"}
            role="region"
            aria-label={language === "en" ? "Resume preview" : "Vista previa del CV"}
          >
            {canRenderInlinePreview ? renderTemplate : (
              <MobileCvPreview cv={cvData} template={template} language={language} />
            )}
          </div>
          {canRenderInlinePreview && (
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/55 to-transparent px-4 pb-4 pt-12 text-center">
              <p className="hidden text-sm font-medium text-white sm:block">
                {language === "en"
                  ? "Scroll to review the full resume"
                  : "Desplazate para revisar todo el CV"}
              </p>
              <p className="hidden text-xs text-white/80 sm:mt-1 sm:block">
                {copy.protectedText}
              </p>
            </div>
          )}
        </div>

        <Dialog open={mobilePreviewOpen} onOpenChange={setMobilePreviewOpen}>
          <DialogContent className="fixed inset-0 left-0 top-0 z-50 flex h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-[#0F0F10] p-0 text-white shadow-none sm:max-w-none [&>button]:hidden">
            <DialogTitle className="sr-only">{copy.protectedTitle}</DialogTitle>
            <DialogDescription className="sr-only">
              {language === "en"
                ? "Review your generated resume before paying for the download."
                : "Revisa tu CV generado antes de pagar la descarga."}
            </DialogDescription>

            <div className="z-20 shrink-0 border-b border-white/10 bg-[#111113]/95 px-4 py-3 backdrop-blur [@media(max-height:500px)]:flex [@media(max-height:500px)]:justify-between [@media(max-height:500px)]:py-1">
              <div className="mb-3 [@media(max-height:500px)]:mb-0 flex items-center justify-between gap-3">
                <div className="[@media(max-height:500px)]:hidden">
                  <p className="text-sm font-semibold">{copy.protectedTitle}</p>
                  <p className="mt-0.5 text-xs text-white/65">
                    {copy.protectedText}
                  </p>
                </div>
                <DialogClose asChild>
                  <button className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#7C3AED] px-4 text-sm font-semibold text-white">
                    <X className="h-4 w-4" />
                    {copy.close}
                  </button>
                </DialogClose>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setMobilePdfView(!mobilePdfView)} className="min-h-11 rounded-lg border border-white/15 px-3 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]">
                  {mobilePdfView
                    ? language === "en" ? "Back to reading view" : "Volver a la vista de lectura"
                    : language === "en" ? "View PDF layout" : "Ver diseño PDF"}
                </button>
                <button type="button" disabled={paymentInProgress} onClick={() => { setMobilePreviewOpen(false); onBack(); }} className="min-h-11 rounded-lg px-3 text-xs font-semibold text-[#C4B5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]">
                  {language === "en" ? "Edit details" : "Editar datos"}
                </button>
              </div>
            </div>

            <div key={mobilePdfView ? "pdf" : "reading"} className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#2A2A2D] px-3 py-4">
              {mobilePdfView ? (
                <MobilePdfPreview cv={cvData} template={template} language={language} />
              ) : (
                <div className="mx-auto w-full max-w-lg overflow-hidden rounded-xl bg-white">
                  <MobileCvPreview cv={cvData} template={template} language={language} />
                </div>
              )}
            </div>

            <div className="z-20 shrink-0 border-t border-white/10 bg-[#111113]/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur">
              <p className="mb-2 text-center text-xs font-medium">{primaryPaymentPrice} · {primaryProvider} · {copy.singlePayment}</p>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <button
                  type="button"
                  onClick={handlePrimaryPaymentFromPreview}
                  disabled={paymentUnavailable}
                  className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 py-2 text-sm leading-tight font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-70 ${
                    paypalIsPrimary
                      ? "bg-[#0070BA] hover:bg-[#005EA6]"
                      : "bg-[#009EE3] hover:bg-[#008FCC]"
                  }`}
                >
                  {paymentInProgress || photoSyncState === "uploading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <LockKeyhole className="h-4 w-4" />
                  )}
                  {mobileCta}
                </button>
                <DialogClose asChild>
                  <button className="flex h-12 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] px-4 text-sm font-semibold text-white/80">
                    {copy.closePreview}
                  </button>
                </DialogClose>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Card
          id="checkout-panel"
          className="scroll-mt-24 min-w-0 border-white/10 bg-[#15151A] text-white shadow-2xl shadow-black/30"
        >
          <CardContent className="space-y-4 p-4 sm:p-5">
            <div className={canRenderInlinePreview ? "flex flex-wrap items-center justify-between gap-2" : "hidden"}>
              <button
                type="button"
                disabled={paymentInProgress}
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-white/68 transition hover:border-white/18 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                {copy.back}
              </button>

              <button
                type="button"
                disabled={paymentInProgress}
                onClick={onChangeTemplate}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-[#C4B5FD] transition hover:border-[#A78BFA]/40 hover:text-white"
              >
                <Palette className="h-4 w-4" />
                {copy.changeTemplate}
              </button>
            </div>

            {needsDetails && (
              <PreviewDetails cv={cvData} en={language === "en"} onSave={updated => {
                onCompleteDetails(updated);
                window.scrollTo({ top: 0, behavior: "instant" });
              }} />
            )}
            <div className="rounded-[1.5rem] border border-white/10 bg-[#111115] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-[#7C3AED]/16 text-[#C4B5FD] ring-1 ring-[#7C3AED]/25">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A78BFA]">
                    {copy.previewBeforePay}
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-tight text-white sm:text-2xl">
                    {copy.finalTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/68">
                    {language === "en" ? "One resume, with later editing and new PDF downloads using the chosen template." : "Un CV, con edición posterior y nuevas descargas en PDF con la plantilla elegida."}
                  </p>
                </div>
              </div>

              <CommercialOffer language={language} market={market} className="mt-4 text-sm leading-6 text-white/70" />
              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8] sm:text-xs">
                    {copy.singlePayment}
                  </p>
                  <p className="mt-1 text-xs font-medium text-white/48">
                    <span>{copy.noSubscription}</span>
                  </p>
                </div>
                <div className="flex flex-shrink-0 items-end gap-2">
                  <span className="text-4xl font-black leading-none text-white sm:text-5xl">
                    {primaryPayment.shortLabel}
                  </span>
                  <span className="pb-1 text-sm font-semibold text-white/62">
                    {primaryPayment.currency}
                  </span>
                </div>
              </div>
            </div>

            {pendingCvId ? (
              <p role="status" className="text-xs leading-5 text-white/65">
                {language === "en"
                  ? "Your edits are saved as a new version. Previous payment links still refer to the previous version. We check that purchase before issuing another link; an active or unverified order must be resolved first."
                  : "Tus cambios se conservan como una nueva versión. Los enlaces anteriores siguen asociados a la versión anterior. Verificamos esa compra antes de emitir otro enlace: si sigue activa o no podemos comprobarla, primero hay que resolverla."}
              </p>
            ) : null}
            <MarketSelector market={market} onChange={setMarket} />
            {checkoutRecoveryUrl ? (
              <a href={checkoutRecoveryUrl} className="block rounded-xl border border-amber-300/25 p-3 text-sm text-amber-100" role="status">
                {language === "en" ? "A previous purchase needs verification. Review it before paying again." : "Hay una compra anterior por verificar. Revisala antes de volver a pagar."}
              </a>
            ) : null}

            {photoSyncState === "uploading" ? (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-[#67D2FF]/18 bg-[#67D2FF]/[0.07] p-4"
              >
                <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-[#67D2FF]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {copy.photoSyncing}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/58">
                    {copy.photoSyncingDetail}
                  </p>
                </div>
              </div>
            ) : null}

            {photoSyncState === "error" ? (
              <div
                role="alert"
                className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.07] p-4"
              >
                <p className="text-sm font-semibold text-amber-100">
                  {copy.photoSyncError}
                </p>
                <p className="mt-1 text-xs leading-5 text-white/58">
                  {copy.photoSyncErrorDetail}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onRetryPhotoSync}
                    className="inline-flex h-9 items-center justify-center rounded-full bg-[#F6F2EA] px-4 text-xs font-semibold text-[#121114]"
                  >
                    {copy.retryPhoto}
                  </button>
                  <button
                    type="button"
                    onClick={onContinueWithoutPhoto}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-4 text-xs font-semibold text-white/72"
                  >
                    {copy.continueWithoutPhoto}
                  </button>
                </div>
              </div>
            ) : null}

            {needsDetails ? null : showDirectCheckout ? (
              <div data-checkout-offer className="flex flex-col gap-2.5">
              {!paypalIsPrimary ? <>
              <Button
                disabled={paymentUnavailable}
                onClick={() => requestPayment("mercado_pago")}
                className={`group w-full overflow-hidden rounded-xl border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-70 ${
                  paypalIsPrimary
                    ? "order-3 h-12 border-[#008FCC] bg-[#009EE3] text-white shadow-none hover:border-[#007EB5] hover:bg-[#008FCC] hover:shadow-none sm:h-14"
                    : "order-1 h-14 border-[#008FCC] bg-[#009EE3] text-white shadow-none hover:border-[#007EB5] hover:bg-[#008FCC] hover:shadow-none sm:h-14"
                }`}
              >
                {loading ? (
                  <div
                    className="flex items-center justify-center gap-2 text-white"
                  >
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{copy.processingPayment}</span>
                  </div>
                ) : (
                  <div className="grid w-full grid-cols-[42px_1fr_auto] items-center gap-3 px-1">
                    <span className="flex h-9 w-10 shrink-0 items-center justify-center">
                      <Image
                        src="/logompsolomano.png"
                        alt="Mercado Pago"
                        width={36}
                        height={36}
                        className="h-8 w-8 object-contain"
                      />
                    </span>
                    <span className="min-w-0 text-center text-[15px] font-semibold tracking-[-0.01em] sm:text-base">
                      {copy.mpButton}
                    </span>
                    <span className="shrink-0 rounded-md bg-white/14 px-2 py-1 text-xs font-semibold text-white sm:text-sm">
                      {PRICING.mercadoPago.label}
                    </span>
                  </div>
                )}
              </Button>

              <div className="order-2 flex items-center justify-center">
                <div className="flex items-center gap-1.5">
                  <div className="h-px w-8 bg-white/14" />
                  <span className="text-xs uppercase tracking-wider text-white/40">
                    {copy.also}
                  </span>
                  <div className="h-px w-8 bg-white/14" />
                </div>
              </div>
              </> : null}
              <Button
                disabled={paymentUnavailable}
                onClick={() => requestPayment("paypal")}
                className={`w-full rounded-2xl border text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70 ${
                  paypalIsPrimary
                    ? "order-1 h-14 border-[#0070BA]/25 bg-[#0070BA] shadow-lg shadow-[#0070BA]/15 hover:bg-[#005EA6] sm:h-16"
                    : "order-3 h-12 border-white/10 bg-white/[0.045] shadow-none hover:bg-white/[0.07] sm:h-14"
                }`}
              >
                {loadingPayPal ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{copy.processing}</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <Image
                      src="/paypal.png"
                      alt="PayPal"
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                    <span className="flex min-w-0 flex-1 flex-col items-start leading-tight">
                      <span className="text-base font-bold sm:text-lg">
                        {copy.paypalButton}
                      </span>
                      <span className="hidden text-[11px] font-medium text-white/60 sm:block">
                        {paypalIsPrimary && language === "es"
                          ? "Pago internacional en USD"
                          : copy.paypalButtonNote}
                      </span>
                    </span>
                    <span className="flex-shrink-0 text-sm font-semibold sm:text-base">
                      {PRICING.paypal.label}
                    </span>
                  </div>
                )}
              </Button>
              {!isPermanentUser ? (
                <p className="order-4 text-center text-[11px] leading-5 text-white/48">
                  {copy.emailPrivacy}{" "}
                  <button
                    type="button"
                    onClick={onAuthRequired}
                    className="font-semibold text-[#C4B5FD] underline-offset-4 hover:underline"
                  >
                    {language === "en" ? "I already have an account" : "Ya tengo cuenta"}
                  </button>
                </p>
              ) : null}
              </div>
            ) : (
              <div data-checkout-offer className="rounded-2xl border border-[#D7C8FF]/18 bg-[#D7C8FF]/[0.055] p-3.5">
                <Button
                  onClick={onAuthRequired}
                  className="h-14 w-full rounded-xl border border-[#F6F2EA]/15 bg-[#F6F2EA] px-4 text-sm font-bold text-[#121114] shadow-none transition hover:bg-white sm:text-base"
                >
                  <LockKeyhole className="mr-2 h-4 w-4" />
                  {paypalIsPrimary
                    ? copy.signInToPayInternational
                    : copy.signInToPay}
                </Button>
                <p className="mt-3 text-center text-xs leading-5 text-white/64 sm:text-sm">
                  {copy.signInReturn}
                </p>
                <p className="mt-1.5 text-center text-[11px] leading-5 text-white/42">
                  {copy.paymentMethodsAfterLogin}
                </p>
              </div>
            )}

            <div className="flex items-start gap-2 rounded-2xl border border-emerald-500/18 bg-emerald-500/[0.08] px-4 py-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
              <span className="text-sm font-semibold leading-5 text-emerald-300">
                {securePaymentCopy}
              </span>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#C4B5FD]">
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="mailto:soporte@vitaespark.com">{language === "en" ? "Contact support" : "Contactar soporte"}</a>
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={language === "en" ? "/refund" : "/reembolsos"} target="_blank" rel="noopener noreferrer">{language === "en" ? "Refund policy" : "Política de reembolsos"}</a>
            </div>

            <details className="border-t border-white/10 pt-4">
              <summary className="cursor-pointer text-sm text-white/70">{language === "en" ? "Review resume clarity" : "Revisar claridad del CV"}</summary>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/46">
                    {language === "en" ? "Clarity check" : "Chequeo de claridad"}
                  </p>
                  <h4 className="mt-1 text-base font-semibold text-white">
                    {language === "en" ? "What is already clear in your resume" : "Lo que ya está resuelto en tu CV"}
                  </h4>
                </div>
                <div className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-white/72">
                  {passedChecks}/{cvScore.items.length} {language === "en" ? "clear" : "claros"}
                </div>
              </div>
              <div className="mt-4 grid gap-2">
                {cvScore.items.map((item) => (
                  <div key={item.label} className="flex items-start gap-2">
                    <CheckCircle
                      className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                        item.passed ? "text-emerald-300" : "text-white/28"
                      }`}
                    />
                    <div>
                      <p className="text-xs font-semibold text-white/82">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-white/52">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </details>

          </CardContent>
        </Card>
      </div>

      <Dialog
        open={guestEmailOpen}
        onOpenChange={(open) => {
          if (!preparingGuestCheckout) setGuestEmailOpen(open);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto overscroll-contain w-[calc(100vw-2rem)] max-w-md rounded-[1.75rem] border-white/10 bg-[#15151A] p-0 text-white shadow-2xl shadow-black/50 [&>button]:text-white/55">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleGuestEmailSubmit();
            }}
          >
            <div className="border-b border-white/8 px-4 py-3 sm:px-6 sm:py-5">
              <div className="hidden sm:flex h-11 w-11 items-center justify-center rounded-2xl border border-[#67D2FF]/20 bg-[#67D2FF]/10 text-[#67D2FF]">
                <Mail className="h-5 w-5" />
              </div>
              <DialogTitle className="pr-6 text-xl font-bold tracking-[-0.02em] sm:mt-4">
                {copy.emailTitle}
              </DialogTitle>
              <DialogDescription className="mt-2 text-sm leading-6 text-white/58">
                {copy.emailText}
              </DialogDescription>
            </div>

            <div className="space-y-3 px-4 py-3 sm:space-y-4 sm:px-6 sm:py-5">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] p-3 text-sm">
                <span>{copy.singlePayment} · {selectedProvider}</span>
                <strong className="shrink-0">{selectedPayment.label}</strong>
              </div>
              <p className="text-xs leading-5 text-white/60">
                {language === "en"
                  ? "No account needed. Pay securely on the provider’s site."
                  : "Sin registro. Completás el pago en el sitio del proveedor."}
              </p>
              <label className="block">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/48">
                  {copy.emailLabel}
                </span>
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoFocus
                  value={guestEmail}
                  onChange={(event) => {
                    setGuestEmail(event.target.value);
                    if (guestEmailError) setGuestEmailError("");
                  }}
                  placeholder={copy.emailPlaceholder}
                  aria-invalid={Boolean(guestEmailError)}
                  aria-describedby={guestEmailError ? "guest-email-error" : undefined}
                  className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-[#0F0F12] px-4 text-base text-white outline-none transition placeholder:text-white/28 focus:border-[#67D2FF]/55 focus:ring-2 focus:ring-[#67D2FF]/12"
                />
              </label>
              {guestEmailError ? (
                <p id="guest-email-error" role="alert" className="text-xs font-medium text-rose-300">
                  {guestEmailError}
                </p>
              ) : null}

              <Button
                type="submit"
                disabled={preparingGuestCheckout}
                className="h-13 w-full rounded-xl bg-[#F6F2EA] text-sm font-bold text-[#121114] shadow-none hover:bg-white disabled:cursor-wait"
              >
                {preparingGuestCheckout ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <LockKeyhole className="mr-2 h-4 w-4" />
                )}
                {preparingGuestCheckout
                  ? copy.processing
                  : `${copy.emailContinue} ${selectedProvider}`}
              </Button>
              <p className="text-center text-[11px] leading-5 text-white/42">
                {copy.emailPrivacy}
              </p>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <div data-checkout-offer className={canRenderInlinePreview ? "hidden" : "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#101013]/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-2xl shadow-black/40 backdrop-blur"}>
        <div className="mx-auto max-w-md space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <span className="text-xs text-white/75">
              <strong className="text-base tabular-nums text-white">{primaryPaymentPrice}</strong> · {copy.singlePayment}
            </span>
            <a href="#checkout-panel" className="-my-2 inline-flex min-h-10 items-center text-xs font-semibold text-[#C4B5FD] underline underline-offset-4">
              {language === "en" ? "Payment options" : "Opciones de pago"}
            </a>
          </div>
          {checkoutRecoveryUrl ? (
            <a href={checkoutRecoveryUrl} className="flex min-h-12 items-center justify-center rounded-xl border border-amber-300/40 text-sm font-semibold text-amber-100">
              {language === "en" ? "Review previous payment" : "Revisar el pago anterior"}
            </a>
          ) : (
            <button
              type="button"
              onClick={handlePrimaryPayment}
              disabled={paymentUnavailable}
              aria-busy={paymentInProgress || photoSyncState === "uploading"}
              className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-70 ${
                paypalIsPrimary ? "bg-[#0070BA] hover:bg-[#005EA6]" : "bg-[#007EB5] hover:bg-[#006A99]"
              }`}
            >
              {paymentInProgress || photoSyncState === "uploading" ? (
                <Loader2 className="size-4 shrink-0 animate-spin" />
              ) : (
                <LockKeyhole className="size-4 shrink-0" />
              )}
              <span>{mobileCta}</span>
              {showDirectCheckout && !needsDetails && !paymentUnavailable && (
                <span className="shrink-0 border-l border-white/35 pl-2 text-xs font-medium">{primaryProvider}</span>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PreviewDetails({ cv, en, onSave }: {
  cv: RespuestaCV["cv"];
  en: boolean;
  onSave: Props["onCompleteDetails"];
}) {
  const [error, setError] = useState("");
  const field = "mt-1.5 block w-full scroll-mb-40 rounded-xl border border-white/20 bg-white/5 px-3 py-3 text-base outline-none focus:border-violet-300";
  return (
    <form className="space-y-3 rounded-2xl border border-violet-300/25 bg-violet-400/[0.06] p-4 text-sm"
      onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const nombre = String(data.get("nombre") ?? "").trim();
        const contacto = contactLines(String(data.get("contacto") ?? ""));
        if (!CVSchema.shape.nombre.safeParse(nombre).success || !CVSchema.shape.contacto.safeParse(contacto).success) {
          setError(en ? "Enter your name and 1–8 contact lines of up to 240 characters each." : "Ingresá tu nombre y de 1 a 8 líneas de contacto de hasta 240 caracteres cada una.");
          return;
        }
        onSave({ ...cv, nombre, contacto });
      }}>
      <h3 className="text-lg font-semibold">{en ? "Personalize your resume" : "Completá tu CV"}</h3>
      <p className="leading-5 text-white/70">{en
        ? "Add your details before payment. You can review the result without generating again."
        : "Agregá tus datos antes de pagar. Vas a poder revisar cómo quedan sin volver a generar el CV."}</p>
      <label className="block">{en ? "Full name" : "Nombre completo"}
        <input id="preview-name" name="nombre" className={field} autoComplete="name" required maxLength={120} defaultValue={cv.nombre} />
      </label>
      <label className="block">{en ? "Email or phone" : "Correo o teléfono"}
        <textarea id="preview-contact" name="contacto" className={field} required maxLength={1200} rows={2}
          defaultValue={cv.contacto.join("\n")} placeholder={en ? "One contact per line" : "Un dato por línea"} />
      </label>
      {error && <p role="alert" className="text-rose-200">{error}</p>}
      <button type="submit" className="min-h-12 w-full rounded-full bg-[#F6F2EA] px-4 font-semibold text-[#111113]">
        {en ? "Update preview" : "Actualizar vista previa"}
      </button>
    </form>
  );
}
