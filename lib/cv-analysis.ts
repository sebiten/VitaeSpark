export const CV_ANALYZER_PATH = "/herramientas/analizador-cv";
export const MAX_CV_LENGTH = 30000;
export const MAX_CV_BYTES = 5 * 1024 * 1024;

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const words = (s: string) => normalize(s).match(/[a-z0-9]+[+#]*/g) ?? [];
const headingPatterns = {
  sobreMi: /^(?:perfil(?: profesional| laboral)?|sobre mi|resumen(?: profesional)?|objetivo(?: laboral| profesional)?|presentacion|acerca de mi)$/,
  experiencia: /^(?:experiencia(?:s)?(?: laboral(?:es)?| profesional(?:es)?| y proyectos)?|historial laboral|proyectos(?: personales| academicos)?|voluntariado|practicas(?: profesionales)?)$/,
  formacion: /^(?:educacion|formacion(?: academica| profesional)?|estudios(?: cursados)?|cursos|certificaciones)(?: y (?:cursos|certificaciones|capacitaciones))?$/,
  habilidades: /^(?:habilidades(?: tecnicas| blandas| y competencias)?|aptitudes|competencias(?: tecnicas)?|conocimientos(?: tecnicos)?|herramientas|skills)$/,
  idiomas: /^idiomas?$/,
  contacto: /^(?:datos (?:personales|de contacto)|contacto|referencias|informacion adicional|disponibilidad)$/,
};
type Section = keyof typeof headingPatterns;

function getSections(text: string) {
  const sections: Partial<Record<Section, string>> = {};
  let active: Section | undefined;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const colon = line.indexOf(":");
    const title = normalize(colon < 0 ? line : line.slice(0, colon)).replace(/^[^\w]+|[^\w]+$/g, "").replace(/\s+/g, " ");
    const next = (Object.keys(headingPatterns) as Section[]).find(key => headingPatterns[key].test(title));
    if (next) active = next;
    const value = next ? (colon < 0 ? "" : line.slice(colon + 1).trim()) : line;
    if (active && value) sections[active] = [sections[active], value].filter(Boolean).join("\n");
  }
  return sections;
}

const ignore = new Set(("para con por una unos unas del los las que como sin entre sobre esta este ser sus mas muy buscamos busca empresa trabajo puesto oportunidad persona equipo nuestra nuestro experiencia tener ideal realizar tareas excluyente requisitos ofrecemos conocimientos manejo habilidades anos deseable laboral perfil capacidad debe contar necesita requiere estamos incorporar candidato responsable disponibilidad").split(" "));

export function analyzeCv(text: string, role: string, vacancy: string) {
  const sections = getSections(text);
  const tokens = new Set(words(text));
  const target = [...new Set(words(role).filter(t => !ignore.has(t) && t.length > 1 && !["de", "en", "al", "la", "el", "un"].includes(t)))];
  const terms = [...new Set(words(vacancy).filter(t => (t.length > 3 || /^(?:sql|sap|crm|erp|aws|cad|c\+\+|c#|pbi|seo|ux|ui|ia)$/.test(t)) && !ignore.has(t) && !/^\d+$/.test(t)))];
  const missing = terms.filter(t => !tokens.has(t)).slice(0, 10);
  const matched = terms.filter(t => tokens.has(t)).slice(0, 10);
  const experience = normalize(sections.experiencia ?? "");
  const hasAction = /\b(?:atendi|atiendo|atender|analice|ejecute|organizo|realizo|gestiono|operacion|coordine|gestione|registre|implemente|desarrolle|organice|prepare|realice|mejore|reduje|aumente|lidere|colabore|controle|resolvi|disene|asesore|vendi|administre|opere|automatice|planifique|elabore|actualice|atencion|gestion|coordinacion|control|desarrollo|mantenimiento|preparacion|organizacion|implementacion)\b/.test(experience);
  const checks: { title: string; ok: boolean; detail: string }[] = [];
  function check(title: string, ok: boolean, yes: string, no: string) {
    checks.push({ title, ok, detail: ok ? yes : no });
  }
  check("Correo de contacto", /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(text), "Encontramos un correo. Confirmá que esté actualizado.", "No encontramos un correo completo. Incluí uno que revises con frecuencia.");
  if (target.length) check("Puesto objetivo", target.every(t => tokens.has(t)), "Detectamos los términos principales del puesto.", "Revisá si tu título refleja el puesto. También puede estar escrito con un sinónimo.");
  check("Perfil profesional", words(sections.sobreMi ?? "").length >= 8, "Hay una presentación identificable. Priorizá lo más relevante para la vacante.", "Usá el título «Perfil profesional» y resumí tu objetivo, una tarea y una herramienta que sepas usar.");
  check("Experiencia o proyectos", experience.length > 0, "Encontramos una sección de experiencia, prácticas o proyectos.", "Separá tus trabajos o proyectos bajo un título claro. Si es tu primer empleo, podés incluir prácticas o voluntariado.");
  if (experience) {
    check("Fechas", /\b(?:19|20)\d{2}\b/.test(experience), "Encontramos años en tu trayectoria. Verificá que estén junto al puesto correcto.", "Agregá el período de cada trabajo o proyecto, por ejemplo «marzo 2023 – actualidad».");
    check("Tareas concretas", hasAction, "Detectamos una acción o tarea. Sumá su alcance si lo podés respaldar.", "Probá empezar con un verbo concreto. Por ejemplo, «Registré los pedidos en Excel» en lugar de «Tareas varias».");
  }
  check("Formación", Boolean(sections.formacion), "Detectamos estudios o cursos. Revisá que incluyan la institución.", "Creá una sección «Formación» con estudios, cursos o certificaciones y su estado actual.");
  check("Habilidades", Boolean(sections.habilidades), "Encontramos una sección de habilidades. Comprobá que las más relevantes también aparezcan en tus tareas.", "Agrupá las herramientas y habilidades que realmente usás bajo «Habilidades».");
  const findings = checks.filter(c => !c.ok);
  return { checks: [...findings, ...checks.filter(c => c.ok)], issues: findings.length, sections, missing, matched };
}

export function cvTextError(text: string) {
  if (text.length > MAX_CV_LENGTH) return "El texto supera los 30.000 caracteres. Pegá una versión más corta.";
  if ((text.match(/[a-záéíóúñü]/gi)?.length ?? 0) < 45 || words(text).length < 12)
    return "Necesitamos más texto para revisar tu CV. Si es una imagen o un PDF escaneado, pegá el contenido en texto.";
  return "";
}
