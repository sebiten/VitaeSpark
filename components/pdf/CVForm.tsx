"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { comparePreview } from "@/lib/cv-analysis";
import { toast } from "sonner";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import type { DatosCVFormulario, RespuestaCV } from "@/lib/types/cv";
import TemplateSelector from "../TemplateSelector";
import { CommercialOffer } from "../CommercialOffer";
import { getCvTemplate, isCvTemplateId } from "@/lib/cv-templates";
import { Button } from "@/components/ui/button";
import { getRecommendedTemplateForRole } from "@/lib/job-landing";
import {
  getLandingAttribution,
  setLandingAttribution,
} from "@/lib/analytics-attribution";
import {
  recordAnalyticsEvent,
  recordGaFunnelEvent,
} from "@/lib/analytics-events";
import type { AppLanguage } from "@/lib/i18n";
import {
  getCreateIntentMessage,
  normalizeCreateIntent,
  type CreateIntent,
} from "@/lib/blog-intent";
import {
  CREATE_DRAFT_KEY,
  CREATE_DRAFT_VERSION,
  parseStoredCreateDraft,
  type FlowStep,
  type ResumeAction,
  type StoredCreateDraft,
} from "@/lib/create-flow-state";
import {
  getGuestPhoto,
  guestPhotoExtension,
  isEphemeralPhotoUrl,
  removeGuestPhoto,
  type PhotoSyncState,
} from "@/lib/guest-photo";
import {
  mergeSkillsToolTransfer,
  parseSkillsToolTransfer,
  SKILLS_TOOL_TRANSFER_KEY,
} from "@/lib/skills-tool";
import {
  GUEST_CHECKOUT_EMAIL_KEY,
  normalizeCheckoutEmail,
  type CheckoutUser,
} from "@/lib/guest-checkout";

type CVFormProps = {
  initialLanguage?: AppLanguage;
  initialIntent?: CreateIntent;
  initialRole?: string | null;
  initialTemplate?: string | null;
  initialResumeAction?: ResumeAction | null;
  currentUser: CheckoutUser | null;
  guestCheckoutEnabled: boolean;
  initialCountryCode?: string | null;
};

const CVFormStep = dynamic(() => import("../CVFormStep"), {
  ssr: false,
  loading: () => <FlowStepSkeleton label="Preparando formulario..." />,
});

const CVPreviewStep = dynamic(() => import("../CVPreviewStep"), {
  ssr: false,
  loading: () => <FlowStepSkeleton label="Preparando checkout..." />,
});

const CVPreviewEditor = dynamic(
  () => import("../CVPreviewEditor").then((module) => module.CVPreviewEditor),
  { ssr: false },
);

const createEmptyDraft = (): DatosCVFormulario => ({
  nombre: "",
  puesto: "",
  contacto: "",
  vacancy: "",
  sobreMi: "",
  experiencia: "",
  experienceMode: "with-experience",
  formacion: "",
  habilidades: "",
  idiomas: "",
  informacionAdicional: "",
});

const draftFieldNames: Array<keyof DatosCVFormulario> = [
  "nombre",
  "puesto",
  "contacto",
  "vacancy",
  "sobreMi",
  "experiencia",
  "formacion",
  "habilidades",
  "idiomas",
  "informacionAdicional",
];

function VacancyReview({ cv, vacancy, en }: { cv: RespuestaCV["cv"]; vacancy: string; en: boolean }) {
  const { matched, missing } = comparePreview(cv, vacancy);
  return (
    <details className="mx-auto max-w-3xl break-words rounded-2xl border border-violet-300/20 bg-violet-400/[0.06] px-4 text-sm">
      <summary className="cursor-pointer py-3 font-medium text-[#D8CAFF]">
        {en ? "Compare this resume with the posting" : "Comparar este CV con el aviso"}
      </summary>
      <div className="space-y-2 pb-4 leading-6">
        <p className="text-emerald-200">{en ? "In this resume" : "En este CV"} · {matched.join(", ") || (en ? "No exact matches" : "Sin coincidencias exactas")}</p>
        {missing.length > 0 && <p className="text-amber-200">{en ? "To review" : "Para revisar"} · {missing.join(", ")}</p>}
        <p className="text-white/70">{en
          ? "Up to 10 exact terms per group. Review the wording and edit your resume before paying."
          : "Hasta 10 palabras por grupo. Revisá el contexto y editá el CV antes de pagar si hace falta."}</p>
      </div>
    </details>
  );
}

function normalizeDraft(data: DatosCVFormulario): DatosCVFormulario {
  return {
    ...createEmptyDraft(),
    ...data,
    informacionAdicional: data.informacionAdicional ?? "",
  };
}

function hasDraftContent(data: DatosCVFormulario) {
  return (
    data.experienceMode === "no-experience" ||
    Boolean(data.foto_url) ||
    draftFieldNames.some((field) => {
      const value = data[field];
      return typeof value === "string" && value.trim().length > 0;
    })
  );
}

export default function CVForm({
  initialLanguage = "es",
  initialIntent = "general",
  initialRole = null,
  initialTemplate = null,
  initialResumeAction = null,
  currentUser,
  guestCheckoutEnabled,
  initialCountryCode,
}: CVFormProps) {
  const explicitTemplate = initialTemplate && isCvTemplateId(initialTemplate) ? initialTemplate : null;
  const [entryChoice, setEntryChoice] = useState<"continue" | "restart" | null>(null);
  const [entryDraft, setEntryDraft] = useState<StoredCreateDraft | null>(null);
  const [runtimeUser, setRuntimeUser] = useState<CheckoutUser | null>(currentUser);
  const [recommendedTemplate, setRecommendedTemplate] = useState(() =>
    getRecommendedTemplateForRole(initialRole),
  );
  const [selectedTemplate, setSelectedTemplate] = useState<string>(explicitTemplate ?? recommendedTemplate);
  const [editingPreview, setEditingPreview] = useState(false);
  const [pendingCvId, setPendingCvId] = useState<string | null>(null);
  const pendingCvIdRef = useRef<string | null>(null);
  const purchaseKeyRef = useRef<string | null>(null);
  const [cvData, setCvData] = useState<RespuestaCV["cv"] | null>(null);
  const [activeTab, setActiveTab] = useState<FlowStep>("form");
  const formStartedRef = useRef(false);
  const draftDataRef = useRef<DatosCVFormulario>(createEmptyDraft());
  const [draftPhotoUrl, setDraftPhotoUrl] = useState<string | null>(null);
  const [templateFlowTarget, setTemplateFlowTarget] = useState<"form" | "preview">(
    "form",
  );
  const [createIntent, setCreateIntent] = useState<CreateIntent>(initialIntent);
  const [draftReady, setDraftReady] = useState(false);
  const [resumeAction, setResumeAction] = useState<ResumeAction | null>(null);
  const [guestPhotoKey, setGuestPhotoKey] = useState<string | null>(null);
  const [photoSyncState, setPhotoSyncState] =
    useState<PhotoSyncState>("idle");
  const [photoSyncRetry, setPhotoSyncRetry] = useState(0);
  const draftRestoredRef = useRef(false);
  const selectedTemplateRef = useRef(selectedTemplate);
  const createIntentRef = useRef(createIntent);
  const generatedCvRef = useRef<RespuestaCV["cv"] | null>(null);
  const activeTabRef = useRef<FlowStep>(activeTab);
  const guestPhotoKeyRef = useRef<string | null>(null);
  const guestPhotoObjectUrlRef = useRef<string | null>(null);
  const guestPhotoHydrationRef = useRef<Promise<void> | null>(null);
  const autosaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suspendAutosaveRef = useRef(false);
  const intentMessage = getCreateIntentMessage(createIntent);
  const isPermanentUser = Boolean(runtimeUser && !runtimeUser.isAnonymous);

  const writeStoredDraft = useCallback(
    (
      action: ResumeAction | null = null,
      flowStep: FlowStep = activeTabRef.current,
    ) => {
      const currentData = normalizeDraft(draftDataRef.current);

      if (!hasDraftContent(currentData) && !generatedCvRef.current && !pendingCvIdRef.current && !purchaseKeyRef.current) {
        window.sessionStorage.removeItem(CREATE_DRAFT_KEY);
        return;
      }

      const data = {
        ...currentData,
        foto_url: isEphemeralPhotoUrl(currentData.foto_url)
          ? undefined
          : currentData.foto_url,
      };
      const generatedCv = generatedCvRef.current
        ? {
            ...generatedCvRef.current,
            foto_url: isEphemeralPhotoUrl(generatedCvRef.current.foto_url)
              ? undefined
              : generatedCvRef.current.foto_url,
          }
        : undefined;

      const storedDraft: StoredCreateDraft = {
        version: CREATE_DRAFT_VERSION,
        data,
        template: selectedTemplateRef.current,
        language: initialLanguage,
        intent: createIntentRef.current,
        action,
        flowStep,
        generatedCv,
        pendingCvId: pendingCvIdRef.current ?? undefined,
        purchaseKey: purchaseKeyRef.current ?? undefined,
        guestPhotoKey: guestPhotoKeyRef.current ?? undefined,
      };

      window.sessionStorage.setItem(
        CREATE_DRAFT_KEY,
        JSON.stringify(storedDraft),
      );
    },
    [initialLanguage],
  );

  const persistCurrentDraft = useCallback(
    (action: ResumeAction | null = null) => {
      if (suspendAutosaveRef.current) return;
      writeStoredDraft(action);
    },
    [writeStoredDraft],
  );

  const navigateToStep = useCallback(
    (step: FlowStep) => {
      if (step !== "preview") {
        suspendAutosaveRef.current = false;
      }
      activeTabRef.current = step;
      setActiveTab(step);
      if (
        generatedCvRef.current &&
        (!isPermanentUser || step !== "preview")
      ) {
        writeStoredDraft(null, step);
      }
      track("CV Funnel Step Viewed", {
        step,
        language: initialLanguage,
        ...getLandingAttribution(),
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [initialLanguage, isPermanentUser, writeStoredDraft],
  );

  const handleTemplateChoice = useCallback(
    (templateId: string) => {
      selectedTemplateRef.current = templateId;
      setSelectedTemplate(templateId);
      persistCurrentDraft();
    },
    [persistCurrentDraft],
  );

  const handleTemplateContinue = useCallback(() => {
      const templateId = selectedTemplateRef.current;
      const attribution = getLandingAttribution();
      const nextStep =
        templateFlowTarget === "preview" && cvData ? "preview" : "form";

      track("CV Template Selected", {
        template: templateId,
        language: initialLanguage,
        target_step: nextStep,
        ...attribution,
      });
      recordAnalyticsEvent({
        event_name: "template_selected",
        language: initialLanguage,
        template: templateId,
        ...attribution,
      });

      navigateToStep(nextStep);
      setTemplateFlowTarget("form");
    }, [cvData, initialLanguage, navigateToStep, templateFlowTarget]);

  const handleFormCompleted = useCallback(
    (data: RespuestaCV["cv"]) => {
      purchaseKeyRef.current = crypto.randomUUID();
      pendingCvIdRef.current = null;
      setPendingCvId(null);
      generatedCvRef.current = data;
      setCvData(data);
      const attribution = getLandingAttribution();
      track("CV Generated", {
        template: selectedTemplateRef.current,
        language: initialLanguage,
        ...attribution,
      });
      recordGaFunnelEvent("cv_generated", {
        template: selectedTemplateRef.current,
        language: initialLanguage,
        ...attribution,
      });
      suspendAutosaveRef.current = true;
      setResumeAction(null);
      activeTabRef.current = "preview";

      if (isPermanentUser && data.nombre && data.contacto.length) {
        window.sessionStorage.removeItem(CREATE_DRAFT_KEY);
      } else {
        writeStoredDraft(null, "preview");
      }

      navigateToStep("preview");
    },
    [initialLanguage, isPermanentUser, navigateToStep, writeStoredDraft],
  );

  const handlePreviewSave = (data: RespuestaCV["cv"]) => {
    draftDataRef.current = { ...draftDataRef.current, nombre: data.nombre, contacto: data.contacto.join("\n") };
    generatedCvRef.current = data;
    setCvData(data);
    writeStoredDraft(null, "preview");
    setEditingPreview(false);
  };

  const handlePendingCvId = (id: string) => {
    pendingCvIdRef.current = id;
    setPendingCvId(id);
    writeStoredDraft(null, "preview");
  };

  const handleFormStart = useCallback(() => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    recordAnalyticsEvent({
      event_name: "form_started",
      language: initialLanguage,
      template: selectedTemplateRef.current,
      ...getLandingAttribution(),
    });
  }, [initialLanguage]);

  const handleDraftChange = useCallback(
    (data: DatosCVFormulario) => {
      if (data.puesto && data.puesto !== draftDataRef.current.puesto) handleFormStart();
      draftDataRef.current = normalizeDraft(data);

      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current);
      }

      autosaveTimerRef.current = setTimeout(() => {
        persistCurrentDraft();
      }, 300);
    },
    [handleFormStart, persistCurrentDraft],
  );

  const handlePhotoUrlChange = useCallback(
    (url: string | null) => {
      setDraftPhotoUrl(url);
      draftDataRef.current = {
        ...draftDataRef.current,
        foto_url: url ?? undefined,
      };
      window.setTimeout(() => persistCurrentDraft(), 0);
    },
    [persistCurrentDraft],
  );

  const handleGuestPhotoPrepared = useCallback(
    (key: string, objectUrl: string) => {
      const previousKey = guestPhotoKeyRef.current;
      const previousObjectUrl = guestPhotoObjectUrlRef.current;

      if (previousKey && previousKey !== key) {
        void removeGuestPhoto(previousKey);
      }
      if (previousObjectUrl && previousObjectUrl !== objectUrl) {
        URL.revokeObjectURL(previousObjectUrl);
      }

      guestPhotoKeyRef.current = key;
      guestPhotoObjectUrlRef.current = objectUrl;
      setGuestPhotoKey(key);
      setPhotoSyncState("idle");
      handlePhotoUrlChange(objectUrl);
      window.setTimeout(() => persistCurrentDraft(), 0);
    },
    [handlePhotoUrlChange, persistCurrentDraft],
  );

  const handleGuestPhotoDiscarded = useCallback(() => {
    const key = guestPhotoKeyRef.current;
    const objectUrl = guestPhotoObjectUrlRef.current;

    guestPhotoKeyRef.current = null;
    guestPhotoObjectUrlRef.current = null;
    setGuestPhotoKey(null);
    setPhotoSyncState("idle");

    if (key) void removeGuestPhoto(key);
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }, []);

  const handleContinueWithoutGuestPhoto = useCallback(() => {
    handleGuestPhotoDiscarded();
    setDraftPhotoUrl(null);
    draftDataRef.current = {
      ...draftDataRef.current,
      foto_url: undefined,
    };

    if (generatedCvRef.current) {
      generatedCvRef.current = {
        ...generatedCvRef.current,
        foto_url: undefined,
      };
      setCvData(generatedCvRef.current);
    }

    window.setTimeout(
      () => writeStoredDraft(null, activeTabRef.current),
      0,
    );
  }, [handleGuestPhotoDiscarded, writeStoredDraft]);

  const handleRetryGuestPhotoSync = useCallback(() => {
    setPhotoSyncState("uploading");
    setPhotoSyncRetry((value) => value + 1);
  }, []);

  const handleAuthRequired = useCallback(
    (data: DatosCVFormulario, action: ResumeAction) => {
      suspendAutosaveRef.current = true;
      draftDataRef.current = normalizeDraft({
        ...data,
        foto_url: draftPhotoUrl ?? undefined,
      });
      writeStoredDraft(
        action,
        action === "checkout" ? "preview" : "form",
      );
      recordAnalyticsEvent({
        event_name: "auth_required",
        language: initialLanguage,
        template: selectedTemplateRef.current,
        ...getLandingAttribution(),
      });

      const nextParams = new URLSearchParams();
      if (initialLanguage === "en") nextParams.set("lang", "en");
      if (createIntentRef.current !== "general") {
        nextParams.set("intent", createIntentRef.current);
      }
      nextParams.set("resume", action);
      const nextPath = `/crear?${nextParams.toString()}`;
      window.location.assign(`/login?next=${encodeURIComponent(nextPath)}`);
    },
    [draftPhotoUrl, initialLanguage, writeStoredDraft],
  );

  const handleCheckoutAuthRequired = useCallback(() => {
    handleAuthRequired(draftDataRef.current, "checkout");
  }, [handleAuthRequired]);

  const handleResumeActionConsumed = useCallback(() => {
    setResumeAction(null);

    const rawDraft = window.sessionStorage.getItem(CREATE_DRAFT_KEY);
    if (rawDraft) {
      try {
        const storedDraft = JSON.parse(rawDraft) as StoredCreateDraft;
        window.sessionStorage.setItem(
          CREATE_DRAFT_KEY,
          JSON.stringify({ ...storedDraft, action: null }),
        );
      } catch {
        window.sessionStorage.removeItem(CREATE_DRAFT_KEY);
      }
    }

    const url = new URL(window.location.href);
    if (url.searchParams.has("resume")) {
      url.searchParams.delete("resume");
      window.history.replaceState(
        {},
        "",
        `${url.pathname}${url.search}${url.hash}`,
      );
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const landingPath = params.get("landing_path");
    const ctaLabel = params.get("cta_label");
    const sourceType = params.get("source_type");

    if (
      landingPath &&
      ctaLabel &&
      (sourceType === "landing" ||
        sourceType === "blog" ||
        sourceType === "tool")
    ) {
      setLandingAttribution({
        landing_path: landingPath,
        cta_label: ctaLabel,
        source_type: sourceType,
      });
    }

    const storedIntent = window.sessionStorage.getItem(
      "vitaespark-create-intent",
    );
    if (storedIntent) {
      const normalizedIntent = normalizeCreateIntent(storedIntent);
      createIntentRef.current = normalizedIntent;
      setCreateIntent(normalizedIntent);
      window.sessionStorage.removeItem("vitaespark-create-intent");
    }
  }, []);

  useEffect(() => {
    if (draftRestoredRef.current) return;
    draftRestoredRef.current = true;

    try {
      const existing = parseStoredCreateDraft(window.sessionStorage.getItem(CREATE_DRAFT_KEY));
      if (explicitTemplate && existing && !entryChoice) {
        setEntryDraft(existing);
        suspendAutosaveRef.current = true;
        return;
      }
      if (explicitTemplate && entryChoice === "restart") {
        // Never discard the identity protecting an issued or ambiguous checkout.
        if (existing?.pendingCvId || existing?.purchaseKey) return;
        window.sessionStorage.removeItem(CREATE_DRAFT_KEY);
        if (existing?.guestPhotoKey) void removeGuestPhoto(existing.guestPhotoKey);
        suspendAutosaveRef.current = false;
      }
      const rawSkillsTransfer = window.sessionStorage.getItem(
        SKILLS_TOOL_TRANSFER_KEY,
      );
      const skillsTransfer = explicitTemplate && entryChoice === "continue" ? null : parseSkillsToolTransfer(rawSkillsTransfer);
      if (rawSkillsTransfer) {
        window.sessionStorage.removeItem(SKILLS_TOOL_TRANSFER_KEY);
      }

      const rawDraft = window.sessionStorage.getItem(CREATE_DRAFT_KEY);
      if (!rawDraft) {
        if (skillsTransfer) {
          const restoredData = mergeSkillsToolTransfer(
            createEmptyDraft(),
            skillsTransfer,
          );
          draftDataRef.current = restoredData;
          const suggested = getRecommendedTemplateForRole(restoredData.puesto);
          setRecommendedTemplate(suggested);
          selectedTemplateRef.current = explicitTemplate ?? suggested;
          setSelectedTemplate(selectedTemplateRef.current);
          createIntentRef.current = "skills";
          setCreateIntent("skills");
          generatedCvRef.current = null;
          setCvData(null);
          suspendAutosaveRef.current = false;
          writeStoredDraft(null, "form");
          toast.success(initialLanguage === "en"
            ? "Your role and skills are ready to review."
            : "Cargamos tu puesto y habilidades. Podés revisarlos en el formulario.");
          return;
        }

        if (initialRole) {
          draftDataRef.current = {
            ...createEmptyDraft(),
            puesto: initialRole,
          };
          const roleIntent = createIntentRef.current === "general" ? "job-specific" : createIntentRef.current;
          createIntentRef.current = roleIntent;
          setCreateIntent(roleIntent);
          writeStoredDraft(null, "form");
        }

        if (initialResumeAction === "checkout") {
          toast.error(
            initialLanguage === "en"
              ? "We could not recover that preview. Your saved details are still available if you return to the form."
              : "No pudimos recuperar ese preview. Volvé al formulario para generar el CV nuevamente.",
          );
        }
        return;
      }

      const storedDraft = parseStoredCreateDraft(rawDraft);
      if (!storedDraft) {
        window.sessionStorage.removeItem(CREATE_DRAFT_KEY);
        return;
      }

      const normalizedStoredData = normalizeDraft(storedDraft.data);
      const restoredData = skillsTransfer
        ? mergeSkillsToolTransfer(normalizedStoredData, skillsTransfer)
        : normalizedStoredData;
      if (!hasDraftContent(restoredData) && !storedDraft.generatedCv && !storedDraft.pendingCvId && !storedDraft.purchaseKey && !explicitTemplate) {
        window.sessionStorage.removeItem(CREATE_DRAFT_KEY);
        return;
      }

      draftDataRef.current = restoredData;
      selectedTemplateRef.current = storedDraft.template;
      setSelectedTemplate(storedDraft.template);
      setRecommendedTemplate(getRecommendedTemplateForRole(restoredData.puesto));
      setDraftPhotoUrl(restoredData.foto_url ?? null);
      guestPhotoKeyRef.current = storedDraft.guestPhotoKey ?? null;
      setGuestPhotoKey(storedDraft.guestPhotoKey ?? null);
      setPhotoSyncState(
        runtimeUser && storedDraft.guestPhotoKey ? "uploading" : "idle",
      );
      const restoredIntent = skillsTransfer
        ? "skills"
        : normalizeCreateIntent(storedDraft.intent);
      createIntentRef.current = restoredIntent;
      setCreateIntent(restoredIntent);

      if (skillsTransfer) {
        generatedCvRef.current = null;
        setCvData(null);
        setResumeAction(null);
        activeTabRef.current = "form";
        setActiveTab("form");
        suspendAutosaveRef.current = false;
        writeStoredDraft(null, "form");
        toast.success(
          "Sumamos las nuevas habilidades sin borrar los datos que ya tenías.",
        );
        return;
      }

      pendingCvIdRef.current = storedDraft.pendingCvId ?? null;
      // Resuming an ungenerated model must not mark it as a protected purchase.
      purchaseKeyRef.current = storedDraft.purchaseKey ??
        (storedDraft.generatedCv || storedDraft.pendingCvId ? crypto.randomUUID() : null);
      if (!storedDraft.purchaseKey && purchaseKeyRef.current) {
        window.sessionStorage.setItem(CREATE_DRAFT_KEY, JSON.stringify({ ...storedDraft, purchaseKey: purchaseKeyRef.current }));
      }
      setPendingCvId(storedDraft.pendingCvId ?? null);
      const pendingAction = explicitTemplate ? null : storedDraft.action ?? initialResumeAction;
      if (storedDraft.generatedCv) {
        generatedCvRef.current = storedDraft.generatedCv;
        setCvData(storedDraft.generatedCv);
        activeTabRef.current = "preview";
        setActiveTab("preview");
        suspendAutosaveRef.current = true;

        if (isPermanentUser && pendingAction === "checkout") {
          recordAnalyticsEvent({
            event_name: "auth_completed",
            language: initialLanguage,
            template: storedDraft.template,
            ...getLandingAttribution(),
          });
          handleResumeActionConsumed();
          toast.success(
            initialLanguage === "en"
              ? "Your resume is back. You can complete the payment now."
              : "Recuperamos tu CV. Ya podés completar el pago.",
          );
        } else if (!pendingAction) {
          toast.info(
            initialLanguage === "en"
              ? "We restored your generated resume."
              : "Recuperamos el CV generado en esta pestaña.",
          );
        }

        return;
      }

      generatedCvRef.current = null;
      setCvData(null);
      activeTabRef.current = "form";
      setActiveTab("form");
      suspendAutosaveRef.current = false;

      if (storedDraft.generatedCvInvalid || pendingAction === "checkout") {
        handleResumeActionConsumed();
        writeStoredDraft(null, "form");
        toast.error(
          initialLanguage === "en"
            ? "The preview could not be recovered, but your original details are still here."
            : "No pudimos recuperar el preview, pero conservamos tus datos originales.",
        );
        return;
      }

      if (isPermanentUser && pendingAction) {
        setResumeAction(pendingAction);
        recordAnalyticsEvent({
          event_name: "auth_completed",
          language: initialLanguage,
          template: storedDraft.template,
          ...getLandingAttribution(),
        });
        if (pendingAction === "photo") {
          toast.success(
            initialLanguage === "en"
              ? "Session ready. You can upload the photo now."
              : "Sesión lista. Ya podés subir la foto.",
          );
        }
      } else if (!pendingAction) {
        toast.info(
          initialLanguage === "en"
            ? "We restored your saved progress."
            : "Recuperamos el avance guardado en esta pestaña.",
        );
      }
    } catch {
      if (!explicitTemplate) window.sessionStorage.removeItem(CREATE_DRAFT_KEY);
    } finally {
      setDraftReady(true);
    }
  }, [
    explicitTemplate,
    entryChoice,
    handleResumeActionConsumed,
    initialLanguage,
    initialRole,
    initialResumeAction,
    isPermanentUser,
    runtimeUser,
    writeStoredDraft,
  ]);

  const syncGuestPhotoForUser = useCallback(
    async (userId: string) => {
      const key = guestPhotoKeyRef.current;
      if (!key) return generatedCvRef.current;

      const blob = await getGuestPhoto(key);
      if (guestPhotoKeyRef.current !== key) return generatedCvRef.current;

      if (!blob) {
        handleContinueWithoutGuestPhoto();
        toast.error(
          initialLanguage === "en"
            ? "The temporary photo expired. Your resume details are still saved."
            : "La foto temporal venció, pero conservamos todos los datos del CV.",
        );
        return generatedCvRef.current;
      }

      let objectUrl = guestPhotoObjectUrlRef.current;
      if (!objectUrl) {
        objectUrl = URL.createObjectURL(blob);
        guestPhotoObjectUrlRef.current = objectUrl;
      }

      setPhotoSyncState("uploading");
      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();
      const extension = guestPhotoExtension(blob);
      const filePath =
        `fotos/user-${userId}/` +
        `${Date.now()}-${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from("fotos-perfil")
        .upload(filePath, blob, {
          contentType: blob.type,
          upsert: false,
        });

      if (uploadError) throw uploadError;
      if (guestPhotoKeyRef.current !== key) return generatedCvRef.current;

      const { data: publicPhoto } = supabase.storage
        .from("fotos-perfil")
        .getPublicUrl(filePath);
      const publicUrl = publicPhoto.publicUrl;

      setDraftPhotoUrl(publicUrl);
      draftDataRef.current = {
        ...draftDataRef.current,
        foto_url: publicUrl,
      };

      if (generatedCvRef.current) {
        generatedCvRef.current = {
          ...generatedCvRef.current,
          foto_url: publicUrl,
        };
        setCvData(generatedCvRef.current);
      }

      guestPhotoKeyRef.current = null;
      guestPhotoObjectUrlRef.current = null;
      setGuestPhotoKey(null);
      setPhotoSyncState("idle");
      await removeGuestPhoto(key);
      URL.revokeObjectURL(objectUrl);
      writeStoredDraft(null, activeTabRef.current);
      return generatedCvRef.current;
    },
    [handleContinueWithoutGuestPhoto, initialLanguage, writeStoredDraft],
  );

  const handlePrepareGuestCheckout = useCallback(
    async (contactEmail: string) => {
      if (!guestCheckoutEnabled) {
        throw new Error("El pago como invitado no está disponible.");
      }

      const email = normalizeCheckoutEmail(contactEmail);
      window.sessionStorage.setItem(GUEST_CHECKOUT_EMAIL_KEY, email);

      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();
      const { data: sessionData } = await supabase.auth.getSession();
      let user = sessionData.session?.user ?? null;

      if (!user) {
        const { data, error } = await supabase.auth.signInAnonymously({
          options: { data: { checkout_email: email } },
        });
        if (error || !data.user) {
          throw new Error(
            initialLanguage === "en"
              ? "We could not prepare the secure checkout. Please try again."
              : "No pudimos preparar el pago seguro. Intentá nuevamente.",
          );
        }
        user = data.user;
      }

      const checkoutUser: CheckoutUser = {
        id: user.id,
        email: user.email ?? null,
        isAnonymous: user.is_anonymous === true,
      };
      setRuntimeUser(checkoutUser);

      if (guestPhotoKeyRef.current) {
        const syncPromise = syncGuestPhotoForUser(user.id);
        const guardPromise = syncPromise
          .then(() => undefined)
          .finally(() => {
            guestPhotoHydrationRef.current = null;
          });
        guestPhotoHydrationRef.current = guardPromise;
        await syncPromise;
        await guardPromise;
      }

      const generatedCv = generatedCvRef.current;
      if (!generatedCv) {
        throw new Error(
          initialLanguage === "en"
            ? "The generated resume could not be recovered."
            : "No pudimos recuperar el CV generado.",
        );
      }

      writeStoredDraft(null, "preview");
      return generatedCv;
    },
    [
      guestCheckoutEnabled,
      initialLanguage,
      syncGuestPhotoForUser,
      writeStoredDraft,
    ],
  );

  useEffect(() => {
    if (!draftReady || !guestPhotoKey || guestPhotoHydrationRef.current) {
      return;
    }

    const hydratePhoto = async () => {
      if (runtimeUser) {
        return syncGuestPhotoForUser(runtimeUser.id);
      }

      if (guestPhotoObjectUrlRef.current) return generatedCvRef.current;
      const blob = await getGuestPhoto(guestPhotoKey);
      if (guestPhotoKeyRef.current !== guestPhotoKey) {
        return generatedCvRef.current;
      }

      if (!blob) {
        handleContinueWithoutGuestPhoto();
        return generatedCvRef.current;
      }

      const objectUrl = URL.createObjectURL(blob);
      guestPhotoObjectUrlRef.current = objectUrl;
      setDraftPhotoUrl(objectUrl);
      draftDataRef.current = {
        ...draftDataRef.current,
        foto_url: objectUrl,
      };
      if (generatedCvRef.current) {
        generatedCvRef.current = {
          ...generatedCvRef.current,
          foto_url: objectUrl,
        };
        setCvData(generatedCvRef.current);
      }
      setPhotoSyncState("idle");
      return generatedCvRef.current;
    };

    const hydration = hydratePhoto()
      .catch((photoError) => {
        console.error("No se pudo sincronizar la foto temporal", photoError);
        setPhotoSyncState("error");
        toast.error(
          initialLanguage === "en"
            ? "We could not save the photo yet. You can retry without losing your resume."
            : "Todavía no pudimos guardar la foto. Podés reintentar sin perder el CV.",
        );
      })
      .then(() => undefined)
      .finally(() => {
        guestPhotoHydrationRef.current = null;
      });

    guestPhotoHydrationRef.current = hydration;
  }, [
    draftReady,
    guestPhotoKey,
    handleContinueWithoutGuestPhoto,
    initialLanguage,
    photoSyncRetry,
    runtimeUser,
    syncGuestPhotoForUser,
  ]);

  useEffect(() => {
    return () => {
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current);
      }
      persistCurrentDraft();
      if (guestPhotoObjectUrlRef.current) {
        URL.revokeObjectURL(guestPhotoObjectUrlRef.current);
      }
    };
  }, [persistCurrentDraft]);

  if (!draftReady) {
    return <FlowStepSkeleton label="Preparando tu espacio de trabajo..." />;
  }

  if (entryDraft && !entryChoice) {
    const blocked = Boolean(entryDraft.pendingCvId || entryDraft.purchaseKey);
    const choose = (choice: "continue" | "restart") => {
      if (choice === "restart" && blocked) return;
      draftRestoredRef.current = false;
      setDraftReady(false);
      setEntryChoice(choice);
    };
    return <section className="mx-auto max-w-xl space-y-5 py-8 text-white" aria-labelledby="draft-choice-title">
      <h1 id="draft-choice-title" className="text-2xl font-semibold">{initialLanguage === "en" ? "You have a saved draft" : "Tenés un borrador guardado"}</h1>
      <p>{initialLanguage === "en" ? `Continue your draft with ${getCvTemplate(entryDraft.template).name}, or start over with ${getCvTemplate(explicitTemplate).name}.` : `Continuá tu borrador con ${getCvTemplate(entryDraft.template).name}, o empezá de nuevo con ${getCvTemplate(explicitTemplate).name}.`}</p>
      <CommercialOffer language={initialLanguage} initialCountryCode={initialCountryCode} />
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => choose("continue")}>{initialLanguage === "en" ? "Continue draft" : "Continuar borrador"}</Button>
        <Button variant="outline" disabled={blocked} onClick={() => choose("restart")}>{initialLanguage === "en" ? "Start over" : "Empezar de nuevo"}</Button>
      </div>
      {blocked ? <p role="status" className="text-sm leading-6 text-white/70">{initialLanguage === "en" ? "This draft has a purchase reference. Continue it to review or recover that purchase before starting over." : "Este borrador tiene una referencia de compra. Continuá para revisar o recuperar esa compra antes de empezar de nuevo."}</p> : <p className="text-sm text-white/70">{initialLanguage === "en" ? "Starting over replaces this draft." : "Empezar de nuevo reemplaza este borrador."}</p>}
    </section>;
  }

  return (
    <div className="mx-auto w-full overflow-x-hidden py-1 sm:py-2">
      <div className="mx-auto w-full max-w-6xl min-w-0">
        <Tabs
          value={activeTab}
          onValueChange={(step) => navigateToStep(step as FlowStep)}
          className="min-w-0 space-y-4"
        >
          <TabsContent value="template" className="space-y-6">
            <TemplateSelector
              language={initialLanguage}
              guestCheckoutEnabled={guestCheckoutEnabled}
              initialCountryCode={initialCountryCode}
              selectedTemplate={selectedTemplate}
              recommendedTemplate={recommendedTemplate}
              onSelectTemplate={handleTemplateChoice}
              onContinue={handleTemplateContinue}
            />
          </TabsContent>

          <TabsContent value="form" className="space-y-3" onInputCapture={handleFormStart} onSubmitCapture={handleFormStart}>
            <CommercialOffer
              language={initialLanguage}
              initialCountryCode={initialCountryCode}
              className="mx-auto max-w-5xl px-1 text-xs leading-5 text-white/65 sm:px-0 sm:text-sm"
            />
            {selectedTemplate ? (
              <CVFormStep
                template={selectedTemplate}
                currentUserId={runtimeUser?.id}
                language={initialLanguage}
                draftData={draftDataRef.current}
                startHint={initialLanguage === "es" ? intentMessage?.title : undefined}
                onGenerated={handleFormCompleted}
                onDraftChange={handleDraftChange}
                fotoUrl={draftPhotoUrl}
                onFotoUrlChange={handlePhotoUrlChange}
                onGuestPhotoPrepared={handleGuestPhotoPrepared}
                onGuestPhotoDiscarded={handleGuestPhotoDiscarded}
                onChangeTemplate={() => navigateToStep("template")}
                autoGenerate={Boolean(
                  isPermanentUser && resumeAction === "generate",
                )}
                onResumeActionConsumed={handleResumeActionConsumed}
              />
            ) : null}
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            {cvData && (
              <p className="text-center text-xs font-medium text-[#C4B5FD]">
                {initialLanguage === "en" ? "Step 3/3 · Your resume" : "Paso 3/3 · Tu CV"}
              </p>
            )}
            {cvData && !editingPreview && draftDataRef.current.vacancy?.trim() && (
              <VacancyReview cv={cvData} vacancy={draftDataRef.current.vacancy} en={initialLanguage === "en"} />
            )}
            {cvData && editingPreview ? (
              <CVPreviewEditor
                value={cvData}
                language={cvData.language ?? initialLanguage}
                onSave={handlePreviewSave}
                onCancel={() => setEditingPreview(false)}
              />
            ) : cvData ? (
              <CVPreviewStep
                cvData={cvData}
                onCompleteDetails={handlePreviewSave}
                template={selectedTemplate}
                onBack={() => setEditingPreview(true)}
                pendingCvId={pendingCvId}
                purchaseKey={purchaseKeyRef.current ?? undefined}
                onPendingCvId={handlePendingCvId}
                onChangeTemplate={() => {
                  setTemplateFlowTarget("preview");
                  navigateToStep("template");
                }}
                currentUser={runtimeUser}
                guestCheckoutEnabled={guestCheckoutEnabled}
                onPrepareGuestCheckout={handlePrepareGuestCheckout}
                onAuthRequired={handleCheckoutAuthRequired}
                photoSyncState={photoSyncState}
                onRetryPhotoSync={handleRetryGuestPhotoSync}
                onContinueWithoutPhoto={handleContinueWithoutGuestPhoto}
                language={cvData.language ?? initialLanguage}
                initialCountryCode={initialCountryCode}
              />
            ) : null}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function FlowStepSkeleton({ label }: { label: string }) {
  return (
    <div className="min-h-[320px] border-y border-white/8 text-white">
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="size-8 animate-pulse rounded-full border border-white/12 bg-white/[0.04]" />
        <p className="text-sm font-medium text-white/58">{label}</p>
      </div>
    </div>
  );
}
