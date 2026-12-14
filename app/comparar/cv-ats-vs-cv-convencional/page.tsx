import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CV ATS vs. convencional: diferencias y ejemplo",
  description:
    "Compará la misma experiencia en dos formatos de CV. Elegí según el canal de envío y comprobá si el texto de tu PDF conserva el orden de lectura.",
  path: "/comparar/cv-ats-vs-cv-convencional",
  keywords: [
    "cv ats vs cv convencional",
    "currículum ats vs tradicional",
    "formato ats currículum",
    "pasar filtros ats",
  ],
});

export default function CvAtsVsConvencionalPage() {
  return (
    <MarketingPage
      path="/comparar/cv-ats-vs-cv-convencional"
      prioritizeExample
      exampleLinkLabel="Ver los dos formatos"
      ctaLabel="Crear mi CV"
      eyebrow="Comparación"
      title="CV ATS vs. convencional: qué formato elegir"
      description="Si el portal completa tus datos al subir el CV, usá secciones claras y revisá los campos importados. Si lo enviás por correo, priorizá que se vean el puesto, la empresa y las fechas de un vistazo."
      intro={[
        "Un ATS es un sistema que ayuda a gestionar postulaciones. Un CV convencional también puede funcionar en esos sistemas si los datos de cada empleo se leen juntos y el texto se puede seleccionar.",
        "Ningún formato garantiza avanzar. La ventaja de una estructura clara es que reduce errores de lectura y facilita la revisión posterior por parte de una persona.",
      ]}
      conversionCta={{
        title: "Probá cómo se lee tu experiencia",
        description: "Cargá tu último puesto y revisá en la vista previa si la empresa, las fechas y las tareas se entienden juntas. El PDF final se paga una sola vez.",
        label: "Crear mi CV",
      }}
      benefits={[
        "Compará dos formas de presentar el mismo trabajo.",
        "Revisá si las fechas quedan junto al puesto correcto.",
        "Elegí el archivo que acepta la oferta.",
      ]}
      steps={[
        {
          title: "Identificá las palabras clave del puesto",
          description:
            "Revisá la oferta laboral y extraé las habilidades, herramientas y términos que aparecen. Esos conceptos deben estar en tu CV de forma natural.",
        },
        {
          title: "Usá títulos de sección estándar",
          description:
            "El ATS espera encontrar secciones como 'Experiencia Laboral', 'Educación', 'Habilidades'. Evitá títulos creativos o informales que el sistema no pueda interpretar.",
        },
        {
          title: "Descargá en formato compatible",
          description:
            "VitaeSpark genera PDFs optimizados para lectura ATS. Descargá tu CV y verificá que se lea correctamente antes de enviarlo.",
        },
      ]}
      sections={[
        {
          title: "Ejemplo de CV ATS y convencional con la misma experiencia",
          paragraphs: [
            "Ejemplo ficticio de recepción. En ambos casos, la persona hizo el mismo trabajo. Lo que cambia es dónde aparecen las fechas y cómo se identifica la sección.",
            "Convencional en dos columnas. A la izquierda figura «Marzo 2023 – Abril 2025». A la derecha, bajo «Mi recorrido», se lee «Recepcionista · Clínica Sur. Coordiné turnos por teléfono y confirmé citas por correo».",
            "Versión para ATS en una columna. Experiencia laboral → Recepcionista · Clínica Sur · Marzo 2023 – Abril 2025. Coordiné turnos por teléfono y confirmé citas por correo.",
            "Prueba rápida: copiá todo el texto del PDF en un editor de texto sin formato. Si las fechas de varios empleos aparecen juntas, mové cada fecha al lado de su puesto y volvé a probar. Esta comprobación orienta, pero no reproduce todos los sistemas.",
          ],
          link: { href: "/blog/como-hacer-un-cv-ats", label: "Revisar el resto de las secciones del CV" },
        },
        {
          title: "Qué es un CV preparado para ATS",
          paragraphs: [
            "Un CV preparado para ATS usa secciones reconocibles y texto legible para facilitar la extracción de información. Revisa que cargos, fechas y contacto conserven su orden; ningún formato evita todos los posibles errores de lectura.",
            "El objetivo es presentar tus antecedentes de forma clara. La evaluación depende de la experiencia requerida y del proceso de cada empresa, no solo del formato del documento.",
          ],
        },
        {
          title: "Qué es un CV convencional",
          paragraphs: [
            "Un CV convencional no está diseñado pensando en sistemas automatizados. Puede tener formato libre, elementos visuales, tablas, columnas múltiples o títulos de sección personalizados que una persona entendería bien pero un ATS no podría clasificar correctamente.",
            "Esto no significa que sea peor: puede ser más creativo y visualmente atractivo. El problema es que depende del tipo de proceso y de si el reclutador usa o no sistemas de cribado automático.",
          ],
        },
        {
          title: "Diferencias clave entre ambos formatos",
          paragraphs: [
            "Estructura: un CV orientado a ATS usa títulos de sección estándar y un orden predecible. El convencional permite más libertad.",
            "Diseño: podés usar color y jerarquías en ambos. Si el teléfono o el correo solo aparecen dentro de una imagen, escribilos también como texto.",
            "Vocabulario: si la búsqueda pide manejo de agenda y lo hiciste, indicá qué herramienta usaste y para qué. Ese dato es útil en ambos formatos.",
          ],
        },
        {
          title: "Cuál conviene según tu situación",
          paragraphs: [
            "Seguí primero las instrucciones del aviso. Si pide DOCX, enviá ese formato. Si acepta PDF y querés conservar el diseño, verificá que el texto se pueda seleccionar y que se lea bien en el celular.",
            "Si el portal extrae datos, revisá los campos antes de enviar. Corregí los cargos y fechas que se hayan importado mal.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Un CV ATS parece aburrido visualmente?",
          answer:
            "No necesariamente. VitaeSpark diseña plantillas ATS que mantienen una buena presentación visual sin sacrificar la compatibilidad con los sistemas de seguimiento.",
        },
        {
          question: "¿Tengo que eliminar todo diseño para que funcione en ATS?",
          answer:
            "No. Un diseño limpio y profesional es compatible con ATS. Lo que hay que evitar son elementos como tablas complejas, imágenes o columnas múltiples que el software no pueda interpretar.",
        },
        {
          question: "¿Las palabras clave son lo mismo que 'llenar' el CV de términos?",
          answer:
            "No. Las palabras clave deben aparecer de forma natural y representar habilidades o experiencia real. Forzarlas sin contexto hace que el CV pierda claridad y credibilidad.",
        },
        {
          question: "¿Puedo usar el mismo CV para procesos con y sin ATS?",
          answer:
            "Sí. Un CV bien estructurado para ATS también funciona en procesos convencionales. La clave es mantener siempre la claridad y estructura estándar.",
        },
      ]}
      relatedLinks={[
        {
          href: "/curriculum-ats",
          title: "Currículum ATS",
          description:
            "Guía completa para preparar tu CV paso a paso para sistemas ATS.",
        },
        {
          href: "/",
          title: "Crear CV Online",
          description:
            "Construí tu CV con estructura ATS automática y descarga en PDF.",
        },
        {
          href: "/plantillas-curriculum",
          title: "Plantillas de CV",
          description:
            "7 plantillas profesionales con estructuras claras y compatibles con ATS.",
        },
        {
          href: "/blog/como-hacer-un-cv-ats",
          title: "Guía CV ATS",
          description:
            "Aprendé los conceptos básicos para que tu CV pase filtros automáticos.",
        },
      ]}
    />
  );
}
