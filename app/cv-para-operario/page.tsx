import { MarketingPage } from "@/components/seo/MarketingPage";
import { CvRoleExamples } from "@/components/seo/CvRoleExamples";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Currículum de operario de producción: ejemplo y tareas",
  description:
    "Copia un ejemplo de CV de operario de producción o almacén. Adapta el perfil, las habilidades y las tareas de envasado, montaje o control de calidad.",
  path: "/cv-para-operario",
  keywords: [
    "cv para operario",
    "currículum operario",
    "ejemplo cv operario",
    "habilidades operario currículum",
    "cv operario producción",
    "cv operario de producción",
  ],
});

export default function CvParaOperarioPage() {
  return (
    <MarketingPage
      prioritizeExample
      path="/cv-para-operario"
      eyebrow="CV por profesión"
      ctaLabel="Crear mi CV de operario"
      title="Currículum de operario de producción: ejemplo y perfil profesional"
      description="Elige entre dos modelos completos de CV, uno de fábrica y otro de almacén o depósito. Adapta el perfil a las tareas que realizaste y añade las herramientas que utilizaste."
      intro={[
        "Piensa en tu último turno. ¿En qué punto de la línea trabajabas, qué material recibías y qué comprobabas antes de entregar el producto? Con esas respuestas puedes redactar tu experiencia para una fábrica de alimentación, una planta de montaje o un almacén.",
      ]}
      conversionCta={{
        title: "Crea tu CV con las tareas de tu último turno",
        description:
          "Indica tu puesto, qué preparabas y qué controles hacías. Revisa cómo queda tu experiencia en la vista previa antes de descargar el PDF.",
        label: "Crear mi CV de operario",
      }}
      exampleImage={{
        src: "/cv-examples/cv-operario.png",
        alt: "Ejemplo completo de CV para operario de producción",
        caption:
          "CV ilustrativo para producción con línea, calidad, herramientas y turnos.",
      }}
      benefits={[
        "Destaca producción, depósito, herramientas, procesos y seguridad.",
        "Sirve para operario general, depósito, logística, mantenimiento o fábrica.",
        "Ayuda a mostrar experiencia práctica y responsabilidad en formato ATS.",
      ]}
      steps={[
        {
          title: "Define el tipo de operario",
          description:
            "Aclara si fue producción, depósito, mantenimiento, logística o tareas generales.",
        },
        {
          title: "Describe tareas y herramientas",
          description:
            "Incluye maquinaria, herramientas, procesos, control, embalaje o carga si aplica.",
        },
        {
          title: "Genera tu CV final",
          description:
            "Obtienes una versión clara para postularte a puestos operativos.",
        },
      ]}
      sections={[
        {
          title: "Ejemplo completo de currículum de operario de producción",
          exampleRole: "Operario/a de producción",
          paragraphs: [
            "Modelo ficticio para adaptar a tu experiencia. Sustituye los campos entre corchetes y elimina cualquier tarea que no hayas realizado.",
            "[Nombre y apellido] · Operario de producción · [Ciudad] · [Teléfono] · [Correo electrónico].",
            "Perfil profesional: Operario con experiencia en armado, control visual y embalaje de productos en línea. Manejo de registros de producción, identificación de unidades defectuosas y preparación del puesto para el siguiente turno.",
            "Experiencia: Operario de producción · [Empresa y rubro] · [Mes/año de inicio–mes/año de fin]. Realicé el armado y empaque según la orden de trabajo; separé unidades con defectos visibles; registré las cantidades terminadas e informé incidencias al encargado de línea.",
            "Formación: [Estudios y estado: completos o en curso] · [Institución] · [Año]. Capacitación: [Curso relacionado con el puesto, entidad y fecha], si corresponde.",
            "Habilidades: interpretación de órdenes de trabajo, control visual, etiquetado, embalaje y registro de producción. Herramientas o máquinas: [Nombre y tareas que sabes realizar con cada una].",
            "Disponibilidad: [Horarios o turnos que puedes cubrir] · [Fecha de incorporación]. No incluyas cifras de productividad ni certificaciones que no puedas respaldar.",
          ],
        },
        {
          title: "Ejemplo de currículum de operario de almacén o depósito",
          exampleRole: "Operario de depósito",
          paragraphs: [
            "Si la oferta pide preparación de pedidos, destaca cómo identificabas cada producto y verificabas las cantidades. Adapta los datos de este ejemplo ficticio.",
            "[Nombre y apellido] · Operario de almacén · [Ciudad] · [Teléfono] · [Correo electrónico]",
            "Perfil profesional: Operario de depósito con experiencia en recepción de mercadería, preparación de pedidos y control de stock. Manejo de remitos y registro de diferencias en [sistema o planilla].",
            "Experiencia: Operario de almacén · [Empresa] · [Fechas]. Comparé los bultos recibidos con el remito, ubiqué la mercadería por código y preparé pedidos según la lista de picking. Antes del despacho verifiqué las cantidades y avisé al encargado cuando faltaba un producto.",
            "Formación: [Estudios] · [Institución] · [Estado y año].",
            "Habilidades: Lectura de remitos, preparación de pedidos, etiquetado y control de inventario. Herramientas: [Lector de códigos o sistema que utilizaste].",
            "Disponibilidad: [Días y turnos] · [Fecha de incorporación].",
          ],
        },
        {
          title: "Perfil profesional de operario de producción según la tarea",
          paragraphs: [
            "Elige el ejemplo más cercano a tu puesto. Sustituye el producto y el control por los de tu línea de trabajo.",
          ],
          content: (
            <CvRoleExamples path="/cv-para-operario" examples={[
              {
                role: "Operario de envasado",
                profile: "Operario de producción en una fábrica de alimentos con experiencia en envasado, etiquetado y preparación de cajas para despacho.",
                experience: "Revisé el lote y el cierre de los envases, separé las unidades con etiquetas ilegibles y anoté las cajas terminadas en el parte del turno.",
                skills: "Identificación de lotes, control de etiquetas y registro de producción.",
              },
              {
                role: "Operario de montaje",
                profile: "Operario de montaje de componentes metálicos con experiencia en preparación de piezas y armado según órdenes de fabricación.",
                experience: "Comprobé los códigos de las piezas contra la orden de fabricación, armé los conjuntos y revisé el ajuste antes de entregarlos al siguiente puesto.",
                skills: "Lectura de órdenes de trabajo, identificación de componentes y verificación de montaje.",
              },
              {
                role: "Operario de control de calidad",
                profile: "Operario con experiencia en inspección visual de piezas terminadas y registro de defectos de acabado por lote.",
                experience: "Comparé las piezas con la muestra de referencia, separé las unidades con marcas y registré el lote y el tipo de defecto para revisión del responsable de calidad.",
                skills: "Control visual, clasificación de defectos y registro de incidencias.",
              },
            ]} />
          ),
        },
        {
          title: "Cómo convertir una tarea general en experiencia concreta",
          paragraphs: [
            "En lugar de 'tareas de fábrica', escribe la acción, el producto o proceso y el control realizado: 'Embalé piezas terminadas según la orden de trabajo, verifiqué cantidades y etiqueté los bultos para despacho'.",
            "Si puedes comprobar un resultado, añade el dato y su contexto. Si no tienes registros, describe tu alcance sin inventar porcentajes: sector atendido, tipo de producto, frecuencia del control o coordinación con otro turno.",
          ],
        },
        {
          title: "Cómo indicar herramientas, maquinaria y turnos",
          paragraphs: [
            "Relaciona cada herramienta con una tarea: 'Lectura de medidas con calibre para control de piezas' aporta más información que 'manejo de herramientas'. Indica si tu función era operar, abastecer, limpiar o asistir en el equipo.",
            "Separa experiencia de disponibilidad. 'Trabajé en turno nocturno' describe un antecedente; 'disponibilidad para turnos rotativos' indica lo que puedes aceptar ahora. Si una habilitación es relevante, anota su nombre y vigencia reales.",
          ],
        },
        {
          title: "CV para operario sin experiencia",
          paragraphs: [
            "Si estás empezando, puedes destacar disponibilidad horaria, responsabilidad, capacidad física, estudios técnicos, cursos, manejo básico de herramientas o experiencias informales relacionadas.",
            "Para puestos iniciales, suma mostrar ganas de aprender procesos concretos y cumplir rutinas con orden y puntualidad.",
          ],
        },
        {
          title: "Habilidades de operario que conviene incluir",
          paragraphs: [
            "Entre las habilidades más útiles están cumplimiento de procesos, orden, uso de herramientas, carga y descarga, embalaje, control de calidad, limpieza del sector, seguridad laboral y trabajo por turnos.",
            "Si tienes cursos de seguridad, conocimientos de maquinaria, licencia de conducir o experiencia con depósito, conviene incluirlo en información adicional o experiencia para que no quede perdido.",
          ],
        },
        {
          title: "Errores comunes en un currículum operario",
          paragraphs: [
            "Un error frecuente es escribir tareas demasiado generales, como 'trabajos varios'. Conviene nombrar acciones concretas: armado, embalaje, mantenimiento, carga, control, limpieza industrial o preparación de pedidos.",
            "Otro problema es no aclarar el contexto. Un operario de fábrica, depósito, mantenimiento o logística puede tener tareas muy distintas, y el reclutador necesita entender rápido dónde encaja tu experiencia.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Sirve para operario de producción?",
          answer:
            "Sí. También puede adaptarse a depósito, mantenimiento, logística, embalaje o tareas generales.",
        },
        {
          question: "¿Debo incluir herramientas o maquinaria?",
          answer:
            "Sí, si las usaste. Es una de las mejores formas de hacer más concreto el perfil.",
        },
        {
          question: "¿Puedo usarlo para primer trabajo operativo?",
          answer:
            "Sí. Conviene reforzar disponibilidad, responsabilidad, estudios técnicos y habilidades prácticas.",
        },
        {
          question: "¿Qué poner en experiencia de operario?",
          answer:
            "Incluye tareas concretas como producción, armado, embalaje, depósito, carga y descarga, control de calidad, mantenimiento básico, limpieza del sector y uso de herramientas.",
        },
        {
          question: "¿Qué habilidades poner en un CV de operario?",
          answer:
            "Orden, responsabilidad, seguridad laboral, uso de herramientas, trabajo por turnos, cumplimiento de procesos, carga y descarga, control de calidad y mantenimiento básico.",
        },
        {
          question: "¿Cómo hacer un currículum operario de producción más concreto?",
          answer:
            "Nombra tareas reales como armado, empaque, control visual, depósito, carga y descarga, limpieza del sector, herramientas usadas, turnos y normas de seguridad.",
        },
      ]}
      relatedLinks={[
        {
          href: "/blog/como-hacer-un-curriculum",
          title: "Cómo redactar tu currículum paso a paso",
          description: "Convierte tus tareas en experiencia y revisa el documento antes de enviarlo.",
        },
        {
          href: "/blog/errores-en-el-curriculum",
          title: "Errores que debilitan un currículum",
          description: "Revisa tareas genéricas, falta de contexto y problemas de lectura antes de enviarlo.",
        },
        {
          href: "/cv-para-repositor",
          title: "CV para repositor",
          description: "Cercano si tu experiencia incluye stock, depósito o mercadería.",
        },
        {
          href: "/cv-para-operario-sin-experiencia",
          title: "CV para operario sin experiencia",
          description: "Útil si estás armando una versión inicial para fábrica o depósito.",
        },
        {
          href: "/cv-para-mineria",
          title: "CV para minería",
          description: "Útil si apuntas a puestos operativos, mantenimiento o terreno.",
        },
        {
          href: "/cv-para-administrativo",
          title: "CV administrativo",
          description: "Alternativa si tu experiencia operativa incluye control, planillas o soporte de oficina.",
        },
        {
          href: "/",
          title: "Crear CV online",
          description: "Arma una versión profesional lista para descargar.",
        },
        {
          href: "/curriculum-sin-experiencia",
          title: "CV sin experiencia",
          description: "Útil si buscas tu primer puesto operativo o de fábrica.",
        },
      ]}
    />
  );
}
