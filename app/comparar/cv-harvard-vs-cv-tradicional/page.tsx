import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CV Harvard o tradicional: ejemplos y cuál elegir",
  description:
    "Compará el mismo perfil administrativo en un currículum Harvard y en uno tradicional. Mirá los dos ejemplos y elegí la estructura para tu próxima postulación.",
  path: "/comparar/cv-harvard-vs-cv-tradicional",
  keywords: [
    "cv harvard vs cv tradicional",
    "formato harvard currículum",
    "currículum tradicional vs moderno",
    "mejor formato cv",
  ],
  image: "/social/cv-harvard-vs-tradicional-og.png",
  imageAlt:
    "Comparación visual entre un CV Harvard y un currículum tradicional",
  socialTitle: "CV Harvard o tradicional: ¿cuál te conviene?",
  socialDescription:
    "Compará estructura, lectura y presentación antes de elegir el formato de tu próximo CV.",
});

export default function CvHarvardVsTradicionalPage() {
  return (
    <MarketingPage
      prioritizeExample
      exampleLinkLabel="Comparar los ejemplos en texto"
      path="/comparar/cv-harvard-vs-cv-tradicional"
      eyebrow="Comparación"
      title="CV Harvard o tradicional: ejemplos y cuál elegir"
      description="Una auxiliar administrativa tiene que postularse con los mismos estudios y la misma experiencia. Así cambia lo primero que lee el reclutador según cómo ordene su CV."
      exampleImage={{
        src: "/cv-examples/cv-harvard-y-tradicional.webp",
        alt: "Dos CV de Lucía Pérez. El Harvard abre con su experiencia en facturación y el tradicional, con su perfil de estudiante de Administración.",
        caption: "La misma candidata, con la experiencia o el perfil en primer lugar.",
      }}
      intro={[
        "El formato Harvard es uno de los más reconocidos a nivel mundial para presentar trayectoria profesional. Su estructura clara y jerárquica lo hace fácil de leer tanto para personas como para sistemas automatizados. El CV tradicional, en cambio, tiene variantes muy diversas y no siempre garantiza la misma legibilidad.",
        "La diferencia entre ambos formatos no es solo visual: afecta cómo un reclutador interpreta tu experiencia, qué peso da a cada sección y qué tan rápido puede encontrar la información que busca.",
      ]}
      conversionCta={{
        title: "Mira tu experiencia en una plantilla Harvard",
        description:
          "Carga tus datos, revisa el CV completo antes de pagar y compara la estructura con otras plantillas disponibles.",
        label: "Crear mi CV Harvard",
      }}
      benefits={[
        "Estructura clara que facilita la lectura rápida por parte de recruiters.",
        "Mejor compatibilidad con sistemas ATS por su formato estandarizado.",
        "Proyección de seriedad y orden profesional en procesos formales.",
        "Facilita la comparación entre candidatos en etapas iniciales.",
      ]}
      steps={[
        {
          title: "Evaluá tu industria y nivel de formalidad",
          description:
            "Si buscás empleo en consultoría, finanzas, derecho o académico, Harvard suele ser la opción más segura. Para industrias creativas o startups, evaluá si el perfil lo permite.",
        },
        {
          title: "Analizá tu nivel de experiencia",
          description:
            "Harvard funciona bien con trayectorias extensas y bien definidas. Si recién arrancás, un formato más moderno podría ayudarte a compensar la falta de experiencia.",
        },
        {
          title: "Testeá ambos formatos con tu contenido real",
          description:
            "En VitaeSpark podés ver cómo queda tu información en ambas estructuras antes de decidir. Cargá tus datos y compará.",
        },
      ]}
      sections={[
        {
          title: "Un mismo perfil en formato Harvard y tradicional",
          paragraphs: [
            "Ejemplo ficticio. Lucía es auxiliar administrativa, cursa una tecnicatura y tiene experiencia en facturación. En las dos versiones conserva los mismos antecedentes.",
            "Formato Harvard, con la experiencia primero. Lucía Pérez · Auxiliar administrativa. Experiencia: Distribuidora Sur, 2024–2026. Registré facturas de proveedores en Excel y concilié pagos semanales. Formación: Tecnicatura en Administración, en curso.",
            "Formato tradicional, con un perfil inicial. Lucía Pérez · Auxiliar administrativa. Perfil: estudiante de la Tecnicatura en Administración con experiencia en facturación de proveedores, conciliaciones semanales y Excel. Experiencia: Distribuidora Sur, 2024–2026.",
            "Si el aviso pide experiencia en facturación, la primera versión permite encontrar enseguida la tarea y las fechas. Si pide estudiantes de Administración, la segunda pone ese requisito en la primera línea.",
          ],
          link: { href: "/plantilla-harvard", label: "Ver la plantilla Harvard para mi currículum" },
        },
        {
          title: "Qué es el formato Harvard para CV",
          paragraphs: [
            "El formato Harvard de currículum se caracteriza por una estructura cronológica inversa: la experiencia más reciente aparece primero, con títulos claros, fechas en orden descendente y secciones bien delimitadas. Busca transmitir orden, jerarquía y profesionalismo sin elementos decorativos.",
            "Este formato nació en el ámbito académico y corporativo, y se consolidó como estándar en procesos de selección formales. Su diseño limpio facilita que un reclutador escanee el documento en segundos y encuentre lo que busca.",
          ],
        },
        {
          title: "Qué es un CV tradicional",
          paragraphs: [
            "Un CV tradicional puede referirse a cualquier formato que no siga reglas estandarizadas tan estrictas. Incluye estructuras cronológicas simples, sin diseño visual, a veces con secciones informales o poco definidas.",
            "La ventaja es la flexibilidad; la desventaja es que la legibilidad depende completamente de quién lo escribió. No hay garantías de que un reclutador pueda encontrar la información clave rápidamente.",
          ],
        },
        {
          title: "Comparación directa: Harvard vs Tradicional",
          paragraphs: [
            "En una estructura sobria, la experiencia, la formación y las habilidades se distinguen con encabezados claros. El orden puede variar según el puesto y la trayectoria; no existe una secuencia única que garantice una mejor evaluación.",
            "El formato tradicional puede variar enormemente de un candidato a otro, lo cual puede funcionar bien si el contenido es fuerte, pero puede jugar en contra si la estructura confunde más de lo que ayuda.",
          ],
        },
        {
          title: "Cuál elegir según tu situación",
          paragraphs: [
            "Para perfiles senior en industrias formales, Harvard gana por claridad y proyección de autoridad. Para candidatos con poca experiencia o industrias creativas, un formato más moderno puede ser más adecuado si la presentación visual suma.",
            "Lo más importante es que el formato que elijas no sacrifique legibilidad. Si tenés dudas, Harvard es la opción más segura para la mayoría de los casos en el mercado argentino.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿El CV Harvard es compatible con sistemas ATS?",
          answer:
            "Sí. Su estructura estandarizada, sin elementos gráficos ni columnas complejas, lo hace muy compatible con sistemas ATS. Es uno de los formatos más seguros para pasar filtros automáticos.",
        },
        {
          question: "¿Puedo usar el formato Harvard si no tengo experiencia?",
          answer:
            "Sí, pero necesitas compensar la falta de experiencia con un perfil profesional bien redactado y una sección de educación o logros que cubra el espacio. Harvard funciona para todos los niveles, solo hay que saber como estructurar el contenido.",
        },
        {
          question: "¿Cuál formato prefieren los reclutadores en Argentina?",
          answer:
            "En industrias corporativas y formales (banca, consultoria, derecho, tecnologia empresarial), Harvard suele ser bien recibido. En industrias creativas o startups, hay más apertura a formatos modernos. Depende del sector.",
        },
        {
          question: "¿El CV tradicional es menos profesional?",
          answer:
            "No necesariamente. Un CV tradicional bien redactado puede ser igual de efectivo. El problema es que sin una estructura estandarizada, depende más de la habilidad de quien lo escribe y puede variar mucho en calidad.",
        },
      ]}
      relatedLinks={[
        {
          href: "/plantilla-harvard",
          title: "Plantilla Harvard",
          description:
            "Descargá la plantilla Harvard optimizada para procesos formales.",
        },
        {
          href: "/curriculum-ats",
          title: "CV ATS",
          description:
            "Aprendé a preparar tu currículum para pasar filtros automáticos.",
        },
        {
          href: "/cv-profesional",
          title: "CV Profesional",
          description:
            "Guía para crear un currículum que destaque por contenido y formato.",
        },
        {
          href: "/",
          title: "Crear CV Online",
          description:
            "Construí tu currículum paso a paso con ayuda de inteligencia artificial.",
        },
      ]}
    />
  );
}
