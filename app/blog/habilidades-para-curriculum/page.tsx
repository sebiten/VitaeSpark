import { BlogArticlePage } from "@/components/seo/BlogArticlePage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Habilidades para currículum por puesto con ejemplos",
  description:
    "Elegí qué habilidades poner en tu CV con ejemplos para 6 puestos. Incluye frases para demostrar cada habilidad y un modelo para tu primer empleo.",
  path: "/blog/habilidades-para-curriculum",
  keywords: [
    "habilidades para currículum",
    "que habilidades poner en un currículum",
    "habilidades para cv",
    "currículum habilidades",
  ],
  type: "article",
});

export default function HabilidadesParaCurriculumPage() {
  return (
    <BlogArticlePage
      path="/blog/habilidades-para-curriculum"
      datePublished="2025-04-12"
      dateModified="2027-01-02"
      title="Qué habilidades poner en el currículum según el puesto"
      description="Ejemplos de habilidades técnicas y personales para seis puestos, con una frase para mostrar cómo usaste cada una."
      intro="Elegí una tarea que pida el aviso y pensá en una ocasión en que la hiciste. Si piden manejo de Excel, precisá qué sabés hacer. «Filtros y tablas dinámicas para resumir ventas» da más información que «informática»."
      sections={[
        {
          title: "Ejemplos de habilidades para seis tipos de trabajo",
          paragraphs: [
            "Atención al cliente · Escucha activa, registro de consultas y seguimiento. «Registré los pedidos por WhatsApp y avisé a cada cliente cuando su compra estuvo lista».",
            "Administración · Excel, revisión de comprobantes y archivo digital. «Comparé importes de facturas con las órdenes de compra y marqué diferencias en una planilla».",
            "Caja · Cobros, manejo de terminal de pago y cierre de caja. «Al cerrar el turno comparé los comprobantes de tarjeta con el resumen de la terminal».",
            "Limpieza · Organización de recorridos, reposición de insumos y control de tareas. «Registré las salas terminadas y avisé qué productos había que reponer».",
            "Operario · Control visual, lectura de órdenes y registro de producción. «Separé piezas con defectos visibles y anoté el lote para la revisión del supervisor».",
            "Seguridad · Observación, control de accesos y comunicación de novedades. «Verifiqué las visitas autorizadas y entregué al relevo el registro de ingresos pendientes de salida».",
          ],
        },
        {
          title: "Qué poner en habilidades si no tenés experiencia",
          paragraphs: [
            "Partí de una actividad real de clase, un voluntariado o una tarea familiar. Si organizaste una feria escolar, por ejemplo, podrías haber llevado una lista de materiales, coordinado horarios o respondido preguntas de los asistentes.",
            "Una sección breve para ese ejemplo sería «Hojas de cálculo para registrar materiales, coordinación de horarios y atención al público». Conservá únicamente las tareas que realizaste.",
          ],
        },
        {
          title: "Cómo sacar habilidades de una oferta de trabajo",
          paragraphs: [
            "Lee la vacante y separa tres tipos de información: tareas que vas a realizar, herramientas que piden y condiciones del puesto. Si la oferta menciona preparar reportes, usar Excel y atender proveedores, esas son señales más útiles que copiar adjetivos como dinámico o proactivo.",
            "Elige solo habilidades que realmente puedas sostener con estudios, proyectos o experiencia. No necesitas coincidir con toda la oferta: alcanza con priorizar las capacidades más relevantes y explicar donde las aplicaste.",
          ],
        },
        {
          title: "Combina habilidades técnicas y blandas",
          paragraphs: [
            "Las habilidades técnicas muestran herramientas, conocimientos o procesos concretos. Las habilidades blandas ayudan a completar el perfil, pero deben usarse con criterio. Frases como 'responsable' o 'proactivo' suelen quedar vacías si no están respaldadas por experiencia o contexto.",
            "En general conviene que la parte técnica tenga bastante peso y que las habilidades blandas aparezcan solo cuando realmente aportan valor al tipo de rol.",
          ],
        },
        {
          title: "Dónde poner las habilidades dentro del CV",
          paragraphs: [
            "Puedes usar una sección breve de habilidades para facilitar la lectura, pero las más importantes también deberían aparecer dentro del perfil o la experiencia. Por ejemplo, Excel aporta más cuando explicas que lo usabas para actualizar stock, preparar reportes o controlar pagos.",
            "Ordena primero las habilidades técnicas y específicas del puesto. Después agrega dos o tres habilidades blandas que puedas respaldar con situaciones reales, como coordinación de tareas, atención de reclamos o cumplimiento de procedimientos.",
          ],
        },
        {
          title: "Haz que la sección tenga coherencia con el resto del CV",
          paragraphs: [
            "Si en habilidades dices que manejas cierta herramienta o conocimiento, lo ideal es que esa capacidad también aparezca reflejada en experiencia, proyectos o estudios. Eso hace que el CV resulte más creíble y consistente.",
            "La sección de habilidades no debe vivir aislada. Funciona mejor cuando resume y refuerza lo que ya viene mostrando el resto del documento.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Cuántas habilidades conviene poner?",
          answer:
            "Las necesarias para mostrar ajuste con el puesto sin convertir la sección en una lista interminable. La calidad pesa más que la cantidad.",
        },
        {
          question: "¿Qué habilidades poner en un currículum administrativo?",
          answer:
            "Excel, carga de datos, organización, documentación, reportes, correo, atención telefónica, agenda, planillas y sistemas de gestión si los usaste.",
        },
        {
          question: "¿Qué habilidades poner en un CV sin experiencia?",
          answer:
            "Herramientas digitales, comunicación, organización, aprendizaje rápido, responsabilidad, estudios, cursos, proyectos y habilidades vinculadas al puesto objetivo.",
        },
        {
          question: "¿Puedo poner habilidades blandas?",
          answer:
            "Sí, pero con moderacion y de forma coherente con el resto del CV y el tipo de rol que buscas.",
        },
        {
          question: "¿Cómo adapto las habilidades a una vacante?",
          answer:
            "Identifica tareas, herramientas y requisitos del aviso. Prioriza las habilidades que realmente tienes y muestra en experiencia, estudios o proyectos donde las aplicaste.",
        },
        {
          question: "¿Sirve esta sección si no tengo experiencia?",
          answer:
            "Sí. En perfiles iniciales puede ser una sección clave, sobre todo si va acompanada de cursos, proyectos o estudios.",
        },
      ]}
      relatedLinks={[
        { href: "/blog/habilidades-blandas-para-cv", title: "Habilidades blandas con ejemplos", description: "Explicá cómo resolviste un problema o coordinaste una tarea con otras personas." },
        { href: "/cv-atencion-al-cliente-sin-experiencia", title: "Habilidades para atención al cliente", description: "Elegí ejemplos para mostrador o atención por chat según tu experiencia." },
        {
          href: "/herramientas/generador-habilidades-cv",
          title: "Generador gratuito de habilidades",
          description:
            "Crea una lista por puesto y pasa la selección a tu CV.",
        },
        {
          href: "/curriculum-sin-experiencia",
          title: "CV sin experiencia",
          description:
            "Usa las habilidades para compensar falta de historial laboral.",
        },
        {
          href: "/cv-para-administrativo",
          title: "CV administrativo",
          description:
            "Ejemplo claro de habilidades de oficina, Excel y documentación.",
        },
        {
          href: "/cv-para-operario",
          title: "CV para operario",
          description:
            "Ejemplo de habilidades prácticas para fabrica, deposito y producción.",
        },
        {
          href: "/blog/como-hacer-un-curriculum",
          title: "Cómo hacer un currículum",
          description:
            "Entiende donde encaja esta sección dentro del CV completo.",
        },
        {
          href: "/hacer-cv-con-ia",
          title: "Hacer CV con IA",
          description:
            "Mejora la forma de presentar tus habilidades con redacción asistida.",
        },
      ]}
    />
  );
}
