import { MarketingPage } from "@/components/seo/MarketingPage";
import { CvRoleExamples } from "@/components/seo/CvRoleExamples";
import { LandingOffer } from "@/components/seo/LandingOffer";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CV para minería y ayudante de mina en PDF",
  description:
    "Descarga dos modelos de CV para ayudante de mina en PDF gratis. Elige el ejemplo de primer empleo o el de experiencia en taller y adapta tu perfil a la minera.",
  path: "/cv-para-mineria",
  keywords: [
    "cv para minería",
    "cv para minera",
    "currículum para minería",
    "currículum para minera",
    "cv minero",
    "cv operario minero",
    "cv para ayudante de mina",
    "ejemplo cv minería",
  ],
  image: "/social/cv-mineria-conversion-og.png",
  imageAlt:
    "Ejemplo completo de CV para postular a trabajos de minería",
  socialTitle: "¿Querés entrar a minería? Mirá qué debería mostrar tu CV",
  socialDescription:
    "Revisá un ejemplo con seguridad, turnos, licencias y experiencia relacionada antes de postularte.",
});

export default function CvParaMineriaPage() {
  return (
    <MarketingPage
      prioritizeExample
      path="/cv-para-mineria"
      eyebrow="CV por profesión"
      title="CV para minería con y sin experiencia"
      description="Elige el modelo de ayudante de mina que se acerca a tu experiencia. Uno parte de un trabajo en taller y el otro de prácticas escolares. Ambos ejemplos se descargan gratis."
      ctaLabel="Crear mi CV para minería"
      offer={
        <>
          <a href="/cv-examples/cv-ayudante-de-mina.pdf" download
            className="flex min-h-11 items-center text-sm font-medium text-[#D8CAFF] underline underline-offset-4">
            Descargar CV de ayudante con experiencia en taller (PDF)
          </a>
          <a href="/cv-examples/cv-ayudante-de-mina-primer-empleo.pdf" download
            className="mb-3 flex min-h-11 items-center text-sm font-medium text-[#D8CAFF] underline underline-offset-4">
            Descargar CV de ayudante para primer empleo (PDF)
          </a>
          <LandingOffer />
        </>
      }
      intro={[
        "Usa el nombre del puesto del aviso como objetivo. En la experiencia conserva el cargo que tuviste y el sector donde trabajaste. Si pasas de un taller a una minera, explica qué herramientas preparabas y a qué equipo asistías.",
      ]}
      conversionCta={{
        title: "Crea tu CV para el puesto de la oferta",
        description:
          "Indica tu puesto objetivo, las tareas que realizaste y los turnos que puedes cubrir. Revisa la vista previa antes de descargar tu PDF.",
        label: "Crear mi CV para minería",
      }}
      diagnosticCta={{
        title: "Antes de postular a una minera, revisa si tu CV pasa este chequeo",
        description:
          "Marca los puntos que hoy faltan o no se ven claros. Si aparecen dos o más, conviene ordenar el CV antes de enviarlo.",
        items: [
          "No queda claro si apunto a ayudante, operario, mantenimiento, transporte o campamento.",
          "No menciono seguridad, EPP, turnos, roster o disponibilidad para viajar.",
          "Mi experiencia industrial está muy general y no conecta con minería.",
          "Todavía no tengo un PDF prolijo, editable y listo para enviar.",
        ],
        label: "Crear mi CV para minería",
        trackingLabel: "mineria_diagnostic_cta",
      }}
      exampleImage={{
        src: "/cv-examples/cv-mineria.png",
        alt: "Ejemplo completo de CV para operario de planta minera",
        caption:
          "CV ilustrativo para minería con seguridad, turnos, mantenimiento y disponibilidad.",
      }}
      benefits={[
        "Destaca seguridad, turnos, maquinaria, mantenimiento y experiencia en terreno.",
        "Sirve para operario minero, ayudante, chofer, mantenimiento, planta o servicios.",
        "Ayuda a ordenar habilidades técnicas y disponibilidad en formato ATS.",
      ]}
      steps={[
        {
          title: "Define el puesto minero",
          description:
            "Aclara si apuntas a operación, mantenimiento, planta, transporte, seguridad, depósito o campamento.",
        },
        {
          title: "Describe experiencia y requisitos",
          description:
            "Incluye turnos, disponibilidad, cursos, maquinaria, herramientas, EPP, licencias o trabajo en altura si aplica.",
        },
        {
          title: "Genera tu CV final",
          description:
            "Obtienes una versión clara para enviar a mineras, contratistas o bolsas de empleo.",
        },
      ]}
      sections={[
        {
          title: "Modelo de currículum vitae para minera: ayudante de mina",
          exampleRole: "Ayudante de mina",
          paragraphs: [
            "Ejemplo ficticio de un ayudante con experiencia industrial que busca ingresar a minería. Reemplaza los campos entre corchetes y conserva solo las tareas y capacitaciones que puedas acreditar.",
            "[Nombre y apellido] · Ayudante operativo para minería · [Ciudad, provincia] · [Teléfono] · [Correo electrónico].",
            "Perfil profesional: Ayudante con experiencia en traslado de materiales, preparación de herramientas y apoyo a mantenimiento en un taller industrial. Acostumbrado a seguir instrucciones de seguridad, utilizar elementos de protección personal y comunicar novedades al responsable del sector.",
            "Experiencia: Ayudante de taller · [Empresa] · [Mes/año de inicio–mes/año de fin]. Preparé herramientas y materiales para las reparaciones; colaboré con el movimiento y orden de piezas; registré faltantes y mantuve despejada el área de trabajo según las indicaciones del encargado.",
            "Formación: [Título o estudios cursados] · [Institución] · [Estado y año]. Cursos: [Capacitación de seguridad o técnica] · [Entidad] · [Fecha], únicamente si la realizaste.",
            "Habilidades: organización de herramientas, identificación de materiales, registro de novedades y trabajo con procedimientos. Detalla equipos o instrumentos solo si sabes utilizarlos.",
            "Información adicional: [Disponibilidad real para viajar y trabajar por turnos] · [Licencia de conducir y categoría, si corresponde]. Si no trabajaste en una mina, presenta tu experiencia como industrial; no la conviertas en experiencia minera.",
          ],
        },
        {
          title: "Ejemplos de CV para planta minera, mantenimiento y campamento",
          paragraphs: [
            "Elige el puesto que te interesa y adapta estas tres partes del modelo. Conserva solo las tareas que hayas realizado.",
          ],
          content: (
            <CvRoleExamples path="/cv-para-mineria" examples={[
              {
                role: "Operario de planta minera",
                profile: "Operario de planta con experiencia en registro de producción y entrega de turno. Acostumbrado a trabajar con partes diarios y comunicar desvíos al supervisor.",
                experience: "Registré las cantidades procesadas por turno, anoté las paradas de línea y entregué al relevo el detalle de novedades pendientes.",
                skills: "Lectura de partes de producción, carga de datos en planillas y comunicación entre turnos.",
              },
              {
                role: "Ayudante de mantenimiento",
                profile: "Ayudante de taller con experiencia en preparación de repuestos y apoyo a técnicos de mantenimiento mecánico. Busco incorporarme al equipo de una minera.",
                experience: "Reuní los repuestos según la orden de trabajo, anoté los materiales entregados a cada técnico y comuniqué faltantes al encargado de almacén.",
                skills: "Identificación de repuestos, lectura de órdenes de trabajo y control de herramientas.",
              },
              {
                role: "Personal de limpieza en campamento minero",
                profile: "Auxiliar de limpieza con experiencia en alojamiento de personal por turnos. Disponibilidad para viajar desde [ciudad] y trabajar con el régimen [días de trabajo y descanso].",
                experience: "Preparé habitaciones para el cambio de turno, repuse ropa de cama y registré en la planilla de entrega las habitaciones listas y los pedidos de mantenimiento.",
                skills: "Organización de habitaciones, control de insumos y registro de novedades.",
              },
            ]} />
          ),
        },
        {
          title: "Qué destacar en un CV para minería",
          paragraphs: [
            "Suele sumar experiencia en seguridad, uso de EPP, cumplimiento de procedimientos, trabajo por turnos, mantenimiento, carga y descarga, operación de equipos, control de calidad, limpieza industrial, depósito o logística.",
            "También conviene mencionar disponibilidad para viajar, campamento, roster, turnos rotativos, altura geográfica, licencias de conducir, cursos técnicos y cualquier capacitación vinculada a seguridad laboral.",
          ],
        },
        {
          title: "Cómo describir experiencia como ayudante de mina",
          paragraphs: [
            "Si ya trabajaste en mina, especifica el sector, a quién asistías y qué tareas realizabas. Por ejemplo: 'Preparé y trasladé materiales para el equipo de mantenimiento, mantuve ordenadas las herramientas y comuniqué faltantes al supervisor al cierre del turno'.",
            "Distingue asistencia de operación: ayudar a un operador no equivale a estar habilitado para manejar su equipo. Añade el nombre de la maquinaria y tu responsabilidad concreta solo cuando formen parte de tu experiencia.",
          ],
        },
        {
          title: "Perfil de ayudante de mina sin experiencia minera",
          paragraphs: [
            "Si vienes de un depósito, puedes escribir «Busco mi primer puesto de ayudante de mina. En un depósito industrial preparé pedidos de materiales, revisé cantidades contra remitos y registré las entregas al equipo de mantenimiento».",
            "Si buscas tu primer empleo, identifica la práctica como parte de tus estudios. Por ejemplo, «Egresado de [especialidad]. En el taller de [institución] preparé herramientas para las prácticas y llevé el registro de préstamos y devoluciones del curso».",
          ],
        },
        {
          title: "Cómo pasar este modelo de currículum para minera a PDF",
          paragraphs: [
            "Puedes copiar la estructura del ejemplo en tu editor de documentos, completar tus datos y exportarla como PDF. Comprueba que el texto se pueda seleccionar y que teléfono, correo, fechas y cursos se lean correctamente en el celular.",
            "Si prefieres usar VitaeSpark, crea tu CV con tus propios datos, revisa el contenido y realiza el pago único para descargar el PDF. El modelo en texto de esta guía se puede consultar sin pagar; la descarga del CV generado en la plataforma es de pago.",
          ],
        },
        {
          title: "Requisitos y datos que pueden sumar",
          paragraphs: [
            "En minería suelen ser relevantes la disponibilidad para roster o campamento, licencia de conducir, cursos de seguridad, experiencia en altura, manejo de herramientas, mantenimiento, transporte, depósito o industria pesada.",
            "No conviene inventar requisitos. Si realmente cuentas con ellos, menciona de forma visible experiencia en seguridad, turnos, campamento, maquinaria, EPP o mantenimiento.",
          ],
        },
        {
          title: "Errores comunes en un currículum para minería",
          paragraphs: [
            "Un error frecuente es hacer un CV demasiado general, sin aclarar si apuntas a operación, mantenimiento, chofer, ayudante, depósito, planta o campamento.",
            "Otro problema es no mencionar seguridad. Aunque el puesto sea inicial, respetar procedimientos, usar EPP y trabajar con orden son señales importantes para empresas mineras y contratistas.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Puedo usar este modelo de CV para minera en PDF?",
          answer:
            "Sí. El enlace «Descargar ejemplo de ayudante de mina en PDF» abre la descarga gratuita del modelo ficticio. Para adaptarlo, copia el modelo en texto en tu editor. También puedes crear un CV personalizado con el generador de pago único.",
        },
        {
          question: "¿Qué habilidades poner para trabajar en minería?",
          answer:
            "Suelen sumar seguridad, cumplimiento de procedimientos, trabajo por turnos, uso de EPP, herramientas, mantenimiento, logística, responsabilidad y disponibilidad para viajar o trabajar en campamento.",
        },
        {
          question: "¿Sirve si no tengo experiencia minera?",
          answer:
            "Sí. Puedes enfocar experiencia en industria, depósito, construcción, transporte, mantenimiento, estudios técnicos, cursos y disponibilidad.",
        },
        {
          question: "¿Qué poner en un CV para trabajar en minera?",
          answer:
            "Puesto objetivo, experiencia operativa o técnica, seguridad, EPP, turnos, disponibilidad, licencia, cursos, herramientas, maquinaria, mantenimiento o experiencia en industria.",
        },
        {
          question: "¿Conviene mencionar campamento o roster?",
          answer:
            "Si tienes disponibilidad real para campamento, viaje, roster o turnos rotativos, conviene incluirlo porque puede ser clave para el sector.",
        },
      ]}
      relatedLinks={[
        {
          href: "/modelo-de-curriculum-vitae",
          title: "Modelo de currículum para completar",
          description: "Copia la estructura en texto y reemplaza cada sección con tus datos.",
        },
        {
          href: "/curriculum-vitae-pdf",
          title: "Cómo preparar tu currículum en PDF",
          description: "Revisa el formato y la lectura del documento antes de enviarlo a una minera.",
        },
        {
          href: "/cv-para-operario",
          title: "CV para operario",
          description: "Cercano si tu experiencia es operativa, industrial o de producción.",
        },
        {
          href: "/cv-para-operario-sin-experiencia",
          title: "CV para operario sin experiencia",
          description: "Buena base si quieres entrar a minería desde industria, depósito o mantenimiento.",
        },
        {
          href: "/cv-para-seguridad",
          title: "CV para seguridad",
          description: "Útil si apuntas a control, prevención o cumplimiento de protocolos.",
        },
        {
          href: "/cv-para-administrativo",
          title: "CV administrativo",
          description: "Alternativa si tu experiencia minera incluye documentación, control o soporte operativo.",
        },
        {
          href: "/cv-para-primer-empleo",
          title: "CV para primer empleo",
          description: "Útil si quieres entrar a minería desde un perfil inicial o sin experiencia directa.",
        },
        {
          href: "/",
          title: "Crear CV online",
          description: "Arma una versión profesional lista para descargar.",
        },
        {
          href: "/curriculum-ats",
          title: "Currículum ATS",
          description: "Refuerza estructura y palabras clave para procesos digitales.",
        },
      ]}
    />
  );
}
