import { BlogArticlePage } from "@/components/seo/BlogArticlePage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cómo adaptar tu CV a una vacante con un ejemplo",
  description:
    "Compará tu currículum con un aviso de empleo y ajustá el perfil y las habilidades. Mirá el antes y después de una postulación administrativa.",
  path: "/blog/como-adaptar-tu-cv-a-una-vacante",
  keywords: [
    "como adaptar tu cv a una vacante",
    "adaptar currículum a una oferta",
    "personalizar cv para trabajo",
    "ajustar cv a vacante",
  ],
  type: "article",
});

export default function ComoAdaptarTuCvAUnaVacantePage() {
  return (
    <BlogArticlePage
      path="/blog/como-adaptar-tu-cv-a-una-vacante"
      datePublished="2025-04-12"
      dateModified="2027-01-02"
      title="Cómo adaptar tu CV a una vacante sin rehacerlo por completo"
      description="Aprendé a elegir qué tareas, herramientas y palabras del aviso conviene destacar en tu perfil. Incluye un ejemplo de antes y después."
      intro="Guardá una copia de tu currículum y elegí dos tareas centrales de la oferta. Buscá cuándo hiciste algo parecido y escribí primero la que mejor puedas explicar en una entrevista."
      sections={[
        {
          title: "Ejemplo de adaptación a una vacante de auxiliar administrativo",
          paragraphs: [
            "El aviso pide atención a proveedores, registro de facturas en Excel y manejo de SAP. En tu CV figura «Tareas generales de oficina».",
            "Antes de editar, anotá con qué herramientas trabajabas y qué hacías cuando recibías una factura. Si usabas Excel y correo, podés escribir «Registré facturas en Excel y respondí por correo las consultas de proveedores sobre documentación pendiente».",
            "Si nunca usaste SAP, omitilo. Para esa misma oferta podrías destacar en habilidades «Registro de facturas, Excel y atención a proveedores» y dejar otras tareas de oficina para el final.",
          ],
        },
        {
          title: "Cómo ordenar la experiencia sin cambiar el cargo",
          paragraphs: [
            "Si tu último puesto fue de recepcionista, conservá ese cargo y sus fechas. Para la oferta administrativa empezá por el registro de facturas y las consultas de proveedores. Después mencioná la recepción de visitas.",
            "Si más tarde te postulás a una clínica, usá otra copia. En esa versión pueden ir primero la agenda de turnos y la atención telefónica a pacientes, siempre que hayan sido parte de tu trabajo.",
          ],
        },
        {
          title: "Cómo ajustar el perfil profesional",
          paragraphs: [
            "Para el mismo ejemplo, un perfil breve sería «Recepcionista con experiencia en registro de facturas en Excel y atención a proveedores. Busco un puesto de auxiliar administrativo para trabajar con documentación de compras».",
            "Volvé a leer el aviso y ubicá en tu experiencia una tarea que respalde cada afirmación del perfil. Si solo conocés una herramienta por un curso, explicá en formación qué ejercicio resolviste con ella.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Debo cambiar el CV para cada postulación?",
          answer:
            "Podés reutilizar el CV si las tareas coinciden. Cambiá el orden de los ejemplos cuando cambien las prioridades de la oferta.",
        },
        {
          question: "¿Esto ayuda también para ATS?",
          answer:
            "Usar los términos del aviso cuando describen tus tareas facilita identificarlas en el texto. Cada proceso de selección es distinto y no hay garantía de pasar un filtro.",
        },
        {
          question: "¿Puedo adaptarlo rápido si ya tengo una buena base?",
          answer:
            "Sí. Cuando el CV base esta bien armado, los cambios necesarios suelen ser mucho más simples.",
        },
      ]}
      relatedLinks={[
        { href: "/herramientas/analizador-cv", title: "Compará tu PDF con una vacante", description: "Pegá el aviso para revisar coincidencias y detectar qué información falta en tu CV." },
        {
          href: "/curriculum-ats",
          title: "Currículum ATS",
          description: "Entiende por que la relevancia importa tanto también en filtros automatizados.",
        },
        {
          href: "/blog/como-hacer-un-cv-para-trabajo",
          title: "Cómo hacer un CV para trabajo",
          description: "Primero arma una base fuerte y luego adaptala mejor.",
        },
        {
          href: "/",
          title: "Crear CV online",
          description: "Haz estos ajustes dentro de un flujo pensado para iterar rápido.",
        },
      ]}
    />
  );
}
