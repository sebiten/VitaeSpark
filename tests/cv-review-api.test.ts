// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "@/app/api/tools/cv-review/route";

const { create, protect } = vi.hoisted(() => ({ create: vi.fn(), protect: vi.fn() }));
vi.mock("@/lib/arcjet", () => ({ aj: { withRule: vi.fn().mockReturnThis(), protect } }));
vi.mock("@arcjet/next", () => ({ fixedWindow: vi.fn(), shield: vi.fn() }));
vi.mock("openai", () => ({ default: class { chat = { completions: { create } }; } }));

const excerpt = "Anotaba turnos y respondía consultas en el mostrador.";
const request = (body: unknown) => POST(new NextRequest("http://localhost/api/tools/cv-review", { method: "POST", body: JSON.stringify(body) }));
beforeEach(() => {
  vi.stubEnv("ARCJET_KEY", "testing");
  vi.stubEnv("OPENAI_TOOLS_API_KEY", "testing");
  vi.stubEnv("CV_REVIEW_AI_ENABLED", "true");
  protect.mockResolvedValue({ isDenied: () => false, isErrored: () => false });
});
afterEach(() => vi.unstubAllEnvs());

it.each([{ excerpt: "corto" }, { excerpt: excerpt + " ana@example.com" }, { excerpt: excerpt + " 11 5555 1234" }, { excerpt, cv: "otro texto" }])("rechaza datos no permitidos", async body => {
  expect((await request(body)).status).toBe(400);
  expect(create).not.toHaveBeenCalled();
});
it("respeta los límites y no llama al modelo cuando no se pueden comprobar", async () => {
  protect.mockResolvedValueOnce({ isErrored: () => false, isDenied: () => true, reason: { isRateLimit: () => true } });
  expect((await request({ excerpt })).status).toBe(429);
  protect.mockResolvedValueOnce({ isErrored: () => true });
  expect((await request({ excerpt })).status).toBe(503);
  expect(create).not.toHaveBeenCalled();
});
it("valida el resultado y evita guardar la respuesta", async () => {
  const result = { observation: "Describí el tipo de actividad.", rewrite: "Registré turnos y atendí consultas en mostrador." };
  create.mockResolvedValue({ choices: [{ message: { content: JSON.stringify(result) } }] });
  const response = await request({ excerpt });
  expect(response.headers.get("Cache-Control")).toBe("no-store");
  expect(await response.json()).toEqual(result);
  expect(create.mock.calls[0][0]).toMatchObject({ store: false });
  expect(JSON.parse(create.mock.calls[0][0].messages[1].content)).toEqual({ excerpt });
});
it("descarta respuestas inválidas", async () => {
  create.mockResolvedValue({ choices: [{ message: { content: "{}" } }] });
  expect((await request({ excerpt })).status).toBe(422);
});
