import { describe, expect, it } from "vitest";

import {
  CreatePaymentSchema,
  GenerateCVInputSchema,
  TemplateSchema,
} from "../lib/schemas/cv";

describe("GenerateCVInputSchema", () => {
  it("normaliza foto_url vacia y aplica language por defecto", () => {
    const result = GenerateCVInputSchema.parse({
      foto_url: "",
      nombre: "  Juan Perez  ",
      puesto: "Desarrollador",
      contacto: "juan@example.com",
      sobreMi: "Desarrollador con experiencia en productos digitales.",
      experiencia:
        "Trabaje en equipos de producto construyendo interfaces y flujos internos.",
      formacion: "Tecnicatura en programacion.",
      habilidades: "TypeScript, React",
      idiomas: "Español",
    });

    expect(result.language).toBe("es");
    expect(result.foto_url).toBeUndefined();
    expect(result.nombre).toBe("Juan Perez");
    expect(result.informacionAdicional).toBe("");
  });

  it.each([undefined, "", "Muy corto"])("acepta perfil automático o notas breves (%s)", (sobreMi) => {
    const result = GenerateCVInputSchema.safeParse({
      nombre: "Juan Perez",
      puesto: "Desarrollador",
      contacto: "juan@example.com",
      sobreMi,
      experiencia:
        "Trabaje en equipos de producto construyendo interfaces y flujos internos.",
      formacion: "Tecnicatura en programacion.",
      habilidades: "TypeScript, React",
      idiomas: "Español",
    });

    expect(result.success).toBe(true);
    if (result.success) expect(result.data.sobreMi).toBe(sobreMi ?? "");
  });

  it("permite omitir formacion e idiomas", () => {
    const result = GenerateCVInputSchema.safeParse({
      nombre: "Juan Perez",
      puesto: "Operario",
      contacto: "Salta, Argentina - juan@example.com",
      sobreMi: "Perfil responsable con experiencia en tareas operativas.",
      experiencia:
        "Realice tareas de deposito, control de stock y orden del sector.",
      formacion: "",
      habilidades: "Trabajo en equipo, orden y puntualidad",
      idiomas: "",
    });

    expect(result.success).toBe(true);
  });

  it("acepta las nuevas plantillas ATS", () => {
    expect(TemplateSchema.parse("modern-ats")).toBe("modern-ats");
    expect(TemplateSchema.parse("operative-ats")).toBe("operative-ats");
  });

  it("permite reanudar un pago usando solo el cvId", () => {
    const result = CreatePaymentSchema.safeParse({
      cvId: "91f03f57-700f-42e5-906c-339238c30ca1",
      language: "es",
    });

    expect(result.success).toBe(true);
  });

  it("acepta un email de entrega válido para checkout invitado", () => {
    const result = CreatePaymentSchema.safeParse({
      cvId: "91f03f57-700f-42e5-906c-339238c30ca1",
      contactEmail: "persona@example.com",
      language: "es",
    });

    expect(result.success).toBe(true);
  });

  it("rechaza un email de entrega inválido", () => {
    const result = CreatePaymentSchema.safeParse({
      cvId: "91f03f57-700f-42e5-906c-339238c30ca1",
      contactEmail: "email-invalido",
      language: "es",
    });

    expect(result.success).toBe(false);
  });

  it("rechaza un pago nuevo sin CV ni plantilla", () => {
    expect(CreatePaymentSchema.safeParse({ language: "es" }).success).toBe(false);
  });
});
