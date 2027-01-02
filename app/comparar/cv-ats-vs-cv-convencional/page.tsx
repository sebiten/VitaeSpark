import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CV ATS vs. CV tradicional con ejemplos comparados",
  description:
    "Compará un CV ATS y uno convencional con los mismos datos. Mirá los ejemplos de una y dos columnas y elegí el formato para un portal de empleo o un envío por correo.",
  path: "/comparar/cv-ats-vs-cv-convencional",
  keywords: [
    "cv ats vs cv convencional",
    "currículum ats vs tradicional",
    "formato ats currículum",
    "pasar filtros ats",
  ],
});

const differences = [
  ["Formato", "Una columna con cada fecha junto al puesto.", "Dos columnas con habilidades y estudios en un lateral."],
  ["Cuándo usarlo", "Si el portal completa campos al subir tu CV.", "Si lo enviás por correo y el diseño se lee bien en el celular."],
  ["Qué revisar", "Que el portal importe bien empresa, cargo y fechas.", "Que al copiar el texto no se mezclen las columnas."],
];

function ResumeExample({ ats }: { ats: boolean }) {
  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <figcaption className="text-sm font-medium text-[#C4B5FD]">
        {ats ? "CV ATS · Una columna" : "CV convencional · Dos columnas"}
      </figcaption>
      <div className="flex-1 rounded-xl bg-[#F4F4F1] p-4 text-[13px] leading-5 text-[#17212b]">
        <div className="border-b-2 border-[#305d7c] pb-3">
          <p className="text-xl font-bold tracking-tight">Ana Ríos</p>
          <p className="font-medium text-[#305d7c]">Recepcionista</p>
          <p className="mt-1">Córdoba · ana@example.com</p>
        </div>
        <div className={ats ? "space-y-4 pt-4" : "grid grid-cols-[40%_1fr] gap-3 pt-4 [overflow-wrap:anywhere]"}>
          <div className={ats ? "" : "border-r border-[#305d7c]/25 pr-2"}>
            <p className="font-bold text-[#305d7c]">Habilidades</p>
            <p>Agenda de turnos, Excel y atención telefónica.</p>
            <p className="mt-3 font-bold text-[#305d7c]">Formación</p>
            <p>Bachiller en Economía · Colegio Central · 2022</p>
          </div>
          <div>
            <p className="font-bold text-[#305d7c]">Experiencia laboral</p>
            <p className="font-semibold">Recepcionista · Clínica Sur</p>
            <p>Mar 2023 – Abr 2025</p>
            <p className="mt-1">Coordiné turnos por teléfono y confirmé citas por correo. Registré los cambios de horario en Excel.</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

function FormatComparison() {
  return (
    <>
      <table className="w-full table-fixed text-left text-sm leading-6 text-white/75">
        <caption className="sr-only">Diferencias entre los dos ejemplos de CV</caption>
        <thead className="text-[#C4B5FD]">
          <tr>
            <th scope="col" className="w-1/4 py-3 pr-2">Aspecto</th>
            <th scope="col" className="px-2">CV ATS</th>
            <th scope="col" className="pl-2">CV convencional</th>
          </tr>
        </thead>
        <tbody>
          {differences.map(([aspect, ats, conventional]) => (
            <tr key={aspect} className="border-t border-white/10 align-top">
              <th scope="row" className="py-3 pr-2 font-medium text-white">{aspect}</th>
              <td className="px-2 py-3">{ats}</td>
              <td className="py-3 pl-2">{conventional}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <ResumeExample ats />
        <ResumeExample ats={false} />
      </div>
      <p className="text-[1.03rem] leading-8 text-white/70">
        Probá con tu PDF. Copiá el texto en un editor y buscá el puesto. En el ejemplo, «Recepcionista» debería quedar junto a «Clínica Sur» y las fechas. Si se intercala la lista de habilidades, probá una sola columna. Esta prueba orienta, pero cada portal puede leer el archivo de forma distinta.
      </p>
    </>
  );
}

export default function CvAtsVsConvencionalPage() {
  return (
    <MarketingPage
      path="/comparar/cv-ats-vs-cv-convencional"
      prioritizeExample
      exampleLinkLabel="Ver los dos formatos"
      ctaLabel="Crear mi CV"
      eyebrow="Comparación"
      title="CV ATS vs. CV convencional: qué formato elegir"
      description="¿Una o dos columnas? Compará el mismo currículum en ambos formatos. Si un portal importa tus datos, empezá con una columna y verificá qué hizo con las fechas y el puesto."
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
          title: "Leé las instrucciones del aviso",
          description: "Si piden un formato de archivo específico, usalo. El diseño se elige después.",
        },
        {
          title: "Probá el orden de lectura",
          description: "Copiá el texto en un editor. Fijate si los datos del lateral interrumpen una experiencia.",
        },
        {
          title: "Revisá la importación",
          description: "Compará los campos completados por el portal con el archivo original y corregí las diferencias.",
        },
      ]}
      sections={[
        {
          title: "CV ATS y convencional con la misma experiencia",
          paragraphs: [
            "Estos dos ejemplos ficticios de una recepcionista muestran los mismos datos. Fijate dónde quedan las habilidades y los estudios al pasar de una columna a dos.",
          ],
          content: <FormatComparison />,
          link: { href: "/herramientas/analizador-cv", label: "Comprobar cómo se lee mi PDF gratis" },
        },
        {
          title: "Cómo detectar si se mezclan las columnas de tu CV",
          paragraphs: [
            "Tomá el empleo de Ana en el ejemplo. Una lectura ordenada sería «Recepcionista · Clínica Sur · Mar 2023 – Abr 2025 · Coordiné turnos por teléfono».",
            "Si al copiar el contenido aparece «Recepcionista · Bachiller en Economía · Clínica Sur · 2022», la formación se intercaló con el trabajo. Probá mover los estudios debajo de la experiencia, exportá otra vez y repetí la prueba.",
            "La prueba con texto puede revelar un problema de orden. La comprobación más útil es revisar qué cargo, empresa y período importó el portal donde vas a postularte.",
          ],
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
            "Un CV convencional puede tener una o varias columnas. En el ejemplo, el lateral permite ubicar las habilidades de un vistazo. Si al abrir el archivo en el celular tenés que ampliar la página para leerlas, conviene darles más espacio.",
            "Podés usar color en ambos formatos. Escribí siempre el teléfono y el correo como texto, incluso si también usás íconos.",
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
        { href: "/comparar/cv-harvard-vs-cv-tradicional", title: "CV Harvard o tradicional", description: "Compará la organización de las secciones en dos diseños concretos." },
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
