import { beforeEach, describe, expect, it } from "vitest";
import { analyzeCv, compareDraft, comparePreview, cvTextError, MAX_CV_LENGTH } from "@/lib/cv-analysis";
import { previewCv, previewDraft } from "./fixtures/preview-cv";
import { prepareAnalyzerDraft } from "@/lib/cv-analysis-draft";
import { CREATE_DRAFT_KEY, parseStoredCreateDraft } from "@/lib/create-flow-state";
import { SKILLS_TOOL_TRANSFER_KEY } from "@/lib/skills-tool";

const sample = `Ana Pérez · Recepcionista
ana@example.com
PERFIL PROFESIONAL
Me dedico a la atención al paciente en consultorios.
EXPERIENCIA LABORAL
Clínica Sur · 2023 – 2025
Coordiné turnos en un sistema de agenda.
Formación: Secundario
Habilidades: Excel y organización
Idiomas: Inglés
Contacto: ana@example.com`;

describe("análisis local", () => {
  it("identifica secciones, contenido y términos sin distinguir tildes", () => {
    const report = analyzeCv(sample, "Recepcionista", "Atencion, recepción, Excel, SAP");
    expect(report.issues).toBe(0);
    expect(report.matched).toEqual(["atencion", "excel"]);
    expect(report.missing).toEqual(["recepcion", "sap"]);
    expect(report.sections.formacion).toBe("Secundario");
  });
  it("no confunde títulos vacíos con secciones ni fechas de educación con experiencia", () => {
    const r = analyzeCv("Experiencia\nTareas varias\nFormación\nUniversidad 2017\nHabilidades\nIdiomas: Inglés", "", "");
    expect(r.checks.filter(c => !c.ok).map(c => c.title)).toEqual(["Correo de contacto", "Perfil profesional", "Fechas", "Tareas concretas", "Habilidades"]);
  });
  it("acepta proyectos y voluntariado para primer empleo", () => {
    const r = analyzeCv("Proyectos académicos\nOrganicé una feria en 2026", "", "");
    expect(r.checks.find(c => c.title === "Experiencia o proyectos")?.ok).toBe(true);
    expect(r.checks.some(c => c.title === "Puesto objetivo")).toBe(false);
  });
  it("separa formación y cursos de experiencia e ignora preposiciones del puesto", () => {
    const r = analyzeCv("Experiencia\nOperario producción\nFormación y cursos\nPrimaria 2017", "Operario de producción", "");
    expect(r.sections.formacion).toBe("Primaria 2017");
    expect(r.checks.find(c => c.title === "Puesto objetivo")?.ok).toBe(true);
    expect(r.checks.find(c => c.title === "Fechas")?.ok).toBe(false);
  });
  it("rechaza texto ilegible y limita el tamaño", () => {
    expect(cvTextError("123 ".repeat(50))).not.toBe("");
    expect(cvTextError(sample)).toBe("");
    expect(cvTextError("a".repeat(MAX_CV_LENGTH + 1))).not.toBe("");
  });
});

describe("transferencia voluntaria al creador", () => {
  beforeEach(() => sessionStorage.clear());
  const { sections } = analyzeCv(sample, "", "");
  it("restaura el aviso en el borrador y recalcula los términos tras editar", () => {
    const vacancy = "Excel, SAP, agenda, inglés";
    expect(prepareAnalyzerDraft(sessionStorage, "Recepción", sections, vacancy)).toBe(true);
    const draft = parseStoredCreateDraft(sessionStorage.getItem(CREATE_DRAFT_KEY))!;
    expect(draft.data.vacancy).toBe(vacancy);
    expect(compareDraft(draft.data)).toEqual({matched: ["excel", "agenda", "ingles"], missing: ["sap"]});
    expect(comparePreview(previewCv, vacancy).matched).toEqual(["excel"]);
    expect(comparePreview({...previewCv, habilidades: ["SAP"]}, vacancy).matched).toEqual(["sap"]);
  });
  it("omite contacto, puesto deseado, enlaces y experiencia desactivada", () => {
    expect(compareDraft({
      ...previewDraft.data, puesto: "Analista", contacto: "ventas", experiencia: "Python", experienceMode: "no-experience",
      habilidades: "Excel, C++, SQL, https://example.com/marketing", vacancy: "Analista ventas python marketing Excel C++ SQL Excel",
    })).toEqual({ matched: ["excel", "c++", "sql"], missing: ["analista", "ventas", "python", "marketing"] });
  });
  it("solo copia secciones previstas y conserva la plantilla recomendada", () => {
    expect(prepareAnalyzerDraft(sessionStorage, "Minería", sections)).toBe(true);
    const raw = sessionStorage.getItem(CREATE_DRAFT_KEY);
    expect(raw).not.toContain("ana@example.com");
    expect(parseStoredCreateDraft(raw)).toMatchObject({ template: "operative-ats", flowStep: "form", data: { puesto: "Minería", habilidades: "Excel y organización" } });
  });
  it.each([CREATE_DRAFT_KEY, SKILLS_TOOL_TRANSFER_KEY])("no reemplaza %s", key => {
    sessionStorage.setItem(key, "existente");
    expect(prepareAnalyzerDraft(sessionStorage, "Otro", sections)).toBe(false);
    expect(sessionStorage.getItem(key)).toBe("existente");
  });
});
