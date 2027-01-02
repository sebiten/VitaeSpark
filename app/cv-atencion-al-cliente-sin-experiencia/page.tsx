import { MarketingPage } from "@/components/seo/MarketingPage";
import { PersonalizeExample } from "@/components/seo/PersonalizeExample";
import { buildMetadata } from "@/lib/seo";
import { CopyCvExample } from "./CopyCvExample";

export const metadata = buildMetadata({
  title: "CV para atención al cliente sin experiencia (PDF)",
  description:
    "Descarga gratis un ejemplo de CV para atención al cliente sin experiencia. Copia el perfil para mostrador o chat y adapta las habilidades a tu primer empleo.",
  path: "/cv-atencion-al-cliente-sin-experiencia",
  keywords: [
    "cv atención al cliente sin experiencia",
    "currículum atención al cliente sin experiencia",
    "cv para atención al cliente sin experiencia",
    "perfil atención al cliente sin experiencia",
    "ejemplo cv atención al cliente sin experiencia",
    "primer empleo atención al cliente",
  ],
  image: "/social/cv-atencion-sin-experiencia-og.png",
  imageAlt:
    "Ejemplo de CV para atención al cliente aunque no exista experiencia formal",
  socialTitle: "Tu experiencia sí cuenta para atención al cliente",
  socialDescription:
    "Aprendé a presentar ventas informales, ayuda familiar o atención por redes y convertí esa experiencia en un CV claro.",
});

const examples = [
  {
    channel: "mostrador",
    profile: "Busco mi primer empleo en atención al público. En las jornadas de orientación de mi escuela recibí a las familias y las ayudé a encontrar el aula y el horario de cada actividad.",
    activity: "Voluntariado en jornadas escolares · [Escuela] · [Mes y año]",
    tasks: "Respondí preguntas sobre inscripciones, registré las consultas pendientes en una planilla y las derivé a secretaría.",
    skills: "Atención presencial, escucha activa y registro de consultas en planillas.",
  },
  {
    channel: "chat",
    profile: "Busco mi primer empleo en atención por chat. Colaboré en un emprendimiento familiar respondiendo mensajes sobre productos, precios y entregas.",
    activity: "Apoyo en ventas familiares · [Emprendimiento] · [Fechas]",
    tasks: "Consulté el stock antes de confirmar pedidos por WhatsApp. Anoté los datos de cada compra y avisé al cliente cuando su pedido estuvo listo para retirar.",
    skills: "Redacción clara, WhatsApp, consulta de stock y seguimiento de pedidos.",
  },
];

function CustomerServiceExamples() {
  return examples.map(({ channel, profile, activity, tasks, skills }, index) => {
    const role = channel === "chat" ? "atención al cliente por chat" : "atención al cliente en mostrador";
    const sections = [
      [`[Nombre y apellido] · ${role}`, "[Ciudad] · [Teléfono] · [Correo electrónico]"],
      ["Perfil profesional", profile],
      ["Actividades", `${activity}\n${tasks}`],
      ["Formación", "[Estudios] · [Institución] · [Año o estado actual]"],
      ["Habilidades", skills],
      ["Disponibilidad", "[Días y horarios]"],
    ];
    const text = sections.map((section) => section.join("\n")).join("\n\n");

    return (
      <details key={channel} open={index === 0} className="rounded-2xl border border-white/12 bg-white/[0.02] px-5">
        <summary className="cursor-pointer py-4 font-semibold text-[#F4F4F5] marker:text-[#C4B5FD]">
          CV para {role}
        </summary>
        <div className="border-t border-white/10 py-5">
          <div className="space-y-4 text-base leading-7 text-white/75 select-text">
            {sections.map(([heading, body]) => (
              <p key={heading} className="whitespace-pre-line">
                <strong className="block font-semibold text-white/95">{heading}</strong>
                {body}
              </p>
            ))}
          </div>
          <CopyCvExample channel={channel} text={text} />
          <PersonalizeExample path="/cv-atencion-al-cliente-sin-experiencia" role={channel === "chat" ? "Atención al cliente por chat" : "Atención al cliente en mostrador"} variant={channel} />
        </div>
      </details>
    );
  });
}

export default function CvAtencionClienteSinExperienciaPage() {
  return (
    <MarketingPage
      prioritizeExample
      exampleLinkLabel="Ver modelos para copiar"
      path="/cv-atencion-al-cliente-sin-experiencia"
      eyebrow="CV sin experiencia"
      title="CV para atención al cliente sin experiencia"
      description="Para tu primer CV, indica cómo atendiste consultas, por qué canal y qué hiciste después. Puedes copiar dos modelos para mostrador o chat y descargar el ejemplo de mostrador en PDF."
      samplePdf={{ file: "cv-atencion-al-cliente-sin-experiencia", label: "Descargar ejemplo de mostrador en PDF gratis" }}
      ctaLabel="Crear mi primer CV"
      intro={[
        "Para postularte a atención al cliente sin experiencia, el CV no tiene que inventar trabajo previo. Tiene que mostrar que sabes comunicarte, aprender procesos, tratar con personas y sostener una atención ordenada desde el primer día.",
        "VitaeSpark te ayuda a transformar estudios, cursos, ventas informales, voluntariados, proyectos o experiencias cotidianas en un currículum más claro para retail, soporte, recepción, chat o mostrador.",
      ]}
      conversionCta={{
        title: "Tu experiencia informal también puede convertirse en un CV",
        description:
          "Incluye ventas por redes, ayuda familiar, estudios, cursos o voluntariado. VitaeSpark te ayuda a presentarlos sin inventar empleos.",
        label: "Crear mi primer CV",
      }}
      exampleImage={{
        src: "/cv-examples/cv-atencion-mostrador.svg",
        alt: "CV para atención al cliente sin experiencia con perfil de mostrador y voluntariado escolar",
        caption: "Ejemplo ficticio de primer empleo en mostrador. El voluntariado figura como actividad escolar."
      }}
      benefits={[
        "Te ayuda a destacar habilidades útiles aunque no tengas empleo formal previo.",
        "Sirve para retail, soporte, recepción, call center, mostrador y comercios.",
        "Ordena estudios, cursos, disponibilidad y trato con personas en formato ATS.",
      ]}
      steps={[
        {
          title: "Define el tipo de atención",
          description:
            "Aclara si apuntas a mostrador, chat, teléfono, retail, soporte o recepción.",
        },
        {
          title: "Convierte experiencias en evidencia",
          description:
            "Incluye cursos, proyectos, ventas informales, voluntariado o tareas donde hayas tratado con personas.",
        },
        {
          title: "Genera tu CV final",
          description:
            "Obtienes una versión clara para enviar a puestos iniciales de atención al cliente.",
        },
      ]}
      sections={[
        {
          title: "Ejemplos de CV sin experiencia para mostrador y chat",
          paragraphs: [
            "Elige el canal de la oferta y copia el modelo. Reemplaza los campos entre corchetes y conserva solo las tareas y herramientas que hayas usado.",
          ],
          content: <CustomerServiceExamples />,
        },
        {
          title: "Perfil para tu primer empleo si nunca atendiste al público",
          paragraphs: [
            "Si nunca atendiste clientes, puedes omitir la experiencia y empezar por un proyecto de estudios. Este ejemplo sirve para una oferta que pide buena comunicación y manejo de correo.",
            "«Busco mi primer empleo en atención al cliente. En un proyecto de clase organicé las entregas del equipo en una hoja de cálculo y redacté por correo las instrucciones para presentar el trabajo. Me interesa aprender a resolver consultas por chat y correo».",
            "En habilidades puedes poner «Redacción de correos, organización de entregas y uso de hojas de cálculo». Si el aviso exige experiencia con un sistema de atención que no utilizaste, deja ese requisito fuera del CV.",
          ],
        },
        {
          title: "Qué poner en un CV de atención al cliente sin experiencia",
          paragraphs: [
            "Incluye el puesto que buscas, tus estudios, las actividades en las que trataste con personas y los horarios que puedes cubrir. Si ayudaste en un comercio familiar o hiciste un voluntariado, indica el contexto y cuáles eran tus tareas.",
          ],
        },
        {
          title: "Perfil profesional de atención al cliente sin experiencia",
          paragraphs: [
            "Para mostrador: «Busco mi primer empleo de atención al público. En la feria de mi barrio ayudé a los visitantes a elegir productos, confirmé los precios con los expositores y anoté encargos para retirar al cierre».",
            "Para atención por chat: «Colaboré en un emprendimiento familiar respondiendo consultas por mensajería sobre precios y disponibilidad. Registré pedidos y derivé las dudas sobre entregas a la persona encargada».",
            "Son ejemplos ficticios. Elige una actividad que puedas explicar en una entrevista y menciona el canal que usaste para atender a las personas.",
          ],
        },
        {
          title: "Habilidades que puedes destacar",
          paragraphs: [
            "Suelen sumar comunicación clara, escucha activa, responsabilidad, organización, empatía, aprendizaje rápido, manejo básico de computadora, correo, planillas, redes sociales o herramientas de mensajería.",
            "Para que el CV se vea más creíble, acompaña esas habilidades con contexto: dónde las usaste, en qué actividad y para qué tipo de tarea.",
          ],
        },
        {
          title: "Cómo hacer que el CV no se vea vacío",
          paragraphs: [
            "Si no tienes empleo formal previo, usa secciones cortas pero concretas: perfil, estudios, cursos, actividades, herramientas, idiomas y disponibilidad. Lo que importa es que el documento explique por qué puedes aprender el puesto.",
            "Si nunca atendiste a clientes, piensa en una ocasión en la que ayudaste a alguien. Por ejemplo, en lugar de escribir «soy responsable», cuenta cómo registraste las preguntas de los asistentes a una feria y a quién se las entregaste.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Puedo postularme a atención al cliente sin experiencia?",
          answer:
            "Sí. Muchos puestos iniciales valoran trato cordial, comunicación, disponibilidad y ganas de aprender procesos.",
        },
        {
          question: "¿Qué pongo en experiencia si nunca trabajé?",
          answer:
            "Puedes usar proyectos, voluntariado, ventas informales, ayuda familiar, actividades académicas o una sección de cursos y habilidades relevantes.",
        },
        {
          question: "¿Conviene decir que no tengo experiencia?",
          answer:
            "Puedes indicar que buscas tu primer empleo. Dedica el resto del perfil a una tarea concreta y a tu disponibilidad.",
        },
        {
          question: "¿Qué habilidades poner en un CV de atención al cliente sin experiencia?",
          answer:
            "Comunicación, escucha activa, responsabilidad, orden, manejo básico de computadora, trato con personas, aprendizaje rápido e idiomas si aplican.",
        },
      ]}
      relatedLinks={[
        { href: "/curriculum-vitae-ejemplo", title: "Más ejemplos completos de CV", description: "Compara modelos con y sin experiencia y adapta sus secciones a tus antecedentes." },
        {
          href: "/blog/que-poner-en-un-curriculum",
          title: "Qué poner en un currículum",
          description: "Ordena las secciones esenciales cuando todavía no tienes experiencia formal.",
        },
        {
          href: "/cv-para-atencion-al-cliente",
          title: "Currículum de atención al cliente con experiencia",
          description: "Modelo completo para describir canales, reclamos, herramientas y resultados de un trabajo previo.",
        },
        {
          href: "/cv-call-center",
          title: "CV para call center",
          description: "Útil si apuntas a soporte telefónico, chat o ventas remotas.",
        },
        {
          href: "/cv-para-recepcionista-sin-experiencia",
          title: "CV para recepcionista sin experiencia",
          description: "Buena alternativa si apuntas a agenda, front desk o atención presencial.",
        },
        {
          href: "/cv-para-primer-empleo",
          title: "CV para primer empleo",
          description: "Complementa esta página si estás buscando tu primera oportunidad.",
        },
      ]}
    />
  );
}
