import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hoja de vida de vigilante sin experiencia en PDF",
  description:
    "Descargá gratis un ejemplo de hoja de vida de vigilante sin experiencia. Adaptá el perfil laboral, la formación y los turnos para tu primer CV de seguridad.",
  path: "/cv-para-seguridad-sin-experiencia",
  keywords: [
    "cv para seguridad sin experiencia",
    "hoja de vida de vigilante sin experiencia",
    "currículum de guardia de seguridad sin experiencia",
    "perfil laboral de vigilante sin experiencia",
  ],
});

export default function CvParaSeguridadSinExperienciaPage() {
  return (
    <MarketingPage
      prioritizeExample
      exampleLinkLabel="Ver hoja de vida completa"
      ctaLabel="Crear mi CV de vigilante"
      path="/cv-para-seguridad-sin-experiencia"
      eyebrow="CV sin experiencia"
      title="Hoja de vida de vigilante de seguridad sin experiencia"
      description="Para tu primer puesto de guardia o vigilante, destacá cómo verificás datos, anotás novedades y avisás al responsable. Copiá un perfil laboral según tu formación o descargá el ejemplo completo."
      samplePdf={{ file: "cv-vigilante-sin-experiencia", label: "Descargar hoja de vida de ejemplo en PDF gratis" }}
      conversionCta={{
        title: "Creá tu propia hoja de vida de vigilante",
        description: "Empezá por tu formación, agregá una actividad que demuestre atención al detalle y revisá la vista previa de tu CV.",
        label: "Crear mi CV de vigilante",
      }}
      intro={[
        "Si el aviso busca un guardia de seguridad o un vigilador, usá ese nombre en el objetivo de tu currículum. En el perfil, contá qué información revisaste y cómo avisaste cuando encontraste un problema.",
        "Si tu práctica fue en una escuela o un evento, indicá el contexto. Registrar asistentes en un voluntariado sirve para mostrar atención al detalle sin atribuirte un empleo en seguridad privada.",
      ]}
      exampleImage={{
        src: "/cv-examples/cv-vigilante-sin-experiencia.svg",
        alt: "Hoja de vida de vigilante sin experiencia con voluntariado en eventos y disponibilidad por turnos",
        caption: "Ejemplo ficticio para un primer puesto de seguridad. El registro de asistentes figura como voluntariado.",
      }}
      benefits={[
        "Un modelo completo de hoja de vida para adaptar.",
        "Dos perfiles laborales según tu formación o voluntariado.",
        "Ejemplos para detallar tareas, cursos y horarios.",
      ]}
      steps={[
        {
          title: "Definí el tipo de seguridad",
          description:
            "Considerá si apuntás a vigilancia física, control de acceso, eventos, seguridad corporativa o vigilancia residencial. Cada contexto tiene requisitos distintos.",
        },
        {
          title: "Resaltá habilidades transferibles",
          description:
            "Atención, responsabilidad, capacidad de observación, comunicación, trabajo en equipo y calma bajo presión son relevantes aunque no tengas experiencia formal.",
        },
        {
          title: "Generá tu CV profesional",
          description:
            "Obtenés un currículum listo para aplicar a posiciones de seguridad inicial.",
        },
      ]}
      sections={[
        {
          title: "Ejemplo de hoja de vida de vigilante sin experiencia",
          exampleRole: "Personal de seguridad",
          paragraphs: [
            "Reemplazá los datos entre corchetes y adaptá las tareas a lo que hiciste. Si no tenés cursos o habilitaciones, omití esas líneas.",
            "[Nombre y apellido] · Vigilante de seguridad · [Ciudad] · [Teléfono] · [Correo]",
            "Perfil laboral: Busco mi primer puesto de vigilancia. En eventos comunitarios colaboré con el registro de asistentes, la orientación del público y la comunicación de novedades.",
            "Voluntariado en eventos · [Organización] · [Fechas]. Revisé la lista de inscriptos, indiqué a cada persona su sala y avisé al coordinador cuando un nombre no figuraba en el registro.",
            "Formación: [Estudios] · [Institución] · [Año o estado actual].",
            "Cursos: [Nombre del curso completado, entidad y fecha]. Habilitación: [Credencial vigente, entidad emisora y vencimiento].",
            "Habilidades: Registro de asistentes, seguimiento de indicaciones y comunicación de novedades.",
            "Disponibilidad: [Días y turnos que podés cubrir].",
          ]
        },
        {
          title: "Qué poner en un CV de seguridad sin experiencia",
          paragraphs: [
            "Si completaste un curso de vigilancia o primeros auxilios, anotá el nombre tal como figura en el certificado, quién lo dictó y cuándo lo terminaste. Indicá por separado las habilitaciones vigentes que tengas.",
            "Para un aviso con turnos rotativos, especificá los horarios que realmente podés cubrir. Por ejemplo, «lunes a viernes de 14 a 22 y sábados de 6 a 14».",
          ],
        },
        {
          title: "Perfil laboral de vigilante sin experiencia para adaptar",
          paragraphs: [
            "Si todavía no hiciste un curso ni un voluntariado, podés usar una actividad de estudio. «Busco mi primer empleo como guardia de seguridad. En el taller escolar registré la entrega de materiales, comprobé las devoluciones y comuniqué faltantes al docente. Puedo cubrir turnos de tarde».",
            "«Busco mi primer puesto de vigilante. Durante [actividad real] comprobé la lista de asistentes, orienté a quienes llegaban y comuniqué las incidencias al responsable. Tengo disponibilidad para [turnos que podés cubrir]».",
            "Si tu antecedente más relevante es un curso, podés empezar así: «Completé [curso] en [institución]. Durante las prácticas aprendí a [tarea concreta]. Busco aplicar esa formación en un puesto inicial de vigilancia».",
          ],
        },
        {
          title: "Habilidades clave para personal de seguridad sin experiencia",
          paragraphs: [
            "Para demostrar capacidad de observación, describí qué revisaste. Por ejemplo, «Detecté inscripciones duplicadas al comparar la planilla con la lista de asistentes».",
            "Para mostrar cómo comunicás novedades, indicá a quién avisaste y por qué medio. Mencioná el uso de radio solo si lo practicaste.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Puedo trabajar en seguridad sin experiencia?",
          answer:
            "Buscá avisos que admitan postulantes sin experiencia y revisá qué formación, habilitaciones y turnos piden antes de postularte.",
        },
        {
          question: "¿Necesito cursos de seguridad para empezar?",
          answer:
            "Revisá el aviso y consultá a la autoridad local correspondiente. Distinguí en tu CV los cursos completados de las habilitaciones vigentes.",
        },
        {
          question: "¿Qué importa más en un CV de seguridad?",
          answer:
            "Destacá el puesto al que apuntás, tu formación y los turnos que podés cubrir. Sumá una actividad concreta en la que hayas seguido indicaciones o comunicado una novedad.",
        },
      ]}
      relatedLinks={[
        { href: "/curriculum-vitae-ejemplo", title: "Más ejemplos completos de CV", description: "Compara modelos con y sin experiencia y adapta sus secciones a tus antecedentes." },
        {
          href: "/cv-para-seguridad",
          title: "CV para seguridad",
          description:
            "Versión general con más detalle si ya tenés algo de experiencia.",
        },
        {
          href: "/cv-para-recepcionista",
          title: "CV para recepcionista",
          description:
            "Perfil similar enfocado en control de acceso y atención.",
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
