import { writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

type Sample = {
  file: string;
  name: string;
  role: string;
  city: string;
  sections: [string, string[]][];
};

const samples: Sample[] = [
  {
    file: "atencion-al-cliente-sin-experiencia",
    name: "Lucía Medina",
    role: "Atención al cliente en mostrador",
    city: "Rosario, Santa Fe",
    sections: [
      ["Perfil profesional", [
        "Busco mi primer empleo en atención al público. En las jornadas de orientación de mi escuela recibí a las familias, respondí consultas y registré las preguntas que necesitaban seguimiento.",
      ]],
      ["Voluntariado escolar", [
        "Jornadas de orientación   /   Escuela del Parque   /   Marzo de 2026",
        "Consulté la lista de actividades para indicar a las familias el aula y el horario de cada charla.",
        "Anoté las consultas sobre documentación en una planilla y las derivé a secretaría al terminar cada jornada.",
        "Cuando cambió una actividad de sala, actualicé el cartel de entrada y avisé al equipo de recepción.",
      ]],
      ["Formación", ["Bachiller en Economía y Administración   /   Escuela del Parque, 2025"]],
      ["Habilidades", ["Atención presencial, explicación de instrucciones y registro de consultas en Google Sheets. Uso de correo electrónico y calendario compartido."]],
      ["Disponibilidad", ["Lunes a viernes de 8 a 16 y sábados por la mañana."]],
    ],
  },
  {
    file: "vigilante-sin-experiencia",
    name: "Andrés Torres",
    role: "Vigilante de seguridad",
    city: "Bogotá",
    sections: [
      ["Perfil laboral", [
        "Busco mi primer puesto como vigilante de seguridad. He colaborado en la recepción de asistentes a eventos barriales, la verificación de listas y la comunicación de novedades al coordinador.",
      ]],
      ["Voluntariado", [
        "Apoyo en eventos   /   Centro Cultural El Cedro   /   Marzo a junio de 2026",
        "Revisé los nombres de los asistentes en el listado de inscripción y orienté a cada persona hacia la sala correspondiente.",
        "Consulté con el responsable cuando un nombre faltaba o aparecía dos veces. Registré las correcciones autorizadas en la planilla.",
        "Al finalizar mi turno, entregué el registro y expliqué al siguiente voluntario qué consultas quedaban pendientes.",
      ]],
      ["Formación", ["Bachiller académico   /   Colegio El Cedro, 2025"]],
      ["Habilidades", ["Verificación de datos, registro escrito de novedades, atención al público y comunicación de incidencias. Manejo básico de hojas de cálculo."]],
      ["Disponibilidad", ["De lunes a sábado en turnos de mañana o tarde. Incorporación inmediata."]],
    ],
  },
  {
    file: "ayudante-de-mina-primer-empleo",
    name: "Sofía Carrizo",
    role: "Ayudante de mina",
    city: "San Juan, Argentina",
    sections: [
      ["Perfil profesional", [
        "Técnica electromecánica en busca de mi primer empleo en minería. En el taller escolar preparé materiales para las prácticas, llevé el registro de herramientas y colaboré en la organización del puesto de trabajo.",
      ]],
      ["Prácticas de taller", [
        "Proyecto académico   /   Escuela Técnica del Oeste   /   Marzo a noviembre de 2026",
        "Revisé con el docente la lista de materiales de cada práctica y preparé los insumos para los equipos de trabajo.",
        "Registré en una planilla los préstamos de herramientas y comprobé las devoluciones al finalizar la clase.",
        "Comuniqué al docente los faltantes detectados y dejé las observaciones por escrito para el grupo siguiente.",
      ]],
      ["Formación", ["Técnica en Electromecánica   /   Escuela Técnica del Oeste, 2026"]],
      ["Habilidades", ["Identificación de herramientas manuales, lectura de órdenes de trabajo, control de inventario en planillas y comunicación de novedades."]],
      ["Disponibilidad", ["Residencia en San Juan capital. Disponibilidad para viajar y trabajar en turnos rotativos."]],
    ],
  },
];

for (const sample of samples) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(sample.role + " | Ejemplo de CV sin experiencia");
  pdf.setAuthor("VitaeSpark");
  pdf.setLanguage("es");
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const page = pdf.addPage([595, 842]);
  const ink = rgb(0.09, 0.13, 0.2);
  const accent = rgb(0.23, 0.19, 0.59);
  const muted = rgb(0.29, 0.33, 0.42);
  const rule = (y: number) => page.drawLine({ start: { x: 48, y }, end: { x: 547, y }, thickness: 0.7, color: rgb(0.78, 0.8, 0.87) });
  let y = 793;
  function paragraph(value: string, size: number, leading: number, font = regular, color = ink) {
    let line = "";
    for (const word of value.split(" ")) {
      const next = line ? line + " " + word : word;
      if (font.widthOfTextAtSize(next, size) > 496) {
        page.drawText(line, { x: 48, y, size, font, color });
        y -= leading;
        line = word;
      } else line = next;
    }
    page.drawText(line, { x: 48, y, size, font, color });
    y -= leading;
  }
  paragraph(sample.name, 28, 28, bold);
  paragraph(sample.role, 16, 25, bold, accent);
  paragraph(sample.city + "    /    [Teléfono]    /    [Correo electrónico]", 11, 20, regular, muted);
  rule(y);
  for (const [index, [heading, lines]] of sample.sections.entries()) {
    y -= 28;
    paragraph(heading.toUpperCase(), 11, 23, bold, accent);
    lines.forEach((line, i) => {
      paragraph(line, 11.6, 17.5, index === 1 && i === 0 ? bold : regular);
      if (i < lines.length - 1) y -= 7;
    });
  }
  if (y < 68) throw new Error(sample.file + " supera el espacio de la página");
  rule(61);
  y = 41;
  paragraph("Ejemplo ficticio de VitaeSpark    /    Reemplazá los datos y conservá solo tus antecedentes reales.", 9.5, 12, regular, muted);
  await writeFile(new URL("../public/cv-examples/cv-" + sample.file + ".pdf", import.meta.url), await pdf.save());
}
