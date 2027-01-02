import Hero from "@/components/hero";
import { PRICING } from "@/lib/pricing";
import { buildMetadata, getBaseUrl } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Crear CV online con IA y vista previa gratis | VitaeSpark",
  description:
    "Creá tu currículum con IA, elegí una plantilla y adaptalo a una oferta de empleo. Revisá y editá gratis la vista previa. Descargá el PDF con un pago único.",
  path: "/",
  keywords: [
    "creador de cv",
    "creador de cv online",
    "creador de currículum",
    "generador de cv",
    "crear currículum online",
    "crear cv online",
    "hacer currículum vitae",
    "currículum ats",
    "crear cv con ia",
    "cv editable online",
  ],
  languages: {
    es: "/",
  },
});

export default function GeneradorCV() {
  const baseUrl = getBaseUrl();

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "VitaeSpark",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: baseUrl.toString(),
    description:
      "Creador de CV online con IA, plantillas profesionales, edición posterior, enfoque ATS y descarga en PDF.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Como funciona VitaeSpark?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cargas tus datos, eliges una plantilla y la IA mejora la redacción para que el CV se lea más claro.",
        },
      },
      {
        "@type": "Question",
        name: "Sirve si no tengo experiencia?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí. Puedes armar un CV inicial destacando estudios, cursos, proyectos, habilidades y disponibilidad.",
        },
      },
      {
        "@type": "Question",
        name: "Es solo una plantilla?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. La plantilla resuelve el diseño, pero VitaeSpark también ayuda a ordenar y redactar mejor el contenido.",
        },
      },
      {
        "@type": "Question",
        name: "Puedo editarlo después?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí. El CV queda guardado en tu perfil para editar datos y descargar nuevas versiones en PDF con la plantilla elegida.",
        },
      },
      {
        "@type": "Question",
        name: PRICING.copy.faqQuestion,
        acceptedAnswer: {
          "@type": "Answer",
          text: PRICING.copy.faqAnswer,
        },
      },
    ],
  };

  const howtoSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Cómo crear tu CV online con VitaeSpark",
    description: "Paso a paso para generar un currículum profesional editable con IA, estructura ATS y descarga en PDF.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Cargá tus datos",
        text: "Experiencia, estudios, habilidades y links. Sin complicaciones.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "La IA ordena",
        text: "Convierte frases sueltas en contenido claro y profesional.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Edita y descargá tu CV",
        text: "Ajusta el contenido desde tu perfil y descarga un PDF profesional listo para enviar.",
      },
    ],
  };

  return (
    <div className="mx-auto space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howtoSchema) }}
      />
      <Hero />
    </div>
  );
}
