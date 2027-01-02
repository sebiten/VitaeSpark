import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import type { PublicSeoRoute } from "@/lib/seo-routes";

export const metadata = buildMetadata({
  title: "Ejemplos de currículum por puesto y experiencia",
  description: "Elegí un modelo de CV para tu puesto. Copiá ejemplos completos con y sin experiencia y descargá muestras gratis en PDF para atención al cliente, vigilancia y minería.",
  path: "/curriculum-vitae-ejemplo",
  keywords: ["ejemplos de currículum vitae", "currículum completo", "cv con experiencia", "ejemplo cv primer empleo"],
});

const groups = [
  ["Primer empleo", [
    ["Atención al cliente", "/cv-atencion-al-cliente-sin-experiencia"],
    ["Vigilante de seguridad", "/cv-para-seguridad-sin-experiencia"],
    ["Caja", "/cv-para-cajero-sin-experiencia"], ["Ventas", "/cv-para-vendedor-sin-experiencia"],
    ["Recepción", "/cv-para-recepcionista-sin-experiencia"], ["Administración", "/cv-para-administrativo-sin-experiencia"],
    ["Operario de planta", "/cv-para-operario-sin-experiencia"], ["Estudiantes", "/cv-para-estudiantes"],
  ]],
  ["Comercio y oficina", [
    ["Atención al cliente", "/cv-para-atencion-al-cliente"], ["Call center", "/cv-call-center"],
    ["Vendedor", "/cv-para-vendedor"], ["Cajero", "/cv-para-cajero"],
    ["Administrativo", "/cv-para-administrativo"], ["Recepcionista", "/cv-para-recepcionista"],
  ]],
  ["Industria y servicios", [
    ["Ayudante de mina", "/cv-para-mineria"], ["Operario", "/cv-para-operario"],
    ["Limpieza", "/cv-para-limpieza"], ["Repositor", "/cv-para-repositor"], ["Seguridad", "/cv-para-seguridad"],
  ]],
  ["Profesiones", [
    ["Médicos", "/cv-para-medicos"], ["Programadores", "/cv-para-programadores"],
  ]],
] satisfies [string, [string, PublicSeoRoute][]][];

function RoleDirectory() {
  return <nav aria-label="Ejemplos por puesto" className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
    {groups.map(([name, links]) => <div key={name}>
      <h3 className="mb-2 text-lg font-semibold text-white">{name}</h3>
      <ul className="divide-y divide-white/10">{links.map(([role, href]) =>
        <li key={href}><Link href={href} prefetch={false} className="flex min-h-11 items-center justify-between gap-3 py-2 text-[#D8CAFF] hover:underline">
          {role}<span aria-hidden="true">→</span>
        </Link></li>)}</ul>
    </div>)}
  </nav>;
}

export default function CurriculumVitaeEjemploPage() {
  return (
    <MarketingPage
      path="/curriculum-vitae-ejemplo"
      prioritizeExample
      exampleLinkLabel="Buscar mi puesto"
      eyebrow="Modelos completos"
      title="Ejemplos de currículum por puesto, con y sin experiencia"
      description="Elegí el trabajo que buscás o usá los dos currículums completos que aparecen después del listado. Podés copiar el texto y adaptarlo a tu historia."
      intro={[
        "Estos modelos son ficticios: muestran cómo organizar un CV, no antecedentes que debas atribuirte. Reemplaza los campos entre corchetes y conserva únicamente tareas, estudios y herramientas que puedas demostrar.",
        "El primer ejemplo corresponde a administración con experiencia y el segundo a una postulación inicial en atención al cliente. Las muestras son gratuitas. La descarga del PDF personalizado en VitaeSpark tiene un pago único.",
      ]}
      benefits={["Contacto, perfil, antecedentes, formación y habilidades en un mismo ejemplo.", "Una alternativa para quienes todavía no tienen empleo formal.", "Texto editable en el editor que prefieras."]}
      steps={[
        { title: "Elige el caso más cercano", description: "Usa el modelo con experiencia si tus tareas anteriores se relacionan con el aviso; en caso contrario, destaca formación y proyectos relevantes." },
        { title: "Reemplaza cada campo", description: "Completa fechas, instituciones y contacto. Elimina tareas que no realizaste y campos que no correspondan." },
        { title: "Revisa la versión final", description: "Comprueba el teléfono, la ortografía y la lectura del documento en el celular antes de enviarlo." },
      ]}
      sections={[
        {
          title: "Modelos de CV por puesto",
          paragraphs: ["Si buscás tu primer trabajo, empezá por los ejemplos con estudios y actividades. Si ya trabajaste en el rubro, mirá cómo describir tus tareas y herramientas."],
          content: <RoleDirectory />,
        },
        {
          title: "Ejemplo completo de CV con experiencia administrativa",
          paragraphs: [
            "[Nombre y apellido] · Auxiliar administrativo · [Ciudad] · [Teléfono] · [Correo profesional].",
            "Perfil: Auxiliar administrativo con experiencia en registro de comprobantes, organización de documentación y seguimiento de consultas de proveedores. Manejo de [herramientas que utilizas] para actualizar registros y controlar pendientes.",
            "Experiencia: Auxiliar administrativo · [Empresa] · [Mes/año de inicio–mes/año de fin]. Registré facturas y comprobantes; actualicé planillas de vencimientos; archivé documentación y derivé consultas de proveedores al área responsable.",
            "Formación: [Título o estudios] · [Institución] · [Año o estado actual]. Cursos: [Curso relacionado, institución y año; elimina este campo si no corresponde].",
            "Habilidades: [Herramienta] para registrar y filtrar datos; organización de archivos; seguimiento por correo de consultas y documentación. Incluye solo las aplicaciones que puedas explicar en una entrevista.",
            "Disponibilidad: [Días y horarios reales]. Si el aviso solicita una modalidad presencial, indica tu ciudad sin publicar el domicilio completo.",
          ],
        },
        {
          title: "Ejemplo completo de CV sin experiencia laboral",
          paragraphs: [
            "[Nombre y apellido] · Postulación a atención al cliente · [Ciudad] · [Teléfono] · [Correo profesional].",
            "Perfil: [Estudiante o egresado de formación real] interesado en atención al cliente. En [proyecto, voluntariado o actividad real] participé en la recepción de consultas y organización de materiales. Disponibilidad [horarios reales].",
            "Formación: [Estudios] · [Institución] · [En curso o año de finalización]. Curso relacionado: [Nombre, institución y año, únicamente si lo realizaste].",
            "Proyecto o actividad: [Nombre de actividad escolar, comunitaria o personal] · [Organización o contexto] · [Fechas]. Colaboré en [tarea real], organicé [materiales o información] y comuniqué [indicaciones o respuestas] a [participantes]. No presentes esta sección como empleo si no lo fue.",
            "Habilidades: [Herramienta] utilizada para [aplicación concreta]; comunicación con participantes durante [actividad]; organización de [materiales o registros]. Si no realizaste el proyecto del ejemplo, reemplázalo por una práctica real o elimina esa sección.",
            "Idiomas: [Idioma y nivel que puedes demostrar, si corresponde]. Disponibilidad: [Días, horarios y fecha posible de incorporación].",
          ],
        },
        {
          title: "Cómo adaptar estos modelos al aviso",
          paragraphs: [
            "Subraya las tareas que pide el empleador y busca cuáles aparecen en tu recorrido. Si solicita control de documentación, describe qué documentos organizaste y con qué herramienta; no agregues experiencia de caja si nunca cobraste.",
            "Ubica los antecedentes más relevantes al principio. Antes de exportar, busca corchetes y elimina todos los campos pendientes. Abre el PDF y comprueba que puedas seleccionar el texto.",
          ],
        },
      ]}
      faqs={[
        { question: "¿Puedo copiar estos ejemplos?", answer: "Sí. Puedes copiar la estructura y adaptarla con tus antecedentes reales. No copies tareas, cursos ni habilidades que no tengas." },
        { question: "¿Qué pongo si no tengo experiencia ni proyectos?", answer: "Incluye formación, cursos realizados, herramientas que hayas practicado y disponibilidad. No necesitas inventar un proyecto para completar una sección." },
        { question: "¿Copiar el ejemplo incluye una descarga gratuita?", answer: "Los textos de esta página son de consulta libre. Puedes usarlos en tu editor; la descarga del PDF generado en VitaeSpark requiere un pago único." },
      ]}
      relatedLinks={[
        { href: "/glosario/que-es-curriculum-vitae", title: "Qué es un currículum y qué incluye", description: "Conocé las partes del documento antes de completar tu primera versión." },
        { href: "/glosario/como-escribir-perfil-profesional", title: "Cómo escribir tu perfil profesional", description: "Elegí una tarea y una herramienta para redactar el primer párrafo." },
        { href: "/blog/ejemplo-de-curriculum-vitae", title: "Un CV explicado: antes y después", description: "Descubre por qué cambia cada frase en una postulación administrativa." },
        { href: "/cv-para-cajero", title: "Ejemplo de CV para cajero", description: "Consulta un modelo con cobros, arqueo y atención al público." },
        { href: "/modelo-de-curriculum-vitae", title: "Estructura para completar", description: "Organiza tus propios datos con un modelo de referencia." },
      ]}
    />
  );
}
