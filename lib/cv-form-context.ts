import { getSkillsRole } from "./skills-tool";
import type { AppLanguage } from "./i18n";

const rolePatterns: [RegExp, string][] = [
  [/limpieza|clean/, "limpieza"], [/ayudante de mantenimiento/, "mineria"],
  [/programador|desarrollador|developer|frontend/, "desarrollo"],
  [/medic[oa]|physician/, "medicina"],
  [/vigilad|vigilant/, "seguridad"], [/reponedor|almacen|deposito/, "logistica"],
  [/atencion|customer/, "atencion-cliente"], [/caj|cashier|checkout/, "cajero"],
  [/miner|mining|\bmina\b/, "mineria"], [/administr/, "administrativo"],
  [/call.center/, "call-center"], [/operari|produccion|production/, "operario"],
  [/seguridad|security/, "seguridad"],
  [/repositor|logistic|stock/, "logistica"], [/recepcion|reception/, "recepcionista"],
  [/vendedor|ventas|sales|asistente de comercio/, "ventas"], [/primer empleo|first job|estudiante|student/, "primer-empleo"],
];

const englishSkills: Record<string, string[]> = {
  "atencion-cliente": ["Active listening", "Clear communication", "Problem solving"],
  cajero: ["Cash handling", "Attention to detail", "Customer service"],
  mineria: ["Following safety procedures", "Teamwork", "Attention to detail"],
  administrativo: ["Excel and spreadsheets", "Data entry", "Document management"],
  "call-center": ["Telephone support", "Handling incoming and outgoing calls", "Recording interactions in CRM"],
  operario: ["Production line operation", "Visual quality checks", "Material preparation"],
  limpieza: ["Cleaning and disinfecting spaces", "Safe use of cleaning products", "Maintaining shared areas"],
  seguridad: ["Access control", "Recording arrivals and incidents", "Preventive patrols"],
  logistica: ["Restocking merchandise", "Inventory control", "Loading and unloading"],
  recepcionista: ["Welcoming visitors", "Phone and email support", "Scheduling appointments"],
  ventas: ["Sales advice", "Identifying customer needs", "Following up on opportunities"],
  "primer-empleo": ["Basic digital tools", "Email and documents", "Organized record keeping"],
};

// Each suggestion represents one fact. Only explicit selections enter the draft.
const taskOptions: Record<string, string[]> = {
  desarrollo: ["Implementé interfaces web.", "Corregí errores de la aplicación.", "Escribí pruebas automatizadas."],
  medicina: ["Realicé consultas ambulatorias.", "Actualicé historias clínicas.", "Coordiné derivaciones de pacientes."],
  mineria: ["Preparé herramientas para el equipo.", "Trasladé materiales de trabajo.", "Utilicé elementos de protección personal.", "Informé faltantes de materiales."],
  limpieza: ["Limpié oficinas y áreas comunes.", "Desinfecté baños y superficies.", "Repuse insumos de higiene.", "Retiré y clasifiqué residuos."],
  logistica: ["Repuse mercadería en góndolas.", "Controlé el stock de productos.", "Atendí consultas de clientes.", "Recibí pedidos de proveedores.", "Revisé fechas de vencimiento."],
  seguridad: ["Controlé el acceso de visitantes.", "Registré novedades del turno.", "Realicé rondas preventivas.", "Comuniqué incidentes al equipo."],
  "atencion-cliente": ["Respondí consultas de clientes.", "Registré pedidos recibidos.", "Derivé reclamos al área correspondiente."],
  administrativo: ["Organicé documentación.", "Actualicé registros en planillas.", "Coordiné turnos y reuniones."],
  cajero: ["Registré pagos de clientes.", "Realicé el cierre de caja.", "Controlé comprobantes de pago."],
  operario: ["Preparé materiales para producción.", "Inspeccioné productos terminados.", "Registré la producción del turno."],
  "call-center": ["Atendí llamadas entrantes.", "Registré consultas en el sistema.", "Derivé casos al área técnica."],
  recepcionista: ["Recibí a los visitantes.", "Coordiné turnos en la agenda.", "Respondí llamadas telefónicas."],
  ventas: ["Asesoré a clientes sobre productos.", "Preparé pedidos para entregar.", "Hice seguimiento de ventas."],
  "primer-empleo": ["Organicé materiales para una actividad.", "Preparé presentaciones en equipo.", "Colaboré en un evento escolar."],
};

const specificTasks: [RegExp, string[]][] = [
  [/planta minera/, ["Registré la producción del turno.", "Comuniqué novedades al relevo.", "Verifiqué el estado del área de trabajo."]],
  [/ayudante de mantenimiento/, ["Preparé herramientas para reparaciones.", "Asistí en tareas de mantenimiento.", "Ordené repuestos en el taller."]],
  [/envasado/, ["Preparé insumos de envasado.", "Controlé el cierre de los envases.", "Etiqueté los productos terminados."]],
  [/montaje/, ["Organicé piezas para el armado.", "Ensamblé componentes según instrucciones.", "Revisé el ajuste de las piezas."]],
  [/control de calidad/, ["Inspeccioné productos terminados.", "Registré defectos observados.", "Separé piezas fuera de especificación."]],
  [/por chat/, ["Respondí consultas por chat.", "Registré pedidos por mensaje.", "Derivé consultas pendientes."]],
  [/mostrador/, ["Atendí consultas en mostrador.", "Entregué pedidos a clientes.", "Organicé productos en exhibición."]],
];

export function getCvFormContext(role: string, language: AppLanguage, noExperience = false) {
  const normalized = role.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const roleId = rolePatterns.find(([pattern]) => pattern.test(normalized))?.[1] ?? "otro";
  const catalog = getSkillsRole(roleId);
  const en = language === "en";
  const target = role.trim() || (en ? "the role I am applying for" : "el puesto al que me postulo");
  const specializedSkills: Record<string, string[]> = {
    desarrollo: ["HTML", "CSS", "JavaScript", "TypeScript", "Git", "Pruebas automatizadas"],
    medicina: ["Historia clínica electrónica", "Atención ambulatoria", "Comunicación con pacientes", "Trabajo interdisciplinario"],
  };
  const suggestions = en
    ? englishSkills[roleId] ?? ["Clear communication", "Problem solving", "Following procedures"]
    : specializedSkills[roleId] ?? [...catalog.technicalSkills.slice(0, 3), ...catalog.transferableSkills.slice(0, 3)];
  const tasks: Record<string, [string, string]> = {
    "atencion-cliente": ["Respondí consultas y derivé reclamos al área correspondiente.", "Answered questions and referred complaints to the appropriate team."],
    cajero: ["Registré cobros y revisé comprobantes al cerrar la caja.", "Processed payments and checked receipts at the end of the shift."],
    mineria: ["Organicé materiales y seguí los procedimientos de seguridad indicados.", "Organized materials and followed the specified safety procedures."],
    administrativo: ["Ordené documentación y actualicé registros.", "Organized documents and updated records."],
    "call-center": ["Respondí llamadas y registré las consultas recibidas.", "Answered calls and recorded incoming requests."],
    operario: ["Preparé materiales y revisé la calidad de los productos.", "Prepared materials and checked product quality."],
    limpieza: ["Limpié espacios y repuse los insumos necesarios.", "Cleaned spaces and replenished supplies."],
    seguridad: ["Registré ingresos y comuniqué novedades del turno.", "Recorded arrivals and reported shift updates."],
    logistica: ["Repuse mercadería y revisé las existencias.", "Restocked merchandise and checked inventory."],
    recepcionista: ["Recibí visitas y organicé turnos.", "Welcomed visitors and scheduled appointments."],
    ventas: ["Respondí consultas sobre productos y seguí pedidos.", "Answered product questions and followed up on orders."],
  };
  const task = tasks[roleId]?.[en ? 1 : 0] ?? (en ? "Describe a task you actually performed and its result." : "Describí una tarea que realmente hiciste y su resultado.");
  return {
    suggestions,
    taskOptions: en ? (tasks[roleId] ? [tasks[roleId][1]] : []) :
      specificTasks.find(([pattern]) => pattern.test(normalized))?.[1] ?? taskOptions[roleId] ?? [],
    rolePlaceholder: role.trim() || (en ? "Example: Customer service" : "Ej: Atención al cliente"),
    summaryPlaceholder: en
      ? `I am looking for ${target}. Describe a real skill or interest related to this role${noExperience ? "; this will be my first job" : ""}.`
      : `Busco trabajar en ${target}. Contá una habilidad o interés real relacionado con el puesto${noExperience ? "; este será mi primer empleo" : ""}.`,
    experiencePlaceholder: en
      ? `Only if it happened: role, organization or project, dates.\n${task}`
      : `Solo si lo hiciste: puesto, organización o proyecto, fechas.\n${task}`,
    educationPlaceholder: en ? "Qualification or course, institution, dates. Leave blank if not applicable." : "Estudio o curso, institución, fechas. Dejalo vacío si no corresponde.",
    skillsPlaceholder: suggestions.join(", "),
    experienceDescription: en ? "Include only real jobs or projects, or choose that you have none yet." : "Incluí solo trabajos o proyectos reales, o indicá que todavía no tenés antecedentes.",
  };
}
