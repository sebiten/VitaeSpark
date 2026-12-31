"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check, CircleAlert, FileText, Loader2, LockKeyhole, ScanText, Sparkles, Upload, X } from "lucide-react";
import { analyzeCv, CV_ANALYZER_PATH, cvTextError, MAX_CV_LENGTH, MAX_VACANCY_LENGTH } from "@/lib/cv-analysis";
import { prepareAnalyzerDraft } from "@/lib/cv-analysis-draft";
import { vacancyLabels } from "@/lib/vacancy-conversions";
import { recordAnalyticsEvent } from "@/lib/analytics-events";
import { setLandingAttribution } from "@/lib/analytics-attribution";
import { TrackedCtaLink } from "@/components/seo/TrackedCtaLink";
import { CommercialOffer } from "@/components/CommercialOffer";

const field = "mt-2 block w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-base font-normal text-white outline-none placeholder:text-white/40 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20";
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F6F2EA] px-5 py-3 text-sm font-semibold text-[#111113] hover:bg-white disabled:opacity-60";
const example = `Andrea Pérez
Recepcionista
andrea@example.com

Experiencia laboral
Consultorio Norte · 2023 a 2025
Atendí el teléfono y organicé los turnos de pacientes en una agenda compartida.

Formación
Secundario completo`;

function track(name: "tool_started" | "tool_result_generated" | "tool_ai_refined" | "tool_result_copied" | "landing_cta_clicked", label: string) {
  recordAnalyticsEvent({ event_name: name, landing_path: CV_ANALYZER_PATH, cta_label: label, source_type: "tool", language: "es" });
}

export default function CvAnalyzer() {
  const [text, setText] = useState("");
  const [role, setRole] = useState("");
  const [vacancy, setVacancy] = useState("");
  const [paste, setPaste] = useState(false);
  const [pages, setPages] = useState(0);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<ReturnType<typeof analyzeCv> | null>(null);
  const [demo, setDemo] = useState(false);
  const started = useRef(false);
  const panel = useRef<HTMLDivElement>(null);

  function start(mode: string) {
    if (started.current) return;
    started.current = true;
    track("tool_started", "cv_review_" + mode);
  }

  async function read(file: File) {
    if (reading) return;
    start("pdf");
    setReading(true);
    setError("");
    setText("");
    setPages(0);
    try {
      const { readCvPdf } = await import("@/lib/read-cv-pdf");
      const pdf = await readCvPdf(file);
      const problem = cvTextError(pdf.text);
      if (problem) {
        setError(problem);
        setPaste(true);
      } else {
        setText(pdf.text);
        setPages(pdf.pages);
      }
    } catch (e) {
      setError(e instanceof Error && /^(El PDF|El documento|Elegí un PDF)/.test(e.message)
        ? e.message : "No pudimos leer el PDF. Si está protegido, dañado o escaneado, pegá el texto.");
    } finally {
      setReading(false);
    }
  }

  function show(sample: boolean) {
    const problem = sample ? "" : cvTextError(text);
    if (problem) { setError(problem); return; }
    setDemo(sample);
    setReport(sample ? analyzeCv(example, "Recepcionista", "Recepcionista con atención telefónica, agenda y Excel") : analyzeCv(text, role, vacancy));
    if (!sample) {
      const label = pages ? "cv_review_pdf" : "cv_review_text";
      track("tool_result_generated", vacancy.trim() ? vacancyLabels.report : label);
    }
    setError("");
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    });
  }

  function reset(clear: boolean) {
    if (clear) {
      setText(""); setPages(0); setRole(""); setVacancy(""); setPaste(false);
      started.current = false;
    }
    setError(""); setReport(null); setDemo(false);
    panel.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={panel} tabIndex={-1} className="scroll-mt-24 outline-none">
      {!report ? (
        <form onSubmit={e => { e.preventDefault(); show(false); }} className="space-y-5 rounded-[26px] border border-white/12 bg-[#18181C] p-4 sm:p-7">
          <div className="flex gap-1 rounded-full bg-black/30 p-1">
            {["Subir PDF", "Pegar texto"].map((label, i) => (
              <button key={label} type="button" disabled={reading} aria-pressed={paste === Boolean(i)}
                onClick={() => { setPaste(Boolean(i)); setError(""); }}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full text-sm font-medium text-white/65 aria-pressed:bg-[#34313F] aria-pressed:text-white">
                {i ? <ScanText size={17} /> : <FileText size={17} />}{label}
              </button>
            ))}
          </div>
          {paste ? (
            <label className="block text-sm font-medium">Texto de tu CV
              <textarea className={field} rows={7} spellCheck={false} autoComplete="off" value={text}
                onChange={e => { start("text"); setText(e.target.value); setPages(0); setError(""); }}
                placeholder="Pegá el contenido con los títulos de cada sección y los saltos de línea." />
              <span className="mt-1 block text-right text-xs text-white/55">{text.length} / {MAX_CV_LENGTH}</span>
            </label>
          ) : (
            <label className="relative flex min-h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-violet-300/40 bg-violet-400/5 px-4 py-6 text-center transition hover:bg-violet-400/10 focus-within:ring-2 focus-within:ring-violet-300"
              onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); const file = e.dataTransfer.files[0]; if (file) void read(file); }}>
              <input type="file" accept=".pdf,application/pdf" disabled={reading} aria-label="Elegir PDF" className="sr-only"
                onChange={e => { const file = e.target.files?.[0]; e.target.value = ""; if (file) void read(file); }} />
              {reading ? <Loader2 className="animate-spin" /> : text ? <Check className="text-emerald-300" /> : <Upload className="text-[#C4B5FD]" />}
              <span role="status" className="font-semibold">{reading ? "Leyendo el PDF…" : text ? "Texto listo para revisar" : "Elegí o arrastrá tu CV"}</span>
              <span className="text-sm text-white/60">{text ? "Elegí otro archivo para reemplazarlo" : "PDF con texto · hasta 5 MB y 10 páginas"}</span>
            </label>
          )}
          <label className="block text-sm font-medium">Puesto al que te postulás <span className="font-normal text-white/55">(opcional)</span>
            <input className={field} maxLength={100} value={role} onChange={e => setRole(e.target.value)} placeholder="Ej. Recepcionista" />
          </label>
          <details>
            <summary className="cursor-pointer text-sm font-medium text-[#C4B5FD]">Comparar y adaptar mi CV a una vacante</summary>
            <textarea aria-label="Requisitos del aviso" className={field} rows={4} maxLength={MAX_VACANCY_LENGTH} value={vacancy} onChange={e => setVacancy(e.target.value)} placeholder="Pegá los requisitos del aviso para comparar palabras y herramientas." />
          </details>
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
          <button type="submit" disabled={reading} className={button + " w-full"}>Analizar mi CV gratis <ArrowRight size={18} /></button>
          <p className="flex items-start gap-2 text-xs leading-5 text-white/65"><LockKeyhole className="mt-0.5 size-4 shrink-0" />El archivo y el aviso se analizan en tu navegador. La revisión con IA es opcional y requiere un paso aparte.</p>
          <div className="flex flex-wrap justify-between gap-3 text-sm text-[#C4B5FD]">
            <button type="button" disabled={reading} onClick={() => show(true)} className="underline underline-offset-4">Ver un ejemplo de informe</button>
            {(text || vacancy || role) && <button type="button" disabled={reading} onClick={() => reset(true)}>Borrar datos</button>}
          </div>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="rounded-[26px] border border-white/12 bg-[#18181C] p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C4B5FD]">{demo ? "Ejemplo ficticio · Recepción" : "Resultado de la revisión"}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight" aria-live="polite">{report.issues ? report.issues + (report.issues === 1 ? " punto para revisar" : " puntos para revisar") : "Todas las señales están presentes"}</h2>
            <p className="mt-2 text-sm leading-6 text-white/65">Revisamos {report.checks.length} señales de texto. No es un puntaje ATS ni predice si te van a contratar.</p>
            <details className="mt-4">
              <summary className="cursor-pointer text-sm text-[#C4B5FD]">{demo ? "Ver CV de ejemplo" : pages ? "Revisar el orden del texto extraído del PDF" : "Ver el texto analizado"}</summary>
              <pre className="mt-2 max-h-60 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-black/30 p-3 font-sans text-sm">{demo ? example : text}</pre>
            </details>
            <ul className="mt-4 divide-y divide-white/10">
              {report.checks.map(c => <li key={c.title} className="flex gap-3 py-3">
                {c.ok ? <Check className="mt-1 size-4 shrink-0 text-emerald-300" /> : <CircleAlert className="mt-1 size-4 shrink-0 text-amber-300" />}
                <div><h3 className="text-sm font-semibold"><span className="sr-only">{c.ok ? "Detectado" : "Revisar"} · </span>{c.title}</h3><p className="mt-1 text-sm leading-5 text-white/65">{c.detail}</p></div>
              </li>)}
            </ul>
            {(demo || vacancy.trim()) && <div className="mt-3 space-y-2 border-t border-white/10 pt-5 text-sm leading-6">
              <h3 className="font-semibold">Palabras del aviso</h3>
              <p className="break-words text-emerald-200">Presentes · {report.matched.join(", ") || "Sin coincidencias claras"}</p>
              <p className="break-words text-amber-200">Para revisar · {report.missing.join(", ") || "Sin términos pendientes"}</p>
              <p className="text-white/65">Comparamos palabras literales, hasta diez por grupo. Revisá sinónimos y agregá solo lo que puedas demostrar.</p>
            </div>}
          </div>
          {demo ? <button type="button" onClick={() => reset(false)} className={button}>Analizar mi propio CV <ArrowRight size={17} /></button> : <>
            <CreatorAction report={report} role={role} vacancy={vacancy.trim()} />
            <AiReview />
            <div className="flex flex-wrap justify-between gap-3 text-sm text-[#C4B5FD]">
              <button type="button" onClick={() => { setPaste(true); reset(false); }}>Editar y volver a analizar</button>
              <button type="button" onClick={() => reset(true)} className="inline-flex items-center gap-1"><X size={16} /> Borrar datos</button>
            </div>
          </>}
        </div>
      )}
    </div>
  );
}

function CreatorAction({ report, role, vacancy }: { report: ReturnType<typeof analyzeCv>; role: string; vacancy: string }) {
  const [notice, setNotice] = useState("");
  const { sobreMi, experiencia, formacion, habilidades, idiomas } = report.sections;
  const sections = { sobreMi, experiencia, formacion, habilidades, idiomas };
  const canTransfer = !!vacancy || !!role.trim() || Object.values(sections).some(Boolean);

  function transfer() {
    try {
      if (!prepareAnalyzerDraft(sessionStorage, role, sections, vacancy)) {
        setNotice(vacancy ? "Conservamos tu borrador. Podés pegar el aviso en el paso 2 del creador." : "Ya tenés datos en el creador. Los conservamos para que puedas retomar tu CV.");
        return;
      }
    } catch {
      setNotice("El navegador bloqueó el borrador. Podés abrir el creador y cargar los datos manualmente.");
      return;
    }
    const attribution = { landing_path: CV_ANALYZER_PATH, cta_label: vacancy ? vacancyLabels.import : "cv_review_import", source_type: "tool" as const };
    try { setLandingAttribution(attribution); } catch { /* The draft is still available in this tab. */ }
    track("landing_cta_clicked", attribution.cta_label);
    window.location.assign("/crear?" + new URLSearchParams(attribution));
  }

  return <section className="space-y-3 rounded-3xl border border-violet-300/20 bg-violet-400/10 p-5">
    <h2 className="text-xl font-semibold">{vacancy ? "Destacá lo que pide la vacante" : "Armá una versión mejorada"}</h2>
    {canTransfer && !notice ? <>
      <p className="text-sm leading-6 text-white/75">Al continuar, guardamos en esta pestaña el puesto{vacancy && ", el aviso"} y las secciones detectadas para que las revises antes de generar el CV.</p>
      <details>
        <summary className="cursor-pointer text-sm text-[#C4B5FD]">Ver qué datos se van a copiar</summary>
        <div className="mt-2 max-h-52 overflow-auto whitespace-pre-wrap break-words text-sm text-white/75">{[role, ...Object.values(sections), vacancy].filter(Boolean).join("\n\n")}</div>
      </details>
      <button className={button} type="button" onClick={transfer}>{vacancy ? "Adaptar mi CV a esta vacante" : "Usar mis datos en el creador"} <ArrowRight size={17} /></button>
    </> : <>
      <p className="text-sm text-white/75">{notice || "Cargá tus datos y elegí una plantilla para aplicar las mejoras."}</p>
      <TrackedCtaLink href="/crear" label="Abrir el creador" trackingLabel="cv_review_create" sourcePath={CV_ANALYZER_PATH} sourceType="tool" />
    </>}
    <CommercialOffer className="text-xs leading-5 text-white/65" />
  </section>;
}

function AiReview() {
  const [excerpt, setExcerpt] = useState("");
  const [feedback, setFeedback] = useState<{ observation: string; rewrite: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function review() {
    if (busy) return;
    if (/@|https?:\/\/|(?:\d[\s().+-]*){7}/i.test(excerpt)) {
      setError("Quitá correos, teléfonos, documentos y enlaces del fragmento.");
      return;
    }
    setBusy(true); setError(""); setCopied(false);
    try {
      const response = await fetch("/api/tools/cv-review", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ excerpt }),
      });
      const data = await response.json();
      if (!response.ok) { setError(data.error || "No se pudo revisar el texto."); return; }
      setFeedback(data);
      track("tool_ai_refined", "cv_review_excerpt");
    } catch {
      setError("No pudimos conectar con la IA. El informe local sigue disponible.");
    } finally {
      setBusy(false);
    }
  }

  return <details className="rounded-3xl border border-white/15 p-5">
    <summary className="cursor-pointer text-base font-semibold text-[#D7C8FF]">Mejorar un fragmento con IA</summary>
    <form className="mt-3 space-y-3" onSubmit={e => { e.preventDefault(); void review(); }}>
      <p className="text-sm leading-6 text-white/70">Pegá una tarea o tu perfil sin nombres ni datos personales. Al pedir la revisión, solo el texto de este campo se envía a OpenAI. Hay un cupo diario gratuito.</p>
      <textarea required minLength={30} maxLength={900} disabled={busy} rows={4} className={field} value={excerpt} aria-label="Fragmento para revisar con IA" placeholder="Entre 30 y 900 caracteres" onChange={e => { setExcerpt(e.target.value); setFeedback(null); setError(""); }} />
      <button type="submit" className={button} disabled={busy || excerpt.trim().length < 30}>{busy ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />} Revisar con IA</button>
      {feedback && <div className="space-y-3 text-sm leading-6" role="status">
        <p>{feedback.observation}</p>
        <p className="whitespace-pre-wrap break-words rounded-xl bg-white/5 p-4">{feedback.rewrite}</p>
        <p className="text-white/65">Comprobá que la propuesta respete lo que hiciste antes de usarla.</p>
        <button type="button" className="text-[#C4B5FD] underline" onClick={async () => {
          try {
            await navigator.clipboard.writeText(feedback.rewrite);
            setCopied(true);
            track("tool_result_copied", "cv_review_rewrite");
          } catch { setError("Seleccioná el texto para copiarlo manualmente."); }
        }}>{copied ? "Copiado" : "Copiar versión sugerida"}</button>
      </div>}
      {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
    </form>
  </details>;
}
