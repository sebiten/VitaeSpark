import React, { act, createElement as h } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CVFormStep from "@/components/CVFormStep";
import { recordAnalyticsEvent } from "@/lib/analytics-events";
import { previewCv, previewDraft } from "./fixtures/preview-cv";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));
vi.mock("@/lib/analytics-events", () => ({ recordAnalyticsEvent: vi.fn() }));
vi.mock("@/utils/supabase/client", () => ({ createClient: () => ({}) }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("motion/react", () => ({ AnimatePresence: ({ children }: { children: React.ReactNode }) => children, motion: { section: ({ children }: { children: React.ReactNode }) => h("section", null, children) } }));

let root: Root;
let host: HTMLDivElement;
beforeEach(() => { vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true); host = document.createElement("div"); document.body.append(host); root = createRoot(host); });
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });
async function click(text: string) {
  const button = [...host.querySelectorAll("button")].find((el) => el.textContent?.includes(text));
  expect(button, text).toBeTruthy();
  await act(async () => button!.click());
}

it.each([
  ["Excel y requisito confidencial", "generate_cv_tailored", ["excel"]],
  ["SAP confidencial", "generate_cv_unmatched", undefined],
  ["", "generate_cv_general", undefined],
] as const)("separa el aviso local, términos y medición de %s", async (vacancy, label, terms) => {
  const generate = vi.fn(async (_url: string, _options: RequestInit) => new Response(JSON.stringify({ cv: previewCv })));
  vi.stubGlobal("fetch", generate);
  await act(async () => root.render(h(CVFormStep, {
    template: "elegance", language: "es", draftData: {
      ...previewDraft.data, vacancy, experienceMode: "no-experience", experiencia: "SAP",
    },
    onGenerated: vi.fn(), onDraftChange: vi.fn(), fotoUrl: null, onFotoUrlChange: vi.fn(),
    onGuestPhotoPrepared: vi.fn(), onGuestPhotoDiscarded: vi.fn(), onChangeTemplate: vi.fn(), onResumeActionConsumed: vi.fn(),
  })));
  await click("Continuar a");
  expect(host.querySelector<HTMLTextAreaElement>("#vacancy")!.value).toBe(vacancy);
  await click(terms ? "Generar CV adaptado" : "Generar CV");
  const body = JSON.parse(String(generate.mock.calls[0][1].body));
  expect(body.vacancyTerms).toEqual(terms);
  expect(body).toMatchObject({ nombre: "", contacto: "", deferPersonalDetails: true });
  expect(body).not.toHaveProperty("vacancy");
  expect(JSON.stringify(body)).not.toContain("confidencial");
  expect(recordAnalyticsEvent).toHaveBeenLastCalledWith(expect.objectContaining({ step_id: "experience", cta_label: label }));
  expect(JSON.stringify(vi.mocked(recordAnalyticsEvent).mock.calls)).not.toContain("confidencial");
});

it("permite llegar a una vista previa sin datos de contacto y sin escribir en el primer empleo", async () => {
  const onGenerated = vi.fn();
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ cv: previewCv }))));
  await act(async () => root.render(h(CVFormStep, {
    template: "elegance", language: "es", draftData: {
      ...previewDraft.data, puesto: "", nombre: "", contacto: "", habilidades: "", experiencia: "", sobreMi: "", experienceMode: "with-experience",
    },
    onGenerated, onDraftChange: vi.fn(), fotoUrl: null, onFotoUrlChange: vi.fn(),
    onGuestPhotoPrepared: vi.fn(), onGuestPhotoDiscarded: vi.fn(), onChangeTemplate: vi.fn(), onResumeActionConsumed: vi.fn(),
  })));
  await click("Continuar a");
  expect(host.textContent).toContain("El puesto es obligatorio");
  await click("Cajero/a");
  await click("Continuar a");
  expect(host.textContent).toContain("Elegí una tarea");
  await act(async () => host.querySelector<HTMLInputElement>('input[value="no-experience"]')!.click());
  expect(host.textContent).toContain("Elegí o escribí una habilidad");
  await click("Manejo de caja");
  await click("Generar CV");
  expect(onGenerated).toHaveBeenCalledWith(expect.objectContaining({nombre:"", contacto:[]}));
});

it.each(["es", "en"] as const)("conserva texto al alternar, envía solo elección activa y agrega solo habilidades elegidas (%s)", async (language) => {
  const onDraftChange = vi.fn();
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ cv: { ...previewCv, experiencia: [] } })));
  vi.stubGlobal("fetch", fetchMock);
  await act(async () => root.render(h(CVFormStep, {
    template: "harvard", language, draftData: { ...previewDraft.data, puesto: language === "en" ? "Cashier" : "Cajero/a", experiencia: "Atendí consultas reales en un comercio familiar.", habilidades: "", experienceMode: "with-experience" },
    onGenerated: vi.fn(), onDraftChange, fotoUrl: null, onFotoUrlChange: vi.fn(), onGuestPhotoPrepared: vi.fn(), onGuestPhotoDiscarded: vi.fn(), onChangeTemplate: vi.fn(), onResumeActionConsumed: vi.fn(),
  })));
  const next = language === "en" ? "Continue to" : "Continuar a";
  expect(host.textContent).toContain("1/3");
  await click(next);
  expect(host.textContent).toContain("2/3");
  const toggle = async (mode: string) => act(async () => host.querySelector<HTMLInputElement>(`input[value="${mode}"]`)!.click());
  await toggle("no-experience");
  expect(host.querySelector("#experiencia")).toBeNull();
  await toggle("with-experience");
  expect(host.querySelector<HTMLTextAreaElement>("#experiencia")?.value).toBe("Atendí consultas reales en un comercio familiar.");
  await toggle("no-experience");
  expect(host.querySelector<HTMLTextAreaElement>("#habilidades")?.value).toBe("");
  await click(language === "en" ? "Cash handling" : "Manejo de caja");
  expect(host.querySelector<HTMLTextAreaElement>("#habilidades")?.value).toBe(language === "en" ? "Cash handling" : "Manejo de caja");
  await click(language === "en" ? "Generate resume" : "Generar CV");
  expect(fetchMock).toHaveBeenCalledTimes(1);
  const options = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
  expect(JSON.parse(options[1].body as string)).toMatchObject({ experiencia: "", experienceMode: "no-experience", formacion: "", habilidades: language === "en" ? "Cash handling" : "Manejo de caja" });
  expect(onDraftChange.mock.lastCall?.[0]).toMatchObject({ experiencia: "Atendí consultas reales en un comercio familiar.", experienceMode: "no-experience" });
});

it("personaliza el modelo sin copiar experiencia, conserva selecciones al volver y genera sin perfil escrito", async () => {
  const generate = vi.fn(async () => new Response(JSON.stringify({ cv: previewCv })));
  vi.stubGlobal("fetch", generate);
  const onGenerated = vi.fn();
  await act(async () => root.render(h(CVFormStep, {
    template: "elegance", language: "es", draftData: {
      ...previewDraft.data, puesto: "Repositor/a de supermercado", sobreMi: "", experiencia: "",
      habilidades: "", experienceMode: "with-experience",
    },
    onGenerated, onDraftChange: vi.fn(), fotoUrl: null, onFotoUrlChange: vi.fn(),
    onGuestPhotoPrepared: vi.fn(), onGuestPhotoDiscarded: vi.fn(), onChangeTemplate: vi.fn(), onResumeActionConsumed: vi.fn(),
  })));
  await click("Continuar a");
  const experience = () => host.querySelector<HTMLTextAreaElement>("#experiencia")!.value;
  expect(experience()).toBe("");
  await click("Generar CV");
  expect(generate).not.toHaveBeenCalled();
  await click("Repuse mercadería");
  await click("Recibí pedidos");
  await click("Recibí pedidos");
  await click("Control de stock");
  await click("Volver");
  await click("Continuar a");
  expect(experience()).toBe("Repuse mercadería en góndolas.");
  await click("Generar CV");
  expect(generate).toHaveBeenCalledOnce();
  const [, request] = generate.mock.calls[0] as unknown as [string, RequestInit];
  expect(JSON.parse(String(request.body))).toMatchObject({
    experiencia: "Repuse mercadería en góndolas.", habilidades: "Control de stock", sobreMi: "",
  });
  expect(onGenerated).toHaveBeenCalledWith(previewCv);
});
