import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CV de auxiliar administrativo sin experiencia: ejemplo y perfil",
  description:
    "Adaptá un ejemplo completo de CV de auxiliar administrativo sin experiencia. Incluye perfiles para oficina y logística, tareas en Excel y un proyecto de compras.",
  path: "/cv-para-administrativo-sin-experiencia",
  keywords: [
    "cv para administrativo sin experiencia",
    "currículum administrativo sin experiencia",
    "currículum de auxiliar administrativo sin experiencia",
    "perfil administrativo sin experiencia",
    "ejemplo cv administrativo sin experiencia",
  ],
});

export default function CvParaAdministrativoSinExperienciaPage() {
  return (
    <MarketingPage
      prioritizeExample
      exampleLinkLabel="Ver ejemplo completo de CV"
      ctaLabel="Crear mi CV administrativo"
      path="/cv-para-administrativo-sin-experiencia"
      eyebrow="CV sin experiencia"
      title="CV de auxiliar administrativo sin experiencia"
      description="Usá este ejemplo para mostrar cómo cargaste datos en Excel, ordenaste comprobantes o revisaste importes en un proyecto de clase. Adaptá el perfil a tu primera postulación."
      conversionCta={{
        title: "Armá tu primer CV administrativo",
        description: "Elegí una tarea que hayas practicado, sumá tus estudios y revisá en la vista previa cómo queda tu perfil para la oferta.",
        label: "Crear mi CV administrativo",
      }}
      intro={[
        "Para armar un currículum de auxiliar administrativo sin experiencia, elegí una tarea del aviso que ya hayas practicado. Si piden carga de datos, contá qué registraste, con qué herramienta y cómo verificaste el resultado.",
        "Si fue un ejercicio de clase, usá el título «Proyecto académico» e indicá la institución. Así queda claro dónde aprendiste a trabajar con documentos y planillas.",
      ]}
      exampleImage={{
        src: "/cv-examples/cv-auxiliar-administrativo-sin-experiencia.svg",
        alt: "CV de auxiliar administrativo sin experiencia con un proyecto de registro de compras en Excel",
        caption: "Ejemplo ficticio de primer empleo administrativo. La carga de comprobantes figura como proyecto académico.",
      }}
      benefits={[
        "Modelo completo con un proyecto de compras en Excel.",
        "Perfiles para apoyo de oficina y logística.",
        "Ejemplos de tareas para demostrar tus habilidades.",
      ]}
      steps={[
        {
          title: "Identificá el área administrativa",
          description:
            "Considerá si apuntás a recursos humanos, finanzas, logística, atención al cliente interno o asistencia de dirección. Cada área valora habilidades distintas.",
        },
        {
          title: "Resaltá habilidades transferibles",
          description:
            "Manejo de datos, organización de archivos, Microsoft Office, comunicación escrita, precisión y gestión del tiempo son relevantes sin importar la experiencia previa.",
        },
        {
          title: "Generá tu CV profesional",
          description:
            "Obtenés un currículum listo para aplicar a posiciones administrativas iniciales.",
        },
      ]}
      sections={[
        {
          title: "Ejemplo de CV de auxiliar administrativo sin experiencia",
          exampleRole: "Administrativo/a",
          paragraphs: [
            "Reemplazá los campos entre corchetes. Adaptá el proyecto a una actividad tuya y conservá solo las herramientas que hayas usado.",
            "[Nombre y apellido] · Auxiliar administrativo · [Ciudad] · [Teléfono] · [Correo]",
            "Perfil profesional: Busco mi primer empleo en administración. Durante mis estudios practiqué la carga de datos en Excel, la clasificación de comprobantes y el control de importes.",
            "Proyecto académico de registro de compras · [Institución] · [Fecha]. Cargué fecha, proveedor e importe de cada comprobante en Excel. Filtré las compras por proveedor, calculé el total con SUMA y lo comparé con los documentos del ejercicio.",
            "Formación: [Estudios] · [Institución] · [Año o estado actual].",
            "Habilidades: Filtros y fórmulas de suma en Excel, archivo de documentos por fecha y revisión de datos.",
            "Disponibilidad: [Días y horarios que podés cubrir].",
          ]
        },
        {
          title: "Qué poner en un CV de administrativo sin experiencia",
          paragraphs: [
            "Podés incluir estudios en administración, comercio, contabilidad o carreras afines. También cursos de manejo de herramientas informáticas, gestión documental, atención telefónica y comunicación escrita.",
            "Si realizaste prácticas, trabajos de apoyo en oficinas, o proyectos académicos que involucraron manejo de datos o documentos, presentalos como experiencia relevante.",
          ],
        },
        {
          title: "Perfil profesional de auxiliar administrativo sin experiencia",
          paragraphs: [
            "Para apoyo de oficina: «Busco mi primer puesto administrativo. En un curso de gestión documental organicé archivos por fecha, revisé que cada formulario estuviera completo y redacté correos para solicitar datos faltantes».",
            "Para logística: «Me interesa el registro de pedidos e inventario. En una feria escolar llevé una planilla de entradas y salidas de productos y comparé el saldo con las unidades disponibles al cierre».",
          ],
        },
        {
          title: "Habilidades clave para administrativos sin experiencia",
          paragraphs: [
            "Si usaste Excel, nombrá las funciones que podés explicar en una entrevista. «Filtré facturas por fecha y sumé los importes por proveedor» da más información que «manejo de Office».",
            "Si usaste Hojas de cálculo de Google, nombrá esa herramienta. También podés describir cómo organizaste carpetas compartidas, actualizaste una agenda o redactaste correos.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Puedo trabajar en administración sin experiencia?",
          answer:
            "Sí. Muchas empresas toman perfiles iniciales con buenos estudios, cursos relacionados y habilidades digitales, aunque no tengan experiencia formal.",
        },
        {
          question: "¿Qué habilidades son más importantes para un administrativo?",
          answer:
            "Organización, precisión, manejo de herramientas digitales (especialmente Excel), comunicación escrita y capacidad de mantener confidencialidad.",
        },
        {
          question: "¿Los cursos de administración suman aunque no tenga experiencia?",
          answer:
            "Sí, especialmente si son prácticos y generan habilidades aplicables como Excel avanzado, gestión documental o atención telefónica.",
        },
      ]}
      relatedLinks={[
        { href: "/curriculum-vitae-ejemplo", title: "Más ejemplos completos de CV", description: "Compara modelos con y sin experiencia y adapta sus secciones a tus antecedentes." },
        {
          href: "/cv-para-administrativo",
          title: "CV para administrativo",
          description:
            "Versión general con más detalle si ya tenés algo de experiencia.",
        },
        {
          href: "/cv-para-atencion-al-cliente",
          title: "CV para atención al cliente",
          description:
            "Perfil similar enfocado en comunicación y resolución de consultas.",
        },
        {
          href: "/curriculum-sin-experiencia",
          title: "CV sin experiencia",
          description:
            "Guía general para armar tu primer currículum laboral.",
        },
      ]}
    />
  );
}
