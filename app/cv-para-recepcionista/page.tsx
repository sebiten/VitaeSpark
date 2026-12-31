import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Currículum de recepcionista: ejemplo y tareas por sector",
  description:
    "Adapta un CV completo de recepción de oficina y compara cómo describir turnos en un consultorio, reservas de hotel y atención telefónica.",
  path: "/cv-para-recepcionista",
  keywords: [
    "cv para recepcionista",
    "currículum recepcionista",
    "ejemplo cv recepcionista",
    "habilidades recepcionista currículum",
    "perfil recepcionista cv",
    "cv recepcionista de hotel",
    "currículum vitae de recepcionista",
  ],
});

export default function CvParaRecepcionistaPage() {
  return (
    <MarketingPage
      prioritizeExample
      ctaLabel="Crear mi CV de recepcionista"
      path="/cv-para-recepcionista"
      eyebrow="CV por profesión"
      title="Currículum para recepcionista: perfil, tareas y ejemplos"
      description="Presenta con claridad tu experiencia en agenda, llamadas, turnos, atención al público y soporte administrativo."
      intro={[
        "Un currículum de recepcionista debe permitir entender rápido qué tipo de atención realizaste y qué tareas coordinabas: agenda, llamadas, turnos, correo, documentación, carga de datos o recepción de visitas.",
        "Los ejemplos de esta guía se pueden adaptar a oficinas, consultorios, hoteles, comercios y centros de atención sin mezclar responsabilidades que no forman parte de tu experiencia.",
      ]}
      exampleImage={{
        src: "/cv-examples/cv-recepcionista.png",
        alt: "Ejemplo completo de CV para recepcionista administrativa",
        caption:
          "CV ilustrativo de recepción con agenda, llamadas y soporte administrativo.",
      }}
      conversionCta={{
        title: "Crea tu CV para recepcionista sin empezar de cero",
        description:
          "Escribe tus tareas de recepción, agenda y atención. La IA arma una versión profesional, ordenada y lista para descargar en PDF.",
        label: "Crear mi CV de recepcionista",
      }}
      benefits={[
        "Destaca atención al público, agenda, llamadas y tareas administrativas.",
        "Compara tareas de recepción en oficinas, consultorios y hoteles.",
        "Ayuda a mostrar organización y trato profesional con formato ATS.",
      ]}
      steps={[
        {
          title: "Define el entorno de recepción",
          description:
            "Aclara si fue oficina, consultorio, hotel, comercio, edificio o centro de atención.",
        },
        {
          title: "Describe tareas diarias",
          description:
            "Incluye agenda, llamadas, visitas, documentación, derivaciones y sistemas usados.",
        },
        {
          title: "Descarga tu CV final",
          description:
            "Obtienes una versión profesional para procesos administrativos y de atención.",
        },
      ]}
      sections={[
        {
          title: "Ejemplo completo de CV: recepcionista de oficina",
          exampleRole: "Recepcionista de oficina",
          paragraphs: [
            "Modelo ficticio para adaptar. Reemplaza los campos entre corchetes y conserva solo actividades, formación y habilidades reales. Elimina cualquier sección que no corresponda.",
            "[Nombre y apellido] · Recepcionista de oficina · [Ciudad] · [Teléfono] · [Correo profesional].",
            "Perfil: Recepcionista con experiencia en recepción de visitas, atención telefónica y coordinación de agenda. Manejo de [herramienta] para registrar turnos y comunicar cambios.",
            "Experiencia: Recepcionista · [Organización] · [Mes/año de inicio–mes/año de fin]. Recibí visitas, confirmé citas, derivé llamadas y actualicé la agenda del equipo. Registré mensajes y avisé cambios de horario a las personas involucradas.",
            "Formación: [Estudios realizados] · [Institución] · [Año de finalización o estado actual]. Cursos: [Curso relacionado, entidad y fecha; elimina este campo si no corresponde].",
            "Habilidades: [Calendario utilizado] para agenda; atención telefónica; registro de mensajes; organización de visitas.",
            "Disponibilidad: [Días y horarios reales]. Revisa el contacto y elimina todos los campos pendientes antes de enviar el documento."
          ]
        },
        {
          title: "Qué debe mostrar un CV para recepcionista",
          paragraphs: [
            "Prioriza atención presencial y telefónica, gestión de agenda, recepción de visitas, derivación de consultas, carga de datos y coordinación con otras áreas.",
            "Añade las herramientas que realmente utilizaste: calendarios, software de turnos, planillas, CRM, correo corporativo o sistemas internos.",
          ],
        },
        {
          title: "Ejemplo de perfil profesional para recepcionista",
          paragraphs: [
            "Oficina: 'Recepcionista con experiencia en atención presencial y telefónica, gestión de agenda, documentación y soporte administrativo. Manejo de correo corporativo y planillas'.",
            "Consultorio: 'Recepcionista con experiencia en coordinación de turnos, recepción de pacientes, actualización de agenda y derivación de consultas con trato claro y respetuoso'.",
          ],
        },
        {
          title: "Ejemplos de experiencia para oficina y consultorio",
          paragraphs: [
            "Oficina: 'Gestioné la recepción de visitas, la atención telefónica, el correo, la agenda de reuniones y la actualización de documentación y planillas internas'.",
            "Consultorio: 'Coordiné turnos, recibí pacientes, actualicé la agenda, organicé documentación y derivé consultas al profesional correspondiente'.",
          ],
        },
        {
          title: "Cómo adaptar el contenido a hotelería o comercio",
          paragraphs: [
            "En hotelería conviene describir reservas, ingresos, consultas de huéspedes, coordinación con limpieza y manejo de sistemas de recepción. En comercio, atención presencial, reclamos, cobros simples y derivación de consultas.",
            "Ejemplo para hotel: «Verifiqué las reservas al ingreso de los huéspedes, coordiné la disponibilidad de habitaciones con el equipo de limpieza y registré las solicitudes pendientes para el turno siguiente».",
          ],
        },
        {
          title: "¿Buscas tu primer puesto en recepción?",
          paragraphs: [
            "Si organizaste inscripciones en un curso o recibiste participantes en un evento, describe esa actividad en una sección de proyectos o voluntariado.",
          ],
          link: { href: "/cv-para-recepcionista-sin-experiencia", label: "Ver el modelo de recepcionista sin experiencia" },
        },
      ]}
      faqs={[
        {
          question: "¿Sirve para recepción en consultorios?",
          answer:
            "Sí. Solo conviene adaptar el contenido a turnos, pacientes, agenda médica y documentación si ese fue tu contexto.",
        },
        {
          question: "¿Qué habilidades poner para recepcionista?",
          answer:
            "Suelen sumar organización, comunicación, agenda, atención telefónica, trato cordial, carga de datos y manejo de herramientas administrativas.",
        },
        {
          question: "¿Puedo usarlo si no tengo experiencia?",
          answer:
            "Sí. En ese caso conviene reforzar cursos, herramientas, experiencia de atención al público y habilidades transferibles.",
        },
        {
          question: "¿Qué poner en experiencia de recepcionista?",
          answer:
            "Agenda, llamadas, recepción de visitas, turnos, documentación, carga de datos, derivacion de consultas, correo, planillas y soporte administrativo.",
        },
        {
          question: "¿Cómo hacer un CV para recepcionista sin experiencia?",
          answer:
            "Enfoca cursos, herramientas digitales, atención al público, organización, disponibilidad y ejemplos donde hayas tratado con personas o administrado información.",
        },
        {
          question: "¿Qué debe incluir un currículum recepcionista para consultorio?",
          answer:
            "Debe incluir agenda, turnos, recepción de pacientes o visitas, llamadas, documentación, trato claro, correo, planillas y sistemas usados si corresponde.",
        },
        {
          question: "¿Cómo hacer un currículum para recepcionista?",
          answer:
            "Empieza con un perfil breve, agrega experiencia en agenda, llamadas, recepción de visitas, turnos, documentación, planillas y adapta el contenido al lugar: oficina, consultorio, hotel, comercio o restaurante.",
        },
      ]}
      relatedLinks={[
        { href: "/curriculum-vitae-ejemplo", title: "Más ejemplos completos de CV", description: "Compara modelos con y sin experiencia y adapta sus secciones a tus antecedentes." },
        {
          href: "/blog/que-poner-en-un-curriculum",
          title: "Qué poner en un currículum",
          description: "Comprueba que tu CV tenga todas las secciones necesarias.",
        },
        {
          href: "/cv-para-atencion-al-cliente",
          title: "CV para atención al cliente",
          description: "Complementa la parte de trato con usuarios y resolución de consultas.",
        },
        {
          href: "/cv-para-recepcionista-sin-experiencia",
          title: "CV para recepcionista sin experiencia",
          description: "Útil si estas armando una versión inicial para consultorio, oficina o comercio.",
        },
        {
          href: "/curriculum-sin-experiencia",
          title: "CV sin experiencia",
          description: "Útil si buscas tu primer puesto administrativo o de recepción.",
        },
        {
          href: "/cv-para-cajero",
          title: "CV para cajero",
          description: "Otra opción cercana para perfiles de atención presencial.",
        },
        {
          href: "/cv-para-administrativo",
          title: "CV administrativo",
          description: "Cercano si tu experiencia de recepción incluye archivo, planillas o soporte de oficina.",
        },
        {
          href: "/",
          title: "Crear CV online",
          description: "Arma tu currículum final en una plantilla lista para descargar.",
        },
      ]}
    />
  );
}
