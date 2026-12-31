import { CREATE_DRAFT_KEY, CREATE_DRAFT_VERSION, type StoredCreateDraft } from "./create-flow-state";
import { getRecommendedTemplateForRole } from "./job-landing";
import { SKILLS_TOOL_TRANSFER_KEY } from "./skills-tool";
import { MAX_VACANCY_LENGTH, type analyzeCv } from "./cv-analysis";

export function prepareAnalyzerDraft(storage: Storage, role: string, sections: ReturnType<typeof analyzeCv>["sections"], vacancy = "") {
  if (storage.getItem(CREATE_DRAFT_KEY) || storage.getItem(SKILLS_TOOL_TRANSFER_KEY)) return false;

  const draft: StoredCreateDraft = {
    version: CREATE_DRAFT_VERSION,
    template: getRecommendedTemplateForRole(role),
    language: "es",
    flowStep: "form",
    action: null,
    intent: "general",
    data: {
      nombre: "", contacto: "", puesto: role.trim(),
      vacancy: vacancy.trim().slice(0, MAX_VACANCY_LENGTH),
      sobreMi: sections.sobreMi ?? "",
      experiencia: sections.experiencia ?? "",
      formacion: sections.formacion ?? "",
      habilidades: sections.habilidades ?? "",
      idiomas: sections.idiomas ?? "",
    },
  };
  storage.setItem(CREATE_DRAFT_KEY, JSON.stringify(draft));
  return true;
}
