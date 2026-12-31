"use client";

import type { ChangeEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import type { LucideIcon } from "lucide-react";
import {
  AlertCircle, ArrowLeft, Check, ChevronRight, FileText, Loader2,
  MoreHorizontal, Palette, Plus, Sparkles, Trash2, Upload,
} from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { getLandingAttribution } from "@/lib/analytics-attribution";
import { recordAnalyticsEvent } from "@/lib/analytics-events";
import type { AppLanguage } from "@/lib/i18n";
import type { DatosCVFormulario } from "@/lib/types/cv";
import { cn } from "@/lib/utils";
import { getCvFormContext } from "@/lib/cv-form-context";
import { compareDraft, MAX_VACANCY_LENGTH } from "@/lib/cv-analysis";
import { generationLabels } from "@/lib/vacancy-conversions";
import { templateAllowsPhoto } from "@/lib/cv-templates";

type FormCopy = {
  basicDescription: string;
  fullName: string;
  fullNamePlaceholder: string;
  role: string;
  contact: string;
  contactPlaceholder: string;
  photo: string;
  uploadImage: string;
  experienceTitle: string;
  educationTitle: string;
  skills: string;
  languages: string;
  languagesPlaceholder: string;
  additional: string;
  additionalPlaceholder: string;
  generate: string;
  generating: string;
  changeTemplate: string;
  clear: string;
};

type Props = {
  copy: FormCopy;
  language: AppLanguage;
  template: string;
  templateName: string;
  form: UseFormReturn<DatosCVFormulario>;
  fotoUrl: string | null;
  isGenerating: boolean;
  isSubmitting: boolean;
  initialStepIndex?: number;
  error: string | null;
  onSubmit: (data: DatosCVFormulario) => Promise<void>;
  onImageUpload: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
  onClear: () => void;
  onChangeTemplate: () => void;
};

const basicFields = ["puesto", "nombre", "contacto"] as const;

export default function CVFormWizard({
  copy, language, template, templateName, form, fotoUrl, isGenerating, isSubmitting,
  initialStepIndex = 0, error, onSubmit, onImageUpload, onClear, onChangeTemplate,
}: Props) {
  const [step, setStep] = useState(initialStepIndex === 0 ? 0 : 1);
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(step);
  const en = language === "en";
  const titles = en ? ["Role", "Background", "Your resume"] : ["Puesto", "Trayectoria", "Tu CV"];
  const roles = en
    ? ["Customer service", "Cashier", "Administrative assistant", "Sales", "Cleaning", "Receptionist"]
    : ["Atención al cliente", "Cajero/a", "Administrativo/a", "Ventas", "Limpieza", "Repositor/a"];
  const title = titles[step];
  const stepId = step === 0 ? "basic" : "experience";
  const busy = isGenerating || isSubmitting;
  const { register, handleSubmit, formState: { errors } } = form;
  const values = form.watch();
  const hasVacancy = Boolean(values.vacancy?.trim());
  const { matched, missing } = compareDraft(values);
  const mode = !hasVacancy ? "general" : matched.length ? "tailored" : "unmatched";
  const [showVacancy, setShowVacancy] = useState(hasVacancy);
  const noExperience = values.experienceMode === "no-experience";
  const [showPersonal, setShowPersonal] = useState(Boolean(values.nombre || values.contacto));
  const needsTask = !noExperience && values.experiencia.trim().length < 20;
  const needsSkill = !values.habilidades.trim();
  const { suggestions, taskOptions, rolePlaceholder, experiencePlaceholder, educationPlaceholder } =
    getCvFormContext(values.puesto, language, noExperience);
  const optional = en ? "Optional" : "Opcional";
  const temporaryPhotoLabel = en ? "Saved when you sign in" : "Se guarda al iniciar sesión";
  const photoFormats = "JPG, PNG o WebP";
  const [showExtras, setShowExtras] = useState(() =>
    Boolean(values.sobreMi || values.idiomas || values.informacionAdicional),
  );

  useEffect(() => {
    track("CV Wizard Opened", { template, language, ...getLandingAttribution() });
  }, [template, language]);

  useEffect(() => {
    if (previous.current !== step) {
      previous.current = step;
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    track("CV Wizard Step Viewed", {
      template, language, step_id: stepId, step_title: title,
      step_index: step + 1, total_steps: 3, ...getLandingAttribution(),
    });
  }, [step, stepId, title, template, language]);

  function completeStep() {
    recordAnalyticsEvent({
      event_name: "form_step_completed", step_id: stepId, stage: "form", template, language,
      cta_label: stepId === "experience" ? generationLabels[mode]
        : values.nombre.trim() && values.contacto.trim() ? "role_with_details" : "role_deferred_details",
    });
    track("CV Wizard Step Completed", {
      template, language, step_id: stepId, step_title: title,
      step_index: step + 1, total_steps: 3, ...getLandingAttribution(),
    });
  }

  async function continueToBackground() {
    if (!await form.trigger([...basicFields], { shouldFocus: true })) {
      if (form.getFieldState("nombre").invalid || form.getFieldState("contacto").invalid) setShowPersonal(true);
      return;
    }
    completeStep();
    setStep(1);
  }

  const generate = handleSubmit(async data => {
    completeStep();
    await onSubmit(data);
  }, invalid => {
    if (basicFields.some(field => invalid[field])) setStep(0);
    if (invalid.nombre || invalid.contacto) setShowPersonal(true);
    track("CV Wizard Validation", {
      step_id: stepId, language, task: Boolean(invalid.experiencia), skills: Boolean(invalid.habilidades),
      education: Boolean(invalid.formacion), other: Boolean(invalid.sobreMi || invalid.idiomas || invalid.informacionAdicional),
    });
    if (invalid.sobreMi || invalid.idiomas || invalid.informacionAdicional) setShowExtras(true);
  });

  function textArea(
    name: "contacto" | "experiencia" | "formacion" | "habilidades" | "idiomas" | "informacionAdicional" | "sobreMi",
    label: string, placeholder: string, rows = 2, isOptional = false,
  ) {
    const issue = errors[name];
    return (
      <FieldError id={name + "-error"} message={issue?.message}>
        <FieldLabel htmlFor={name}>
          {label}
          {isOptional && <span className="font-normal text-white/55">({optional})</span>}
        </FieldLabel>
        <textarea id={name} {...register(name)} rows={rows} className={TEXTAREA_CLASS}
          placeholder={placeholder} aria-invalid={Boolean(issue)} aria-describedby={issue ? name + "-error" : undefined} />
      </FieldError>
    );
  }

  return (
    <form
      onSubmit={event => {
        if (busy || step === 0) {
          event.preventDefault();
          if (!busy) void continueToBackground();
        } else {
          void generate(event);
        }
      }}
      className="mx-auto w-full max-w-5xl pb-24 text-white sm:pb-6"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-[#C4B5FD]">{en ? "Step" : "Paso"} {step + 1}/3</p>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" disabled={busy} aria-label={en ? "Options" : "Opciones"}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-xs text-white/70 hover:bg-white/5">
              <Palette className="size-4" />{templateName}<MoreHorizontal className="size-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onChangeTemplate}><Palette />{copy.changeTemplate}</DropdownMenuItem>
            <DropdownMenuItem onClick={() => {
              if (!window.confirm(en ? "Clear all details in this draft?" : "¿Borrar todos los datos de este borrador?")) return;
              onClear();
              setShowPersonal(false);
              setShowVacancy(false);
              setShowExtras(false);
              setStep(0);
            }}><Trash2 />{copy.clear}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <ol className="grid grid-cols-3 gap-2">
        {titles.map((name, index) => (
          <li key={name} aria-current={step === index ? "step" : undefined}
            className={cn("border-t-[3px] pt-2 text-xs font-medium sm:text-sm",
              index <= step ? "border-[#A78BFA] text-[#DED1FF]" : "border-white/15 text-white/55")}>
            {index + 1}. {name}
          </li>
        ))}
      </ol>

      <div className="mt-6 grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
        <div className="min-w-0 space-y-5">
          <header>
            <h1 tabIndex={-1} ref={heading} className="text-2xl font-semibold tracking-tight outline-none">
              {step === 0 ? copy.role : (en ? "Your background" : "Tu trayectoria")}
            </h1>
            <p className="mt-1 text-sm leading-6 text-white/70">{step === 0 ? copy.basicDescription : en
              ? "AI will write your summary from these details. Review and edit it before paying."
              : "La IA va a redactar tu perfil con estos datos. Podés revisarlo y editarlo antes de pagar."}</p>
          </header>
          <fieldset disabled={busy} className="min-w-0 space-y-5">
            {step === 0 ? (
              <div key="basic" className="space-y-4">
                <FieldError id="puesto-error" message={errors.puesto?.message}>
                  <input id="puesto" {...register("puesto")} className={FIELD_CLASS} placeholder={rolePlaceholder}
                    aria-label={copy.role} maxLength={140} enterKeyHint="next"
                    aria-invalid={Boolean(errors.puesto)} aria-describedby={errors.puesto ? "puesto-error" : undefined} />
                </FieldError>
                <div className="flex flex-wrap gap-2">
                  {roles.map(role => (
                    <button type="button" key={role} aria-pressed={values.puesto === role}
                      className="min-h-11 rounded-full border border-white/15 px-3 text-sm text-white/85 hover:border-[#C4B5FD] aria-pressed:border-[#A78BFA] aria-pressed:bg-[#A78BFA]/15"
                      onClick={() => form.setValue("puesto", role, { shouldDirty: true, shouldValidate: true })}>
                      {role}
                    </button>
                  ))}
                </div>
                <details open={showPersonal} onToggle={event => setShowPersonal(event.currentTarget.open)} className="border-t border-white/10">
                  <summary className="cursor-pointer py-3 text-sm text-[#C4B5FD]">
                    {en ? "Name and contact details (optional now)" : "Nombre y contacto (opcional por ahora)"}
                  </summary>
                  <div className="space-y-3">
                    <FieldError id="nombre-error" message={errors.nombre?.message}>
                      <FieldLabel htmlFor="nombre">{copy.fullName}</FieldLabel>
                      <input id="nombre" autoComplete="name" {...register("nombre")} className={FIELD_CLASS}
                        placeholder={copy.fullNamePlaceholder} aria-invalid={Boolean(errors.nombre)}
                        aria-describedby={errors.nombre ? "nombre-error" : undefined} />
                    </FieldError>
                    {textArea("contacto", copy.contact, copy.contactPlaceholder, 2)}
                  </div>
                </details>
                {templateAllowsPhoto(template) && (
                  <details open={Boolean(fotoUrl)}>
                    <summary className="cursor-pointer py-2 text-sm text-[#C4B5FD]">{copy.photo}</summary>
                    <label className="group flex min-h-[150px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/12 bg-white/[0.025] px-4 py-4 text-center transition-all hover:border-[#8B5CF6]/24 hover:bg-white/[0.045]">
                      <input
                        id="foto-cv"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={onImageUpload}
                        className="sr-only"
                      />
                      {fotoUrl ? (
                        <>
                          <img
                            src={fotoUrl}
                            alt={copy.photo}
                            className="size-20 rounded-2xl border border-white/10 object-cover"
                          />
                          {fotoUrl.startsWith("blob:") ? (
                            <span className="mt-2 text-[11px] font-medium text-[#C4B5FD]">
                              {temporaryPhotoLabel}
                            </span>
                          ) : null}
                        </>
                      ) : (
                        <>
                          <div className="mb-2 flex size-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/62 transition-colors group-hover:text-white/86">
                            <Upload className="h-4 w-4" />
                          </div>
                          <span className="text-sm font-medium text-white/84">
                            {copy.uploadImage}
                          </span>
                          <span className="mt-1 text-xs text-white/46">{photoFormats}</span>
                        </>
                      )}
                    </label>
                  </details>
                )}
              </div>
            ) : (
              <div key="background" className="space-y-6">
                <details open={showVacancy} onToggle={event => setShowVacancy(event.currentTarget.open)}
                  className="rounded-2xl border border-violet-300/25 bg-violet-400/[0.06] px-4 text-sm">
                  <summary className="cursor-pointer py-4 font-medium text-[#D8CAFF]">
                    {hasVacancy
                      ? en ? "Review job posting" : "Revisar aviso de empleo"
                      : en ? "Tailor to a job posting (optional)" : "Adaptar a una vacante (opcional)"}
                  </summary>
                  <div className="space-y-3 pb-4 leading-5">
                    <label htmlFor="vacancy" className="block">{en ? "Job requirements" : "Requisitos del aviso"}</label>
                    <textarea id="vacancy" rows={3} {...register("vacancy")} maxLength={MAX_VACANCY_LENGTH}
                      className={TEXTAREA_CLASS} placeholder={en ? "Paste the job description" : "Pegá acá la descripción del puesto"} />
                    <p className="text-xs leading-5 text-white/65">{en
                      ? "The posting stays in this tab. AI gets your resume details and up to 10 matching terms."
                      : "El aviso queda en esta pestaña. La IA recibe los datos de tu CV y hasta 10 palabras que coincidan."}</p>
                    {hasVacancy && <>
                      <div className="space-y-2 break-words border-t border-white/10 pt-3" aria-live="polite">
                        {matched.length ? <p className="text-emerald-200">{en ? "To highlight" : "Para destacar"} · {matched.join(", ")}</p>
                          : <p>{en ? "No matches yet. Without matches, you’ll get a general resume." : "Todavía no hay coincidencias. Si seguís así, se generará un CV general."}</p>}
                        {missing.length > 0 && <p className="text-amber-200">{en ? "To review" : "Para revisar"} · {missing.join(", ")}</p>}
                      </div>
                      <p className="text-white/70">{en
                        ? "We look for exact words. Check synonyms and add only skills you can demonstrate."
                        : "Buscamos palabras exactas. Revisá sinónimos y agregá solo lo que puedas demostrar."}</p>
                      <button type="button" className="text-[#D8CAFF] underline underline-offset-4"
                        onClick={() => form.setValue("vacancy", "", { shouldDirty: true })}>
                        {en ? "Remove posting" : "Quitar aviso"}
                      </button>
                    </>}
                  </div>
                </details>
                <fieldset className="min-w-0">
                  <legend className="mb-2 text-sm font-medium">{en ? "Work experience or projects" : "Experiencia o proyectos"}</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {(["with-experience", "no-experience"] as const).map((mode, i) => (
                      <label key={mode} className={cn("flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm",
                        i === Number(noExperience) ? "border-[#A78BFA]/70 bg-[#A78BFA]/10" : "border-white/15 text-white/70")}>
                        <input type="radio" {...register("experienceMode")} value={mode} className="accent-[#A78BFA]" />
                        {i === 0 ? (en ? "I have some" : "Tengo experiencia") : (en ? "None yet" : "Todavía no tengo")}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {noExperience ? (
                  <p className="text-sm leading-6 text-white/65">{en
                    ? "Work experience will be left out. Any text you entered stays in your draft."
                    : "Vamos a omitir la experiencia. Si escribiste algo, se conserva en el borrador."}</p>
                ) : (
                  <div className="space-y-3">
                    {taskOptions.length > 0 && <Suggestions
                      label={en ? "Select only tasks you performed" : "Elegí solo las tareas que hiciste"}
                      options={taskOptions} form={form} name="experiencia" />}
                    {textArea("experiencia", en ? "Job or project details" : "Trabajo o proyecto",
                      experiencePlaceholder, 4)}
                    <p className="text-xs leading-5 text-white/60">{en
                      ? "Add your role, employer and dates if applicable. Separate jobs with a blank line."
                      : "Sumá el cargo, la empresa y las fechas si corresponde. Separá cada trabajo con una línea en blanco."}</p>
                  </div>
                )}
                <div className="space-y-3 border-t border-white/10 pt-5">
                  <Suggestions label={en ? "Select your skills or write your own" : "Elegí tus habilidades o escribí las tuyas"}
                    options={suggestions} form={form} name="habilidades" />
                  {textArea("habilidades", copy.skills, en ? "One skill per line" : "Una habilidad por línea")}
                </div>
                {textArea("formacion", copy.educationTitle, educationPlaceholder, 2, true)}
                <details open={showExtras} onToggle={e => setShowExtras(e.currentTarget.open)} className="border-t border-white/10">
                  <summary className="cursor-pointer py-4 text-sm text-[#C4B5FD]">
                    {en ? "Languages, notes and personal summary" : "Idiomas, datos adicionales y perfil propio"}
                  </summary>
                  <div className="space-y-4">
                    {textArea("idiomas", copy.languages, copy.languagesPlaceholder, 2, true)}
                    {textArea("informacionAdicional", copy.additional, copy.additionalPlaceholder, 2, true)}
                    {textArea("sobreMi", en ? "Notes for your summary" : "Notas para tu perfil",
                      en ? "Leave blank for an automatic summary." : "Dejalo vacío para que la IA redacte tu perfil.", 3, true)}
                  </div>
                </details>
              </div>
            )}
          </fieldset>

          <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#111113] px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:static sm:px-0 sm:pt-5">
            {error && <p role="alert" className="mb-3 text-sm text-red-300">{error}</p>}
            <div className="flex gap-2">
              {step === 1 && (
                <Button type="button" variant="outline" disabled={busy} onClick={() => setStep(0)}
                  className="h-12 rounded-full border-white/20 bg-transparent px-4 text-white">
                  <ArrowLeft />{en ? "Back" : "Volver"}
                </Button>
              )}
              <Button type="submit" disabled={busy} className="h-12 min-w-0 flex-1 rounded-full bg-[#F6F2EA] px-2 font-semibold text-[#111113] hover:bg-white">
                {step === 0 ? <>{en ? "Continue to background" : "Continuar a trayectoria"}<ChevronRight /></>
                  : busy ? <><Loader2 className="animate-spin" />{copy.generating}</>
                  : <><Sparkles />{mode === "tailored" ? (en ? "Tailor resume" : "Generar CV adaptado") : copy.generate}</>}
              </Button>
            </div>
            <p role="status" className="mt-2 text-center text-xs leading-5 text-white/70">
              {step === 0 ? (en ? "You can add your name and contact details in the preview." : "Podés sumar tu nombre y contacto en la vista previa.")
                : busy ? (en ? "Preparing your free preview…" : "Preparando tu vista previa gratis…")
                : needsTask && values.experiencia.trim() ? (en ? "Describe your task in at least 20 characters." : "Describí tu tarea en al menos 20 caracteres.")
                : needsTask && !taskOptions.length ? (en ? "Describe a task or select “None yet”." : "Contá una tarea o marcá «Todavía no tengo».")
                : needsTask ? (en ? "Pick a task or select “None yet”." : "Elegí una tarea o marcá «Todavía no tengo».")
                : needsSkill ? (en ? "Choose or add a skill." : "Elegí o escribí una habilidad.")
                : (en ? "Ready for your free preview." : "Todo listo para ver tu CV gratis.")}
            </p>
          </div>
        </div>

        <aside className="hidden min-w-0 space-y-4 lg:sticky lg:top-24 lg:block">
          <h2 className="flex items-center gap-2 text-sm font-medium text-white/80"><FileText className="size-4 text-[#C4B5FD]" />{en ? "Your draft" : "Tu borrador"}</h2>
          <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.035] p-5 text-sm break-words">
            <div>
              <p className="text-lg font-medium">{values.nombre || copy.fullName}</p>
              <p className="text-[#C4B5FD]">{values.puesto || (en ? "Target role" : "Puesto objetivo")}</p>
              <p className="mt-2 whitespace-pre-line text-xs text-white/65">{values.contacto}</p>
            </div>
            <p className="border-t border-white/10 pt-4 text-sm leading-6 text-white/70">
              {values.sobreMi || (en ? "AI will write your summary when you generate your resume." : "Al generar tu CV, la IA va a escribir tu perfil profesional.")}
            </p>
            {[[copy.experienceTitle, noExperience ? "" : values.experiencia], [copy.skills, values.habilidades], [copy.educationTitle, values.formacion]].map(([label, value]) =>
              value && <div key={label}><h3 className="font-medium">{label}</h3><p className="mt-1 line-clamp-4 whitespace-pre-line text-xs leading-5 text-white/65">{value}</p></div>
            )}
          </div>
        </aside>
      </div>
    </form>
  );
}

function Suggestions({ form, label, options, name }: {
  form: Props["form"];
  label: string;
  options: string[];
  name: "experiencia" | "habilidades";
}) {
  const value = form.watch(name) || "";
  const lines = value.split("\n");
  const matches = (item: string, option: string) => item.trim().toLowerCase() === option.toLowerCase();
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm text-white/75">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(option => {
          const selected = lines.some(line => matches(line, option));
          const included = name === "habilidades" && !selected && value.split(/[\n;,]/).some(item => matches(item, option));
          const Icon = selected || included ? Check : Plus;
          return <button key={option} type="button" aria-pressed={selected || included} disabled={included}
            className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-left text-xs leading-5 text-white/80 hover:border-[#C4B5FD] aria-pressed:border-[#A78BFA]/70 aria-pressed:bg-[#A78BFA]/10 aria-pressed:text-[#E0D5FF]"
            onClick={() => {
              const updated = selected ? lines.filter(line => !matches(line, option)).join("\n")
                : [value.trimEnd(), option].filter(Boolean).join("\n");
              form.setValue(name, updated, { shouldDirty: true, shouldValidate: true });
            }}>
            <Icon className="size-3.5 shrink-0" aria-hidden />{option}
          </button>;
        })}
      </div>
    </fieldset>
  );
}

function FieldLabel({
  children,
  icon: Icon,
  htmlFor,
}: {
  children: ReactNode;
  icon?: LucideIcon;
  htmlFor?: string;
}) {
  return (
    <Label htmlFor={htmlFor} className="mb-2 flex items-center gap-2 text-xs font-medium text-white/72">
      {Icon ? <Icon className="h-3.5 w-3.5 text-[#A78BFA]" /> : null}
      {children}
    </Label>
  );
}

function FieldError({
  children,
  id,
  message,
}: {
  children: ReactNode;
  id?: string;
  message?: string;
}) {
  return (
    <div>
      {children}
      {message ? (
        <p id={id} role="alert" className="mt-2 flex items-center text-xs text-red-300">
          <AlertCircle className="mr-1.5 h-3.5 w-3.5 shrink-0" />
          {message}
        </p>
      ) : null}
    </div>
  );
}

const FIELD_CLASS =
  "h-12 scroll-mb-36 w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 text-[16px] text-[#F3F3F7] outline-none transition-colors placeholder:text-white/52 focus:border-[#A78BFA]/48 focus:bg-white/[0.06] focus:ring-4 focus:ring-[#8B5CF6]/10 aria-invalid:border-red-400/60 sm:text-sm";
const TEXTAREA_CLASS =
  "w-full min-h-[84px] scroll-mb-36 resize-y rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-[16px] leading-7 text-[#F3F3F7] outline-none transition-colors placeholder:text-white/52 focus:border-[#A78BFA]/48 focus:bg-white/[0.06] focus:ring-4 focus:ring-[#8B5CF6]/10 aria-invalid:border-red-400/60 sm:text-sm";
