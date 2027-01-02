import Link from "next/link";
import { Check, ChevronDown, ScanText } from "lucide-react";
import CvAnalyzer from "@/components/tools/CvAnalyzer";
import { CV_ANALYZER_PATH } from "@/lib/cv-analysis";
import { buildMetadata, getBaseUrl } from "@/lib/seo";

const description = "Analizá tu CV gratis en PDF o texto. Revisá secciones, fechas y palabras del aviso de empleo. Mejorá la redacción de un fragmento con IA, sin registrarte.";
export const metadata = buildMetadata({
  title: "Analizador de CV gratis en PDF y texto",
  description,
  path: CV_ANALYZER_PATH,
  keywords: ["analizador de CV", "revisar currículum", "analizar CV gratis"],
});

const questions = [
  ["¿Qué revisa el analizador de CV?", "Busca un correo, títulos de secciones, fechas y ejemplos de tareas. Si indicás un puesto o pegás un aviso, compara palabras con tu currículum. Puede pasar por alto sinónimos o títulos poco habituales."],
  ["¿Cómo sé si mi PDF se puede leer en un ATS?", "Abrí el texto extraído en el informe y revisá que el cargo, las fechas y las tareas queden juntos. Si hay columnas mezcladas, probá un diseño de una sola columna. Cada sistema procesa los archivos de manera diferente. Ningún resultado garantiza pasar un filtro."],
  ["¿Cómo adapto mi CV a una vacante?", "Pegá los requisitos junto con tu CV. Después de analizarlo, pasá al creador y revisá las coincidencias en el paso 2. Si hay coincidencias, la IA las prioriza al redactar el perfil y ordenar tus habilidades y logros."],
  ["¿Qué pasa con mi archivo?", "El PDF se lee en tu navegador. Para la revisión opcional con IA, enviamos a OpenAI el fragmento que escribas. Si pasás al creador, el borrador y el aviso quedan en esta pestaña. Al generar el CV se envían tus datos y hasta diez términos coincidentes. El aviso completo queda en el navegador."],
  ["¿Puedo revisar un CV de Word o una imagen?", "Desde Word, exportá el documento a PDF o pegá el texto. Si el archivo es un escaneo, primero convertí la imagen a texto. La herramienta no realiza reconocimiento óptico."],
  ["¿Cuánto cuesta?", "El informe es gratuito. La ayuda de IA tiene un límite diario. Si después usás el creador, podés revisar tu nuevo CV sin costo y pagar una sola vez para descargar el PDF final."],
];

export default function AnalyzerPage() {
  const schema = {
    "@context": "https://schema.org", "@type": "WebApplication",
    name: "Analizador de CV de VitaeSpark", description, inLanguage: "es",
    applicationCategory: "BusinessApplication", operatingSystem: "Web",
    url: new URL(CV_ANALYZER_PATH, getBaseUrl()).href,
    offers: { "@type": "Offer", price: 0, priceCurrency: "ARS" },
  };
  return <div className="min-h-screen bg-[#111113] text-[#F6F2EA]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-7 sm:px-6 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 lg:py-20">
      <header className="lg:sticky lg:top-28">
        <p className="flex items-center gap-2 text-sm font-medium text-[#C4B5FD]"><ScanText size={18} /> Gratis · Sin registro</p>
        <h1 className="mt-4 text-balance text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.055em]">Analizador de CV</h1>
        <p className="mt-4 max-w-md text-pretty leading-7 text-white/75 sm:text-lg">Compará tu currículum con una oferta de empleo. Descubrí qué podés destacar y adaptá tu CV a esa vacante en el creador.</p>
        <ul className="mt-7 hidden space-y-4 text-sm text-white/75 lg:block">
          {["Revisá el orden de lectura del PDF", "Detectá secciones y fechas difíciles de identificar", "Mejorá un fragmento con IA si lo necesitás"].map(item =>
            <li className="flex items-center gap-3" key={item}><Check className="size-4 text-violet-300" />{item}</li>)}
        </ul>
      </header>
      <CvAnalyzer />
    </div>
    <section className="mx-auto max-w-3xl border-t border-white/10 px-4 py-10 sm:px-6">
      <h2 className="mb-5 text-2xl font-semibold tracking-tight">Ejemplo de análisis de un CV y una oferta</h2>
      <div className="space-y-3 text-base leading-7 text-white/75">
        <p>Un aviso de recepción pide «agenda de turnos, Excel y atención telefónica». Tu CV dice «Organicé la agenda de turnos en Excel y atendí llamadas».</p>
        <p>El informe detecta «agenda», «turnos» y «Excel». Puede marcar «atención telefónica» para revisar porque usaste otras palabras. Si refleja tu tarea, podés escribir «Atención telefónica a pacientes y gestión de la agenda de turnos en Excel».</p>
        <p>Si el aviso también pide un programa que nunca usaste, dejalo fuera. Una palabra ausente puede indicar un sinónimo o un requisito que todavía no cumplís.</p>
        <Link className="inline-block text-[#C4B5FD] underline underline-offset-4" href="/comparar/cv-ats-vs-cv-convencional">Comparar el orden de lectura de dos formatos de CV</Link>
      </div>
      <h2 className="mb-5 mt-10 text-2xl font-semibold tracking-tight">Cómo interpretar tu informe</h2>
      {questions.map(([q, a]) => <details key={q} className="group border-b border-white/10 py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium">{q}<ChevronDown className="size-4 shrink-0 group-open:rotate-180" /></summary>
        <p className="mt-3 text-sm leading-6 text-white/70">{a}</p>
      </details>)}
      <div className="mt-7 flex flex-wrap gap-5 text-sm text-[#C4B5FD] underline underline-offset-4">
        <Link href="/blog/como-hacer-un-cv-ats">Cómo preparar un CV para ATS</Link>
        <Link href="/herramientas/generador-habilidades-cv">Generar habilidades</Link>
        <Link href="/privacidad">Privacidad</Link>
      </div>
    </section>
  </div>;
}
