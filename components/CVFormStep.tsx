"use client";

import type { ChangeEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, FileText, Loader2, ShieldCheck } from "lucide-react";
import { type FieldErrors, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { track } from "@vercel/analytics";
import { toast } from "sonner";
import type { DatosCVFormulario, RespuestaCV } from "@/lib/types/cv";
import { createClient } from "@/utils/supabase/client";
import { getLandingAttribution } from "@/lib/analytics-attribution";
import { recordAnalyticsEvent } from "@/lib/analytics-events";
import type { AppLanguage } from "@/lib/i18n";
import {
  ALLOWED_GUEST_PHOTO_TYPES,
  guestPhotoExtension,
  MAX_GUEST_PHOTO_INPUT_BYTES,
  prepareGuestPhoto,
  preparePhotoBlob,
} from "@/lib/guest-photo";
import { compareDraft, MAX_VACANCY_LENGTH } from "@/lib/cv-analysis";
import { contactLines, CVPreviewSchema } from "@/lib/schemas/cv";
import CVFormWizard from "./CVFormWizard";

const createSchema = (language: AppLanguage) =>
  z.object({
    foto_url: z.string().url().optional(),
    nombre: z.string().trim().max(120),
    puesto: z
      .string().trim().max(140)
      .min(1, language === "en" ? "Target role is required" : "El puesto es obligatorio"),
    contacto: z
      .string().trim().max(1200)
      .refine(value => CVPreviewSchema.shape.contacto.safeParse(contactLines(value)).success,
        language === "en" ? "Use up to 8 lines of 240 characters each." : "Usá hasta 8 líneas de 240 caracteres cada una."),
    vacancy: z.string().max(MAX_VACANCY_LENGTH).optional(),
    sobreMi: z.string().trim().max(1600),
    experienceMode: z.enum(["with-experience", "no-experience"]).optional(),
    experiencia: z.string().max(5000),
    formacion: z.string().max(2400),
    habilidades: z
      .string().trim().max(1800)
      .min(
        1,
        language === "en" ? "Add at least one skill" : "Incluye al menos una habilidad",
      ),
    idiomas: z.string().max(600),
    informacionAdicional: z.string().max(1600).optional(),
  }).superRefine((data, context) => {
    if (data.experienceMode !== "no-experience" && data.experiencia.trim().length < 20) {
      context.addIssue({ code: z.ZodIssueCode.custom, path: ["experiencia"], message: language === "en" ? "Describe a real job or project (at least 20 characters)" : "Contá un trabajo o proyecto real (al menos 20 caracteres)" });
    }
  });

const formCopy = {
  es: {
    changeTemplate: "Cambiar plantilla",
    clear: "Limpiar",
    basicDescription: "Elegí un puesto o escribí el tuyo. Te vamos a sugerir tareas y habilidades para tu CV.",
    fullName: "Nombre completo",
    fullNamePlaceholder: "Ej: Sebastián López",
    role: "¿Qué puesto buscás?",
    contact: "Contacto",
    contactPlaceholder: "Correo o teléfono\nCiudad (opcional)",
    photo: "Foto opcional",
    uploadImage: "Subir imagen",
    experienceTitle: "Experiencia o proyectos",
    educationTitle: "Estudios",
    skills: "Habilidades",
    languages: "Idiomas",
    languagesPlaceholder: "Español nativo\nInglés B2",
    additional: "Información adicional",
    additionalPlaceholder:
      "Ej: portfolio, certificaciones, disponibilidad, licencia de conducir o enlaces importantes.",
    generate: "Generar CV",
    generating: "Generando CV...",
    imageSuccess: "Foto cargada correctamente.",
    imageTypeError: "Subi una foto JPG, PNG o WebP.",
    imageSizeError: "La foto debe pesar menos de 3 MB.",
    imageError: "No se pudo subir la foto. Intenta con otra imagen.",
    photoLocalSuccess:
      "Foto lista. Queda guardada temporalmente en este navegador.",
    photoLocalError:
      "No pudimos preparar la foto. Probá con otra imagen.",
    timeout: "La generación está tardando demasiado. Intentá de nuevo.",
    generationError: "Error al generar el CV. Intenta nuevamente.",
    guestGenerationLimit:
      "Ya generaste un CV gratis en este navegador. Podés volver a intentarlo en 24 horas.",
    guestIpGenerationLimit:
      "Esta red alcanzó el límite diario de CVs gratuitos. Probá nuevamente mañana.",
    authenticatedGenerationLimit:
      "Alcanzaste el límite diario de generaciones. Tu CV guardado sigue disponible.",
    restoreValidationError:
      "Revisá los campos marcados antes de generar el CV.",
    unknownError: "Error desconocido",
  },
  en: {
    changeTemplate: "Change template",
    clear: "Clear",
    basicDescription: "Pick a role or type your own. We'll suggest tasks and skills for your resume.",
    fullName: "Full name",
    fullNamePlaceholder: "Example: Sebastian Lopez",
    role: "Target role",
    contact: "Contact",
    contactPlaceholder: "Email or phone\nCity (optional)",
    photo: "Optional photo",
    uploadImage: "Upload image",
    experienceTitle: "Work experience",
    educationTitle: "Education",
    skills: "Skills",
    languages: "Languages",
    languagesPlaceholder: "English native\nSpanish B2",
    additional: "Additional information",
    additionalPlaceholder:
      "Example: portfolio, certifications, availability, driver's license or important links.",
    generate: "Generate resume",
    generating: "Generating resume...",
    imageSuccess: "Photo uploaded successfully.",
    imageTypeError: "Upload a JPG, PNG or WebP photo.",
    imageSizeError: "The photo must be smaller than 3 MB.",
    imageError: "Could not upload the photo. Try another image.",
    photoLocalSuccess:
      "Photo ready. It is temporarily stored only in this browser.",
    photoLocalError:
      "We could not prepare the photo. Try another image.",
    timeout: "Generation is taking too long. Try again.",
    generationError: "Error generating the resume. Try again.",
    guestGenerationLimit:
      "You already generated a free resume in this browser. Try again in 24 hours.",
    guestIpGenerationLimit:
      "This network reached its daily free resume limit. Try again tomorrow.",
    authenticatedGenerationLimit:
      "You reached the daily generation limit. Your saved resume remains available.",
    restoreValidationError:
      "Review the highlighted fields before generating your resume.",
    unknownError: "Unknown error",
  },
} as const;

type Props = {
  template: string;
  currentUserId?: string;
  language: AppLanguage;
  draftData: DatosCVFormulario;
  startHint?: string;
  onGenerated: (data: RespuestaCV["cv"]) => void;
  onDraftChange: (data: DatosCVFormulario) => void;
  fotoUrl: string | null;
  onFotoUrlChange: (url: string | null) => void;
  onGuestPhotoPrepared: (key: string, objectUrl: string) => void;
  onGuestPhotoDiscarded: () => void;
  onChangeTemplate: () => void;
  autoGenerate?: boolean;
  onResumeActionConsumed: () => void;
};

export default function CVFormStep({
  template,
  currentUserId,
  language,
  draftData,
  startHint,
  onGenerated,
  onDraftChange,
  fotoUrl,
  onFotoUrlChange,
  onGuestPhotoPrepared,
  onGuestPhotoDiscarded,
  onChangeTemplate,
  autoGenerate = false,
  onResumeActionConsumed,
}: Props) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autoGenerationState, setAutoGenerationState] = useState<
    "preparing" | "generating" | null
  >(() => (autoGenerate ? "preparing" : null));
  const [initialStepIndex, setInitialStepIndex] = useState(0);
  const copy = formCopy[language];
  const formSchema = useMemo(() => createSchema(language), [language]);
  const autoGenerationStarted = useRef(false);

  const form = useForm<DatosCVFormulario>({
    resolver: zodResolver(formSchema),
    defaultValues: draftData,
  });

  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    const subscription = form.watch((value) => {
      onDraftChange({
        nombre: value.nombre ?? "",
        puesto: value.puesto ?? "",
        contacto: value.contacto ?? "",
        vacancy: value.vacancy ?? "",
        sobreMi: value.sobreMi ?? "",
        experiencia: value.experiencia ?? "",
        experienceMode: value.experienceMode ?? "with-experience",
        formacion: value.formacion ?? "",
        habilidades: value.habilidades ?? "",
        idiomas: value.idiomas ?? "",
        informacionAdicional: value.informacionAdicional ?? "",
        foto_url: value.foto_url,
        template: value.template,
        language: value.language,
      });
    });

    return () => subscription.unsubscribe();
  }, [form, onDraftChange]);

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_GUEST_PHOTO_TYPES.has(file.type)) {
      toast.error(copy.imageTypeError);
      event.target.value = "";
      return;
    }

    if (file.size > MAX_GUEST_PHOTO_INPUT_BYTES) {
      toast.error(copy.imageSizeError);
      event.target.value = "";
      return;
    }

    if (!currentUserId) {
      try {
        const { key, blob } = await prepareGuestPhoto(file);
        const objectUrl = URL.createObjectURL(blob);
        form.setValue("foto_url", objectUrl, { shouldDirty: true });
        onGuestPhotoPrepared(key, objectUrl);
        toast.success(copy.photoLocalSuccess);
      } catch (photoError) {
        console.error("No se pudo preparar la foto local", photoError);
        toast.error(copy.photoLocalError);
      } finally {
        event.target.value = "";
      }
      return;
    }

    let uploadBlob: Blob;
    try {
      uploadBlob = await preparePhotoBlob(file);
    } catch (photoError) {
      console.error("No se pudo comprimir la foto", photoError);
      toast.error(copy.photoLocalError);
      event.target.value = "";
      return;
    }

    const fileExt = guestPhotoExtension(uploadBlob);
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `fotos/user-${currentUserId}/${fileName}`;
    const previousPhotoUrl = form.getValues("foto_url");

    const { error: uploadError } = await supabase.storage
      .from("fotos-perfil")
      .upload(filePath, uploadBlob, {
        contentType: uploadBlob.type,
      });

    if (uploadError) {
      console.error("Error al subir la imagen", uploadError);
      toast.error(copy.imageError);
      return;
    }

    const { data: publicUrl } = supabase.storage
      .from("fotos-perfil")
      .getPublicUrl(filePath);

    onFotoUrlChange(publicUrl.publicUrl);
    form.setValue("foto_url", publicUrl.publicUrl, { shouldDirty: true });
    onGuestPhotoDiscarded();

    if (previousPhotoUrl && previousPhotoUrl !== publicUrl.publicUrl) {
      const publicPathMarker =
        "/storage/v1/object/public/fotos-perfil/";
      const previousPath = previousPhotoUrl.split(publicPathMarker)[1];
      let decodedPreviousPath: string | null = null;

      if (previousPath) {
        try {
          decodedPreviousPath = decodeURIComponent(previousPath);
        } catch {
          decodedPreviousPath = null;
        }
      }

      if (
        decodedPreviousPath?.startsWith(`fotos/user-${currentUserId}/`)
      ) {
        const { error: removeError } = await supabase.storage
          .from("fotos-perfil")
          .remove([decodedPreviousPath]);

        if (removeError) {
          console.error("No se pudo eliminar la foto anterior", removeError);
        }
      }
    }

    toast.success(copy.imageSuccess);
  };

  const onSubmit = async (data: DatosCVFormulario) => {
    let failureTracked = false;

    try {
      setIsGenerating(true);
      setError(null);
      const attribution = getLandingAttribution();
      track("CV Generation Started", { template, language, ...attribution });

      const { vacancy, ...candidate } = data;
      const { matched } = compareDraft(candidate, vacancy);
      const response = await fetch("/api/generate-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...candidate,
          deferPersonalDetails: true,
          nombre: "",
          contacto: "",
          vacancyTerms: matched.length ? matched : undefined,
          experienceMode: data.experienceMode ?? "with-experience",
          experiencia: data.experienceMode === "no-experience" ? "" : data.experiencia,
          template,
          language,
          foto_url: currentUserId ? fotoUrl : undefined,
          attribution,
        }),
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as {
          error?: string;
          code?: string;
        } | null;
        const isTimeout = response.status === 504;
        recordAnalyticsEvent({
          event_name: "generation_failed", stage: "generation", template, language,
          error_code: response.status === 429 ? "generation_limit" : "generation_http_error",
        });
        track("CV Generation Failed", {
          status: response.status,
          template,
          language,
          ...attribution,
        });
        failureTracked = true;
        throw new Error(
          isTimeout
            ? copy.timeout
            : errorBody?.code === "guest_generation_limit"
              ? copy.guestGenerationLimit
              : errorBody?.code === "guest_ip_generation_limit"
                ? copy.guestIpGenerationLimit
                : errorBody?.code === "authenticated_generation_limit"
                  ? copy.authenticatedGenerationLimit
                : copy.generationError,
        );
      }

      const json = (await response.json()) as RespuestaCV;
      onGenerated({
        ...json.cv,
        nombre: data.nombre,
        contacto: contactLines(data.contacto),
        ...(fotoUrl && { foto_url: fotoUrl }),
      });
    } catch (submitError) {
      if (!failureTracked) {
        recordAnalyticsEvent({ event_name: "generation_failed", stage: "generation", template, language, error_code: "generation_network_error" });
        track("CV Generation Failed", {
          template,
          language,
          ...getLandingAttribution(),
        });
      }
      setError(
        submitError instanceof Error ? submitError.message : copy.unknownError,
      );
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (!autoGenerate || !currentUserId || autoGenerationStarted.current) return;

    autoGenerationStarted.current = true;
    setAutoGenerationState("preparing");

    void form.handleSubmit(
      async (data) => {
        onResumeActionConsumed();
        setAutoGenerationState("generating");
        await onSubmit(data);
        setAutoGenerationState(null);
      },
      (validationErrors) => {
        onResumeActionConsumed();
        setInitialStepIndex(getInvalidStepIndex(validationErrors));
        setAutoGenerationState(null);
        toast.error(copy.restoreValidationError);
      },
    )();
  }, [
    autoGenerate,
    copy.restoreValidationError,
    currentUserId,
    form,
    onResumeActionConsumed,
  ]);

  const limpiarCampos = () => {
    form.reset({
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
    onDraftChange(form.getValues());
    onFotoUrlChange(null);
    onGuestPhotoDiscarded();
    setError(null);
  };

  const templateName =
    (language === "en"
      ? {
          elegance: "Elegant",
          purple: "Purple",
          blue: "Blue",
          green: "Green",
          harvard: "Harvard",
          "modern-ats": "Modern ATS",
          "operative-ats": "Operational ATS",
        }
      : {
          elegance: "Elegante",
          purple: "Morado",
          blue: "Azul",
          green: "Verde",
          harvard: "Harvard",
          "modern-ats": "ATS Moderna",
          "operative-ats": "Operativa ATS",
        })[template] || template;

  if (autoGenerationState) {
    return (
      <ResumeGenerationScreen
        language={language}
        templateName={templateName}
        state={autoGenerationState}
      />
    );
  }

  return (
    <CVFormWizard
      copy={{
        ...copy,
        basicDescription: startHint ?? copy.basicDescription,
      }}
      language={language}
      template={template}
      templateName={templateName}
      form={form}
      fotoUrl={fotoUrl}
      isGenerating={isGenerating}
      isSubmitting={form.formState.isSubmitting}
      initialStepIndex={initialStepIndex}
      error={error}
      onSubmit={onSubmit}
      onImageUpload={handleImageUpload}
      onClear={limpiarCampos}
      onChangeTemplate={onChangeTemplate}
    />
  );
}

const invalidFieldsByStep: Array<Array<keyof DatosCVFormulario>> = [
  ["nombre", "puesto", "contacto"],
  ["sobreMi", "experienceMode", "experiencia", "formacion", "habilidades", "idiomas", "informacionAdicional"],
];

function getInvalidStepIndex(errors: FieldErrors<DatosCVFormulario>) {
  const invalidStep = invalidFieldsByStep.findIndex((fields) =>
    fields.some((field) => Boolean(errors[field])),
  );

  return invalidStep === -1 ? 0 : invalidStep;
}

function ResumeGenerationScreen({
  language,
  templateName,
  state,
}: {
  language: AppLanguage;
  templateName: string;
  state: "preparing" | "generating";
}) {
  const isGenerating = state === "generating";
  const content =
    language === "en"
      ? {
          eyebrow: "Progress restored",
          preparingTitle: "Checking your resume details",
          generatingTitle: "Creating your resume",
          preparingDescription:
            "Your information is safe. We are validating it before generation.",
          generatingDescription:
            "AI is organizing the content and preparing the preview and checkout.",
          restored: "Details restored",
          writing: "Writing and structure",
          checkout: "Preview and checkout",
          safe: "You do not need to complete the form again.",
        }
      : {
          eyebrow: "Avance recuperado",
          preparingTitle: "Estamos revisando tus datos",
          generatingTitle: "Estamos generando tu CV",
          preparingDescription:
            "Tu información está guardada. La validamos antes de comenzar.",
          generatingDescription:
            "La IA está ordenando el contenido y preparando la vista previa y el pago.",
          restored: "Datos recuperados",
          writing: "Redacción y estructura",
          checkout: "Vista previa y pago",
          safe: "No necesitás completar el formulario otra vez.",
        };

  return (
    <section
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[calc(100dvh-8rem)] w-full max-w-3xl items-center justify-center px-2 py-10 text-[#F6F2EA]"
    >
      <div className="w-full border-y border-white/10 py-10 text-center sm:py-14">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 text-[#D8CBF7]">
          {isGenerating ? (
            <Loader2 className="size-6 animate-spin" />
          ) : (
            <FileText className="size-6" />
          )}
        </div>
        <p className="mt-5 text-xs font-medium text-[#C4B5FD]">
          {content.eyebrow} · {templateName}
        </p>
        <h1 className="mx-auto mt-2 max-w-xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          {isGenerating ? content.generatingTitle : content.preparingTitle}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/68 sm:text-base">
          {isGenerating
            ? content.generatingDescription
            : content.preparingDescription}
        </p>

        <div className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-3">
          <GenerationStep label={content.restored} complete />
          <GenerationStep label={content.writing} active={isGenerating} />
          <GenerationStep label={content.checkout} />
        </div>

        <p className="mt-7 inline-flex items-center gap-2 text-xs text-white/58">
          <ShieldCheck className="size-4 text-[#A78BFA]" />
          {content.safe}
        </p>
      </div>
    </section>
  );
}

function GenerationStep({
  label,
  active = false,
  complete = false,
}: {
  label: string;
  active?: boolean;
  complete?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-white/8 py-3 sm:border-b-0 sm:border-l sm:py-1 sm:pl-4">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/46">
        {complete ? (
          <Check className="size-3.5 text-[#C4B5FD]" />
        ) : active ? (
          <Loader2 className="size-3.5 animate-spin text-[#C4B5FD]" />
        ) : (
          <span className="size-1.5 rounded-full bg-white/24" />
        )}
      </span>
      <span
        className={
          active || complete ? "text-sm text-white/82" : "text-sm text-white/44"
        }
      >
        {label}
      </span>
    </div>
  );
}
