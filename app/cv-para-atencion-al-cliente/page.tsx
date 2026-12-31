import { MarketingPage } from "@/components/seo/MarketingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Currículum de atención al cliente: ejemplo completo",
  description:
    "Ejemplo completo de currículum de atención al cliente con perfil, experiencia, habilidades y versiones para soporte, comercio y call center.",
  path: "/cv-para-atencion-al-cliente",
  keywords: [
    "cv para atención al cliente",
    "currículum atención al cliente",
    "cv atención al cliente",
    "currículum para atención al cliente",
    "ejemplo cv atención al cliente",
    "habilidades atención al cliente currículum",
  ],
});

export default function CvParaAtencionAlClientePage() {
  return (
    <MarketingPage
      path="/cv-para-atencion-al-cliente"
      eyebrow="CV por profesión"
      title="Currículum de atención al cliente: ejemplo completo y perfil"
      description="Mira un modelo completo para adaptar tu experiencia en soporte, comercio o call center, con ejemplos de perfil, tareas y habilidades."
      intro={[
        "Un currículum de atención al cliente tiene que explicar rápido qué canales atendías, qué consultas resolvías y cómo trabajabas con reclamos, CRM, pedidos o seguimiento de casos. Decir solamente 'buena atención' no demuestra el alcance de tu experiencia.",
        "Esta guía está pensada para personas que ya atendieron clientes en soporte, retail, mostrador, chat o teléfono. Si buscas tu primer puesto, tienes una guía específica de atención al cliente sin experiencia entre los enlaces relacionados.",
      ]}
      conversionCta={{
        title: "Convierte tu experiencia con clientes en un CV concreto",
        description:
          "Describe tus canales, tareas y herramientas con tus palabras. VitaeSpark los ordena en un perfil y una experiencia listos para revisar.",
        label: "Crear mi CV de atención al cliente",
      }}
      exampleImage={{
        src: "/cv-examples/cv-atencion.png",
        alt: "Ejemplo completo de CV para atención al cliente",
        caption:
          "CV ilustrativo de atención con consultas, reclamos, seguimiento y CRM.",
      }}
      benefits={[
        "Mejor forma de explicar experiencia con clientes, reclamos y canales de atención.",
        "Útil para customer service, soporte, recepción, call center y caja.",
        "Ayuda a destacar habilidades prácticas, resultados y lenguaje ATS real.",
      ]}
      steps={[
        {
          title: "Define el tipo de rol",
          description:
            "Aclara si apuntas a soporte, customer service, ventas, call center o recepción.",
        },
        {
          title: "Describe experiencia y logros",
          description:
            "Explica volumen de consultas, canales usados, problemas resueltos y resultados concretos.",
        },
        {
          title: "Exporta tu CV final",
          description:
            "Obtienes una versión clara, profesional y lista para procesos de selección operativos o comerciales.",
        },
      ]}
      sections={[
        {
          title: "Ejemplo completo de currículum de atención al cliente",
          exampleRole: "Atención al cliente",
          paragraphs: [
            "Este modelo es ficticio y está pensado para alguien que ya atendió clientes. Sustituye los campos entre corchetes y conserva únicamente tareas y herramientas que hayas utilizado.",
            "[Nombre y apellido] · Atención al cliente · [Ciudad] · [Teléfono] · [Correo electrónico].",
            "Perfil profesional: Asesora de atención al cliente con experiencia en consultas por chat, correo y teléfono. Registré casos en [CRM utilizado], di seguimiento a reclamos y coordiné respuestas con los equipos de ventas y logística.",
            "Experiencia: Asesora de atención al cliente · [Empresa y sector] · [Mes/año de inicio–mes/año de fin]. Atendí consultas sobre pedidos y entregas; registré cada caso en el sistema; derivé incidencias al área responsable y confirmé la respuesta con el cliente.",
            "Resultado, solo si puedes comprobarlo: [Número real] consultas atendidas por [período] o [mejora verificable] en tiempos de respuesta. Si no tienes ese dato, describe el tipo de casos y tu responsabilidad sin inventar cifras.",
            "Formación: [Estudios, institución y año]. Herramientas: [CRM o sistema de tickets utilizado], correo, chat y planillas, indicando para qué usabas cada uno. Habilidades: seguimiento de casos, comunicación escrita y resolución de reclamos.",
          ],
        },
        {
          title: "Qué destacar en un currículum de atención al cliente",
          paragraphs: [
            "Prioriza la resolución de consultas, el manejo de reclamos, el uso de CRM o sistemas internos, el seguimiento de casos y la coordinación con otras áreas. Presenta primero las tareas más cercanas al puesto que buscas.",
            "Aclara el contexto: atención presencial, teléfono, correo, chat, redes o soporte posventa. Si conoces el volumen aproximado de consultas o los tiempos de respuesta, puedes sumarlos sin inventar cifras.",
          ],
        },
        {
          title: "Perfil profesional de atención al cliente",
          paragraphs: [
            "Para soporte: 'Perfil de atención al cliente con experiencia en gestión de consultas, seguimiento de casos y resolución de reclamos por canales telefónicos y digitales'.",
            "Para comercio: 'Perfil de atención al cliente con experiencia en asesoramiento presencial, cambios, reclamos, cobros simples y apoyo a tareas operativas de tienda'.",
          ],
        },
        {
          title: "Ejemplos de experiencia para soporte, retail y call center",
          paragraphs: [
            "Selecciona y copia el fragmento más cercano a tu trabajo en tu editor. Son ejemplos de redacción, no experiencias verificadas de una persona: conserva solo tareas que hiciste y reemplaza los campos entre corchetes.",
            "Soporte por chat o correo: 'Respondí consultas sobre [producto o servicio] por [canal]. Registré el motivo y las gestiones en [sistema], derivé incidencias a [área responsable] y mantuve informado al cliente hasta recibir una respuesta'.",
            "Call center de atención: 'Recibí llamadas por consultas de [facturación, pedidos u otro motivo real]. Verifiqué los datos requeridos por el procedimiento, documenté la gestión en [sistema] y escalé los casos que excedían mi autorización'.",
            "Comercio o mostrador: 'Asesoré sobre [productos], consulté disponibilidad y gestioné cambios conforme a la política del local. Coordiné con caja o depósito cuando la consulta requería verificar un cobro o una entrega'.",
            "Posventa de comercio electrónico: 'Consulté el estado de pedidos en [sistema], gestioné consultas por demoras o devoluciones y coordiné con logística. Registré el seguimiento para evitar que el cliente tuviera que explicar nuevamente su caso'.",
          ],
        },
        {
          title: "Cómo adaptar el ejemplo al canal donde trabajaste",
          paragraphs: [
            "Si atendías en comercio, reemplaza los tickets y el CRM por asesoramiento presencial, cambios, disponibilidad de productos y coordinación con caja. Si trabajabas por teléfono, explica cómo registrabas llamadas, escalabas reclamos y cerrabas cada caso.",
            "Para soporte por chat o correo, muestra cómo ordenabas consultas simultáneas y redactabas respuestas claras. Elige un canal principal en el perfil y deja los demás para la experiencia: así el CV explica tu especialidad sin parecer una lista de palabras clave.",
          ],
        },
        {
          title: "Cómo evitar un CV demasiado genérico",
          paragraphs: [
            "Frases como 'buen trato' o 'excelente comunicación' dicen poco si no están acompañadas por tareas, herramientas o situaciones concretas.",
            "Incluye el tipo de cliente, canal, consulta y sistema utilizado. Ese contexto permite que un reclutador entienda dónde trabajaste y evita que el documento parezca una plantilla general.",
          ],
        },
        {
          title: "Habilidades y resultados que sí aportan",
          paragraphs: [
            "Elige habilidades respaldadas por tu experiencia: gestión de reclamos si registrabas el problema y hacías seguimiento; comunicación escrita si redactabas respuestas por chat o correo; coordinación si trabajabas con logística, caja o soporte técnico para resolver casos.",
            "Nombra el CRM o sistema que utilizabas y su uso concreto: abrir tickets, consultar pedidos o documentar contactos. No agregues herramientas solo porque aparecen en la oferta; tampoco confundas atención de consultas con ventas si no tenías esa función.",
            "Con datos comprobables: 'Atendí [cantidad real] consultas por [período] mediante [canal], según [registro o reporte]'. Sin métricas: 'Di seguimiento a reclamos por entregas y coordiné su resolución con logística'. No conviertas un objetivo del equipo en un resultado personal ni inventes porcentajes de satisfacción.",
          ],
        },
        {
          title: "Formato ATS para atención al cliente",
          paragraphs: [
            "Conviene un formato simple: título claro, perfil breve, experiencia en orden cronológico inverso, habilidades específicas y educación. Evita tablas innecesarias o bloques de texto largos.",
            "La estructura no garantiza una entrevista, pero facilita que el sistema y el reclutador encuentren canales, herramientas y responsabilidades relevantes.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Cómo hacer un currículum de atención al cliente?",
          answer:
            "Usa un perfil breve, experiencia con canales de atención, reclamos, CRM, habilidades de comunicación y ejemplos concretos de tareas o volumen atendido.",
        },
        {
          question: "¿Qué poner en un currículum de atención al cliente con experiencia?",
          answer:
            "Incluye los canales atendidos, el tipo de consultas o reclamos, las herramientas que usaste, ejemplos concretos de seguimiento y resultados comprobables si los tienes.",
        },
        {
          question: "¿Sirve para roles de call center?",
          answer:
            "Sí. La estructura también funciona para soporte telefónico, chat o canales digitales.",
        },
        {
          question: "¿Qué habilidades poner en un CV de atención al cliente?",
          answer:
            "Suelen sumar comunicación clara, resolución de problemas, gestión de reclamos, manejo de CRM, organización, empatía y seguimiento de casos, siempre que representen tu experiencia real.",
        },
        {
          question: "¿Debo incluir habilidades blandas?",
          answer:
            "Sí, pero idealmente acompanadas por experiencia o ejemplos que les den contexto.",
        },
        {
          question: "¿Puedo usarlo para cambiar de rubro?",
          answer:
            "Sí. Muchas habilidades de atención al cliente son transferibles a otros roles operativos o comerciales.",
        },
        {
          question: "¿Qué poner en experiencia laboral de atención al cliente?",
          answer:
            "Canales atendidos, tipo de consultas, reclamos, CRM o sistema usado, seguimiento de casos, ventas, caja, soporte o coordinación con otras áreas.",
        },
        {
          question: "¿Cómo escribir un perfil profesional de atención al cliente?",
          answer:
            "Menciona el canal de atención, tipo de consultas, reclamos, CRM, seguimiento de casos, comunicación clara y si tu experiencia fue en soporte, comercio, call center o mostrador.",
        },
      ]}
      relatedLinks={[
        {
          href: "/cv-atencion-al-cliente-sin-experiencia",
          title: "CV atención al cliente sin experiencia",
          description: "Página específica para primer empleo o perfiles iniciales.",
        },
        {
          href: "/cv-call-center",
          title: "Ejemplo de CV para atención telefónica y call center",
          description: "Profundiza en llamadas, registro de gestiones y seguimiento si ese fue tu canal principal.",
        },
        {
          href: "/cv-para-vendedor",
          title: "CV para vendedor",
          description: "Ideal si tu experiencia con clientes también incluye ventas u objetivos.",
        },
        {
          href: "/cv-para-recepcionista",
          title: "CV para recepcionista",
          description: "Enfoca tu experiencia en atención presencial, agenda y administración.",
        },
        {
          href: "/blog/como-adaptar-tu-cv-a-una-vacante",
          title: "Cómo adaptar tu experiencia a una oferta de atención al cliente",
          description: "Elige los canales, herramientas y tareas que coinciden con el puesto, conservando solo experiencia real.",
        },
        {
          href: "/blog/habilidades-para-curriculum",
          title: "Habilidades para currículum",
          description: "Elige mejor que habilidades destacar para este tipo de puesto.",
        },
        {
          href: "/cv-para-cajero",
          title: "CV para cajero",
          description: "Enfoca experiencia con caja, clientes, cobros y orden operativo.",
        },
        {
          href: "/",
          title: "Crear CV online",
          description: "Ordena tu experiencia en una plantilla lista para descargar.",
        },
      ]}
    />
  );
}
