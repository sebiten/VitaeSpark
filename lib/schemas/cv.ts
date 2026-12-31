import { MAX_VACANCY_TERMS } from "../cv-analysis";
import { z } from "zod";
import { CV_TEMPLATE_IDS } from "../cv-templates";

const optionalPhotoUrl = z.preprocess((value) => {
  if (
    value === "" ||
    value === null ||
    value === undefined ||
    value === "undefined"
  ) {
    return undefined;
  }

  return value;
}, z
  .string()
  .url()
  .refine((value) => {
    const protocol = new URL(value).protocol;
    return protocol === "https:" || protocol === "http:";
  }, "La foto debe usar una URL remota segura")
  .optional());

const boundedText = (min: number, max: number) =>
  z.string().trim().min(min).max(max);

export const TemplateSchema = z.enum(CV_TEMPLATE_IDS);

export const LandingAttributionSchema = z
  .object({
    landing_path: z.string().trim().max(240).optional(),
    cta_label: z.string().trim().max(120).optional(),
    source_type: z.enum(["landing", "blog", "tool"]).optional(),
    landing_ts: z.number().optional(),
    utm_source: z.string().trim().max(120).optional(),
    utm_medium: z.string().trim().max(120).optional(),
    utm_campaign: z.string().trim().max(120).optional(),
    utm_content: z.string().trim().max(120).optional(),
    session_id: z.string().uuid().optional(),
  })
  .optional();

export const GenerateCVInputSchema = z.object({
  language: z.enum(["es", "en"]).optional().default("es"),
  foto_url: optionalPhotoUrl,
  template: TemplateSchema.optional(),
  attribution: LandingAttributionSchema,
  vacancyTerms: z.array(z.string().max(40).regex(/^[a-z0-9]+[+#]*$/)).max(MAX_VACANCY_TERMS).optional(),
  deferPersonalDetails: z.boolean().optional(),
  nombre: boundedText(0, 120),
  puesto: boundedText(1, 140),
  contacto: boundedText(0, 1200),
  sobreMi: z.string().trim().max(1600).optional().default(""),
  experienceMode: z.enum(["with-experience", "no-experience"]).optional().default("with-experience"),
  experiencia: z.string().trim().max(5000).optional().default(""),
  formacion: z.string().trim().max(2400).optional().default(""),
  habilidades: boundedText(1, 1800),
  idiomas: z.string().trim().max(600).optional().default(""),
  informacionAdicional: z.string().trim().max(1600).optional().default(""),
}).superRefine((data, context) => {
  if (data.deferPersonalDetails) {
    if (data.nombre || data.contacto) context.addIssue({ code: z.ZodIssueCode.custom, path: ["deferPersonalDetails"], message: "Omití los datos personales en la vista previa" });
  } else {
    for (const field of ["nombre", "contacto"] as const) {
      if (!data[field]) context.addIssue({ code: z.ZodIssueCode.custom, path: [field], message: "Campo obligatorio" });
    }
  }
  if (data.experienceMode === "with-experience" && data.experiencia.length < 20) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["experiencia"], message: "Describí un antecedente real (al menos 20 caracteres)" });
  }
}).transform((data) => ({
  ...data,
  experiencia: data.experienceMode === "no-experience" ? "" : data.experiencia,
}));

export const CVSchema = z.object({
  foto_url: optionalPhotoUrl,
  nombre: boundedText(1, 120),
  puesto: boundedText(1, 140),
  sobreMi: boundedText(1, 900),
  contacto: z.array(boundedText(1, 240)).min(1).max(8),
  experiencia: z
    .array(
      z.object({
        cargo: boundedText(1, 140),
        empresa: z.string().trim().max(140),
        fechas: z.string().trim().max(80),
        ubicacion: z.string().trim().max(120),
        logros: z.array(boundedText(1, 320)).min(1).max(4),
      })
    )
    .max(8),
  formacion: z
    .array(
      z.object({
        institucion: z.string().trim().max(180),
        titulo: z.string().trim().max(180),
        fechas: z.string().trim().max(80),
        ubicacion: z.string().trim().max(120),
      })
    )
    .max(6),
  habilidades: z.array(boundedText(1, 80)).min(1).max(32),
  idiomas: z.array(boundedText(1, 80)).max(8),
  informacionAdicional: z.array(boundedText(1, 240)).max(8),
});

// Solo para la vista previa local. El pago y el guardado definitivo exigen CVSchema.
export const CVPreviewSchema = CVSchema.extend({
  nombre: boundedText(0, 120),
  contacto: z.array(boundedText(1, 240)).max(8),
});

export function contactLines(value: string) {
  return value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

export const CreatePaymentSchema = z.object({
  purchaseKey: z.string().uuid().optional(),
  cvId: z.string().uuid().optional(),
  cvData: CVSchema.optional(),
  template: TemplateSchema.optional(),
  contactEmail: z.string().trim().email().max(320).optional(),
  language: z.enum(["es", "en"]).optional().default("es"),
  attribution: LandingAttributionSchema,
}).superRefine((data, context) => {
  if (!data.cvId && !data.cvData) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["cvData"],
      message: "El CV es obligatorio para iniciar un pago nuevo",
    });
  }

  if (!data.cvId && !data.template) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["template"],
      message: "La plantilla es obligatoria para iniciar un pago nuevo",
    });
  }
});
