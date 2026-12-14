// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { readCvPdf } from "@/lib/read-cv-pdf";

const { getDocument } = vi.hoisted(() => ({ getDocument: vi.fn() }));
vi.mock("pdfjs-dist", () => ({ GlobalWorkerOptions: {}, getDocument }));
const pdf = new File(["%PDF-1.4"], "ejemplo.pdf");

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

it("descarta archivos sin cabecera PDF antes de abrir el documento", async () => {
  await expect(readCvPdf(new File(["texto"], "ejemplo.pdf"))).rejects.toThrow("PDF válido");
  expect(getDocument).not.toHaveBeenCalled();
});

it("interrumpe una lectura bloqueada aunque el cierre del lector no responda", async () => {
  vi.useFakeTimers();
  const pending = new Promise<never>(() => {});
  const destroy = vi.fn(() => pending);
  getDocument.mockReturnValueOnce({ promise: pending, destroy });
  const check = expect(readCvPdf(pdf)).rejects.toThrow("tardó demasiado");
  await vi.waitFor(() => expect(getDocument).toHaveBeenCalledOnce());
  await vi.advanceTimersByTimeAsync(20000);
  await check;
  expect(destroy).toHaveBeenCalledOnce();
});

it("limita las páginas y libera el PDF antes de extraer texto", async () => {
  const destroy = vi.fn(async () => {});
  getDocument.mockReturnValueOnce({ promise: Promise.resolve({ numPages: 11 }), destroy });
  await expect(readCvPdf(pdf)).rejects.toThrow("10 páginas");
  expect(destroy).toHaveBeenCalledOnce();
});
