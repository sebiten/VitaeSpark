import type { CvTemplateId } from "./cv-templates";

const JOB_ROLE_BY_PATH: Record<string, string> = {
  "/cv-call-center": "Call center",
  "/cv-para-administrativo": "Administrativo/a",
  "/cv-para-administrativo-sin-experiencia": "Administrativo/a",
  "/cv-para-atencion-al-cliente": "Atención al cliente",
  "/cv-atencion-al-cliente-sin-experiencia": "Atención al cliente",
  "/cv-para-cajero": "Cajero/a",
  "/cv-para-cajero-sin-experiencia": "Cajero/a",
  "/cv-para-estudiantes": "Primer empleo",
  "/cv-para-limpieza": "Personal de limpieza",
  "/cv-para-medicos": "Médico/a",
  "/cv-para-mineria": "Minería",
  "/cv-para-operario": "Operario/a de producción",
  "/cv-para-operario-sin-experiencia": "Operario/a de producción",
  "/cv-para-primer-empleo": "Primer empleo",
  "/cv-para-programadores": "Programador/a",
  "/cv-para-recepcionista": "Recepcionista",
  "/cv-para-recepcionista-sin-experiencia": "Recepcionista",
  "/cv-para-repositor": "Repositor/a",
  "/cv-para-seguridad": "Personal de seguridad",
  "/cv-para-seguridad-sin-experiencia": "Personal de seguridad",
  "/cv-para-vendedor": "Vendedor/a",
  "/cv-para-vendedor-sin-experiencia": "Vendedor/a",
  "/curriculum-sin-experiencia": "Primer empleo",
};

export function normalizeCreateRole(value?: string | null) {
  const role = value?.replace(/\s+/g, " ").trim().slice(0, 140);
  return role || null;
}

export function getJobRoleForLanding(path: string) {
  return JOB_ROLE_BY_PATH[path] ?? null;
}

const OPERATIVE_ROLES = new Set([
  "minería",
  "operario/a de producción",
  "personal de seguridad",
  "ayudante de mina",
  "ayudante de mantenimiento",
  "operario de planta minera",
  "operario de envasado",
  "operario de montaje",
  "operario de control de calidad",
  "operario de depósito",
  "personal de limpieza en campamento minero",
  "vigilador/a",
]);

export function getRecommendedTemplateForRole(role?: string | null): CvTemplateId {
  const normalizedRole = normalizeCreateRole(role)?.toLowerCase();
  return normalizedRole && OPERATIVE_ROLES.has(normalizedRole)
    ? "operative-ats"
    : "elegance";
}

export function getJobCreateHref(path: string) {
  const firstJob = /sin-experiencia|primer-empleo|para-estudiantes/.test(path);
  const params = new URLSearchParams({ intent: firstJob ? "first-job" : "job-specific" });
  const role = getJobRoleForLanding(path);
  if (role) params.set("role", role);
  return `/crear?${params.toString()}`;
}

export function getExampleCreateHref(path: string, role: string, firstJob = false) {
  const params = new URLSearchParams(getJobCreateHref(path).split("?")[1]);
  if (firstJob) params.set("intent", "first-job");
  params.set("role", role);
  params.set("template", getRecommendedTemplateForRole(role));
  return `/crear?${params.toString()}`;
}
