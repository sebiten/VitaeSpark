import { BlogArticlePage } from "@/components/seo/BlogArticlePage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CV de programador junior con proyectos y GitHub",
  description:
    "Cómo escribir un CV de programador sin experiencia laboral. Ejemplo de proyecto con React y TypeScript, perfil junior y guía para enlazar tu repositorio.",
  path: "/blog/como-hacer-un-cv-para-programador",
  keywords: [
    "como hacer un cv para programador",
    "cv para programador",
    "currículum programador",
    "cv desarrollador",
  ],
  type: "article",
});

export default function ComoHacerUnCvParaProgramadorPage() {
  return (
    <BlogArticlePage
      path="/blog/como-hacer-un-cv-para-programador"
      datePublished="2025-04-12"
      dateModified="2027-01-02"
      title="Cómo hacer un CV de programador junior con proyectos"
      description="Convertí un proyecto de clase o personal en una muestra concreta de tu trabajo, aunque todavía no tengas experiencia laboral."
      intro="Empezá por el puesto al que te postulás. Si buscás trabajo en frontend, mostrá una pantalla que construiste y cómo comprobaste que funcionara. Para backend, contá qué datos procesaba la aplicación y qué decisión tomaste sobre ellos."
      sections={[
        {
          title: "Ejemplo de perfil para un primer trabajo en frontend",
          paragraphs: [
            "«Desarrolladora frontend junior con proyectos en React y TypeScript. En una agenda de turnos implementé la búsqueda por fecha y los mensajes de error del formulario. Busco mi primera experiencia laboral en un equipo de producto».",
            "Este ejemplo es ficticio. Reemplazá la agenda por tu proyecto y nombrá solo herramientas que puedas explicar. Si el proyecto fue grupal, identificá qué parte hiciste vos.",
          ],
        },
        {
          title: "Cómo describir un proyecto de programación en el CV",
          paragraphs: [
            "Una versión demasiado breve sería «Agenda de turnos. React, TypeScript, Git». Quien la lee todavía no sabe si diseñaste las pantallas, conectaste los datos o hiciste las pruebas.",
            "Agenda de turnos · Proyecto académico en equipo · Agosto a noviembre de 2026",
            "«Implementé en React el listado de horarios disponibles y el filtro por fecha. Definí los tipos de los turnos en TypeScript. Cuando fallaba la consulta, conservé la fecha elegida y agregué una opción para reintentar sin completar el formulario otra vez».",
            "Agregá una prueba que realmente hayas hecho. Por ejemplo, «Simulé una respuesta sin resultados y comprobé que la pantalla distinguiera un día sin turnos de un fallo de conexión».",
          ],
        },
        {
          title: "Cómo cambiar el ejemplo para una vacante de backend",
          paragraphs: [
            "En la misma aplicación, alguien que trabajó en el servidor podría escribir «Desarrollé la consulta de turnos disponibles por fecha en Node.js y PostgreSQL. Agregué una restricción para evitar reservas duplicadas y probé dos solicitudes simultáneas para el mismo horario».",
            "Si tu trabajo se limitó a consumir la API, describí la integración desde el cliente. Podés explicar cómo manejaste errores o respuestas vacías sin atribuirte el trabajo del servidor.",
          ],
        },
        {
          title: "Qué enlace a GitHub incluir y cómo revisarlo",
          paragraphs: [
            "Enlazá el repositorio concreto al lado del proyecto. En el README explicá qué problema resuelve, cómo ejecutarlo con datos de ejemplo y qué parte desarrollaste. Si hay una demo, agregá también el enlace a la versión publicada.",
            "Abrí ambos enlaces desde una ventana privada. Verificá que se puedan consultar sin tu sesión y que la documentación no incluya claves, credenciales ni datos personales de terceros.",
          ],
        },
        {
          title: "En qué orden armar el currículum sin experiencia laboral",
          paragraphs: [
            "Poné nombre, puesto, contacto y portfolio al principio. Seguí con el perfil, uno o dos proyectos relevantes, herramientas y formación. Si tenés una práctica profesional relacionada, ubicala antes de los proyectos personales.",
            "Antes de enviarlo, elegí una tecnología de tu lista y buscá en el CV una tarea que demuestre cómo la usaste. Si la conocés solo por un curso, indicá el curso y el ejercicio que resolviste.",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Puedo incluir un proyecto de un tutorial?",
          answer: "Sí. Identificá el curso y explicá qué modificaste o probaste por tu cuenta. Si seguiste el tutorial sin cambios, podés mencionarlo en formación.",
        },
        {
          question: "¿Qué hago si el repositorio es privado?",
          answer: "Explicá el problema, tu aporte y cómo validaste la solución. Incluí una demo o una captura únicamente si tenés permiso para compartirla.",
        },
        {
          question: "¿Cómo demuestro resultados sin métricas de usuarios?",
          answer: "Describí una prueba reproducible. Podés contar qué ocurría al guardar un formulario incompleto, qué cambiaste y qué comportamiento verificaste después.",
        },
      ]}
      relatedLinks={[
        {
          href: "/cv-para-programadores",
          title: "CV para programadores",
          description: "Revisá un modelo completo y adaptá el puesto, la formación y las herramientas.",
        },
        {
          href: "/blog/como-adaptar-tu-cv-a-una-vacante",
          title: "Cómo adaptar tu CV a una vacante",
          description: "Muy útil para roles técnicos con distintos stacks y focos.",
        },
        {
          href: "/hacer-cv-con-ia",
          title: "Hacer CV con IA",
          description: "Usa IA para explicar mejor experiencia técnica y proyectos.",
        },
      ]}
    />
  );
}
