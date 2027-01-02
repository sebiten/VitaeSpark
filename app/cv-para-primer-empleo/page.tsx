import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CV para Primer Empleo: Ejemplo sin Experiencia",
  description:
    "Aprende como armar un CV para primer empleo sin experiencia con perfil, estudios, cursos, proyectos, habilidades y ejemplo listo.",
  path: "/cv-para-primer-empleo",
  keywords: [
    "cv para primer empleo",
    "currículum para primer empleo",
    "primer empleo cv",
    "primer trabajo currículum",
    "cv primer trabajo",
  ],
});

export default function CvParaPrimerEmpleoPage() {
  return (
    <MarketingPage
      path="/cv-para-primer-empleo"
      eyebrow="Primer empleo"
      title="CV para primer empleo: ejemplo sin experiencia laboral"
      description="Si estas por buscar tu primer trabajo, arma un CV claro con perfil, estudios, cursos, proyectos, habilidades y una estructura profesional."
      intro={[
        "Un CV para primer empleo no necesita inventar experiencia. Lo que necesita es mostrar bien formación, herramientas, actitud, proyectos y cualquier señal de que puedes aprender rápido y aportar valor.",
        "Muchas veces el problema no es la falta de experiencia, sino no saber como traducir estudios, actividades o prácticas en una presentación profesional que tenga sentido para el reclutador.",
      ]}
      exampleImage={{
        src: "/cv-examples/cv-primer-empleo.png",
        alt: "Referencia visual de un CV inicial con actividades escolares y comunitarias",
        caption: "Referencia visual general de primer empleo. El modelo en texto de esta página está adaptado al puesto; identifica proyectos y voluntariado como actividades, sin presentarlos como empleos."
      }}
      benefits={[
        "Te ayuda a destacar potencial sin exagerar experiencia.",
        "Ordena estudios, cursos y proyectos en un formato profesional.",
        "Sirve para pasantías, prácticas y primeros trabajos formales.",
      ]}
      steps={[
        {
          title: "Define el tipo de empleo al que apuntas",
          description:
            "Eso te permite elegir mejor que habilidades y contenidos destacar.",
        },
        {
          title: "Refuerza lo que ya tienes",
          description:
            "Cursos, prácticas, voluntariados y proyectos pueden pesar mucho al inicio.",
        },
        {
          title: "Convierte eso en un CV claro",
          description:
            "La estructura final debe transmitir orden, potencial y direccion profesional.",
        },
      ]}
      sections={[
        {
          title: "Ejemplo completo de CV: asistente de comercio — primer empleo",
          exampleRole: "Asistente de comercio",
          paragraphs: [
            "Modelo ficticio para adaptar. Reemplaza los campos entre corchetes y conserva solo actividades, formación y habilidades reales. Elimina cualquier sección que no corresponda.",
            "[Nombre y apellido] · Asistente de comercio — primer empleo · [Ciudad] · [Teléfono] · [Correo profesional].",
            "Perfil: [Estudiante o egresado de estudios reales] con práctica en organización de materiales y atención de consultas durante [actividad]. Interés en aprender tareas de salón y atención al público.",
            "Proyecto o actividad real: Colaboración en feria escolar o comunitaria · [Institución, organización o contexto] · [Mes/año de inicio–mes/año de fin]. Organicé materiales para el puesto, expliqué la actividad a visitantes y registré pedidos en una planilla con supervisión del responsable.",
            "Formación: [Estudios realizados] · [Institución] · [Año de finalización o estado actual]. Cursos: [Curso relacionado, entidad y fecha; elimina este campo si no corresponde].",
            "Habilidades: Organización de materiales; comunicación con visitantes; [planilla utilizada] para registrar pedidos.",
            "Disponibilidad: [Días y horarios reales]. Revisa el contacto y elimina todos los campos pendientes antes de enviar el documento."
          ]
        },
        {
          title: "Qué poner en un CV para primer empleo",
          paragraphs: [
            "Suele convenir incluir un perfil breve, formación, cursos relevantes, proyectos, herramientas, idiomas y cualquier experiencia que demuestre responsabilidad o aprendizaje, aunque no sea un trabajo formal. Identifica claramente qué fue un proyecto, un voluntariado o un empleo.",
            "La clave esta en que cada sección tenga un sentido concreto para el rol al que apuntas, no en llenar espacio por llenar.",
          ],
        },
        {
          title: "Ejemplo de perfil para primer empleo",
          paragraphs: [
            "Una base posible es: 'Perfil inicial con formación secundaria completa, manejo básico de herramientas digitales, responsabilidad, buena comunicación y disponibilidad para aprender procesos de trabajo en atención, comercio o tareas operativas'.",
            "Si apuntas a un rubro concreto, cambia el cierre. Para comercio, menciona atención al cliente y orden. Para oficina, herramientas digitales y documentación. Para operario, puntualidad, seguridad y tareas prácticas.",
          ],
        },
        {
          title: "Experiencia informal, proyectos y cursos",
          paragraphs: [
            "Si todavía no tuviste empleo formal, puedes incluir prácticas escolares, voluntariado, emprendimientos, ayuda familiar, ventas informales, proyectos académicos, cursos o actividades donde hayas cumplido responsabilidades concretas.",
            "Lo importante es redactarlo con claridad: que hiciste, que herramientas usaste, que aprendiste y como eso se conecta con el puesto al que quieres postular.",
          ],
        },
        {
          title: "Habilidades para un primer trabajo",
          paragraphs: [
            "Para perfiles iniciales suelen sumar comunicación, responsabilidad, puntualidad, aprendizaje rápido, organización, herramientas digitales, atención al público, trabajo en equipo y disponibilidad horaria.",
            "No conviene poner una lista demasiado larga. Es mejor elegir habilidades relacionadas con el empleo objetivo y reforzarlas con estudios, cursos o ejemplos simples.",
          ],
        },
        {
          title: "Cómo hacerlo ver profesional aunque recién empieces",
          paragraphs: [
            "Un buen diseño ayuda, pero el cambio real aparece cuando el contenido esta bien orientado. Si explicas que hiciste, que aprendiste y como eso se relaciona con el puesto, el CV deja de verse vacío.",
            "Por eso conviene trabajar tanto la estructura como el texto. VitaeSpark te ayuda en las dos cosas al mismo tiempo.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Sirve aunque no haya trabajado nunca?",
          answer:
            "Sí. Justamente esta pensado para quienes todavía no tienen experiencia laboral formal o estan empezando.",
        },
        {
          question: "¿Puedo poner prácticas o voluntariados?",
          answer:
            "Sí. Son muy útiles para mostrar responsabilidad, contexto de trabajo y habilidades aplicadas.",
        },
        {
          question: "¿Es distinto de un CV sin experiencia?",
          answer:
            "Podés buscar tu primer empleo formal y ya tener experiencia en un negocio familiar o una práctica. Indicá en qué contexto hiciste esas tareas. Si nunca trabajaste, empezá por tus estudios, habilidades y disponibilidad.",
        },
        {
          question: "¿Qué poner en experiencia si busco mi primer empleo?",
          answer:
            "Puedes poner prácticas, voluntariado, proyectos, cursos aplicados, ayuda familiar, ventas informales o actividades donde hayas demostrado responsabilidad y aprendizaje.",
        },
        {
          question: "¿Qué habilidades sirven para primer empleo?",
          answer:
            "Responsabilidad, puntualidad, comunicación, herramientas digitales, organización, atención al público, trabajo en equipo, aprendizaje rápido y disponibilidad horaria.",
        },
      ]}
      relatedLinks={[
        { href: "/cv-para-estudiantes", title: "Currículum de estudiante", description: "Mostrá proyectos y horarios compatibles con tus estudios." },
        { href: "/cv-para-mineria", title: "Primer CV para minería", description: "Usá el modelo de ayudante de mina y adaptá las prácticas de taller a los requisitos del aviso." },
        { href: "/curriculum-vitae-ejemplo", title: "Más ejemplos completos de CV", description: "Compara modelos con y sin experiencia y adapta sus secciones a tus antecedentes." },
        {
          href: "/cv-atencion-al-cliente-sin-experiencia",
          title: "CV atención al cliente sin experiencia",
          description:
            "Ideal si quieres entrar a soporte, retail, recepción o atención presencial.",
        },
        {
          href: "/cv-para-cajero-sin-experiencia",
          title: "CV para cajero sin experiencia",
          description:
            "Enfoca responsabilidad, disponibilidad y trato con clientes para puestos de caja.",
        },
        {
          href: "/cv-para-administrativo-sin-experiencia",
          title: "CV administrativo sin experiencia",
          description:
            "Útil si quieres entrar a oficina, recepción o tareas administrativas iniciales.",
        },
        {
          href: "/cv-para-operario-sin-experiencia",
          title: "CV para operario sin experiencia",
          description:
            "Buena opción si buscas tu primer puesto en fabrica, depósito o tareas operativas.",
        },
        {
          href: "/curriculum-sin-experiencia",
          title: "Currículum sin experiencia",
          description:
            "Complementa esta página con una versión más amplia sobre perfiles iniciales.",
        },
        {
          href: "/cv-para-estudiantes",
          title: "CV para estudiantes",
          description:
            "Ideal si todavía estas cursando y buscas pasantías o primeras oportunidades.",
        },
        {
          href: "/blog/como-hacer-un-curriculum-sin-experiencia",
          title: "Cómo hacer un currículum sin experiencia",
          description:
            "Guía práctica para ampliar ideas antes de crear tu versión final.",
        },
      ]}
    />
  );
}
