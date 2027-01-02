import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { MarketingPage } from "../components/seo/MarketingPage";
import MiningPage from "../app/cv-para-mineria/page";
import CleaningPage from "../app/cv-para-limpieza/page";
import StockPage from "../app/cv-para-repositor/page";
import { getCvFormContext } from "@/lib/cv-form-context";
import ReceptionPage from "../app/cv-para-recepcionista/page";
import FirstReceptionPage from "../app/cv-para-recepcionista-sin-experiencia/page";
import AtsComparison from "../app/comparar/cv-ats-vs-cv-convencional/page";
import OperatorPage from "../app/cv-para-operario/page";
import CashierPage from "../app/cv-para-cajero/page";
import AdminPage from "../app/cv-para-administrativo/page";
import FirstAdminPage from "../app/cv-para-administrativo-sin-experiencia/page";
import SecurityPage from "../app/cv-para-seguridad/page";
import FirstSecurityPage from "../app/cv-para-seguridad-sin-experiencia/page";
import CustomerServicePage from "../app/cv-para-atencion-al-cliente/page";
import FirstCustomerServicePage from "../app/cv-atencion-al-cliente-sin-experiencia/page";
import FirstCvPage from "../app/curriculum-sin-experiencia/page";
import DirectoryPage from "../app/curriculum-vitae-ejemplo/page";
import { publicSeoRoutes } from "@/lib/seo-routes";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

// Regional pricing is outside this server-rendered ordering regression.
vi.mock("@/components/CommercialOffer", () => ({ CommercialOffer: () => null }));
vi.mock("@/components/seo/LandingOffer", () => ({ LandingOffer: () => null }));

const pages = [MiningPage, OperatorPage, CashierPage, AdminPage, FirstAdminPage, FirstSecurityPage, FirstCustomerServicePage, FirstCvPage, ReceptionPage, FirstReceptionPage, AtsComparison];

describe("segunda intervención editorial", () => {
  it.each([SecurityPage, CustomerServicePage])("mantiene enlaces, CTA y texto accesible sin JavaScript: %s", (Page) => {
    const element = Page();
    const root = render(element, false);
    expect(root.querySelectorAll("h1")).toHaveLength(1);
    expect(root.querySelector("article")?.textContent).toContain("Son ejemplos de redacción");
    expect(root.querySelector("article")?.textContent).toContain("corchetes");
    const ids = Array.from(root.querySelectorAll("[id]")).map(node => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const link of root.querySelectorAll<HTMLAnchorElement>("a[href]")) {
      const href = link.getAttribute("href")!;
      if (href.startsWith("#")) expect(ids).toContain(href.slice(1));
    }
    for (const link of element.props.relatedLinks) {
      expect(existsSync(resolve("app", link.href.slice(1), "page.tsx"))).toBe(true);
    }
    const ctas = root.querySelectorAll<HTMLAnchorElement>('a[href*="cta_label="]');
    expect(ctas.length).toBeGreaterThan(0);
    for (const cta of ctas) {
      const url = new URL(cta.getAttribute("href")!, "https://vitaespark.com");
      expect(url.searchParams.get("landing_path")).toBe(element.props.path);
      expect(url.searchParams.get("source_type")).toBe("landing");
      expect(url.searchParams.get("role")).toBeTruthy();
    }
  });
});

function render(page: ReturnType<typeof MiningPage>, prioritizeExample: boolean) {
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(
    createElement(MarketingPage, { ...page.props, prioritizeExample }),
  );
  return container;
}

describe("professional SEO examples", () => {
  it("enlaza cada modelo de puesto desde el directorio sin necesitar JavaScript", () => {
    const root = render(DirectoryPage(), true);
    const hrefs = [...root.querySelectorAll('nav[aria-label="Ejemplos por puesto"] a')].map(a => a.getAttribute("href"));
    const positions = publicSeoRoutes.filter(path => path.startsWith("/cv-") && !["/cv-profesional", "/cv-para-primer-empleo"].includes(path));
    expect(hrefs.sort()).toEqual(positions.sort());
  });

  it.each([[FirstSecurityPage, 1], [FirstCustomerServicePage, 1], [MiningPage, 2]] as const)(
    "ofrece muestras PDF públicas separadas del CV personalizado en %s", (Page, expected) => {
      const root = render(Page(), true);
      const downloads = [...root.querySelectorAll("a[download]")];
      expect(downloads).toHaveLength(expected);
      for (const sample of downloads) {
        const href = sample.getAttribute("href")!;
        expect(href).toMatch(/^\/cv-examples\/cv-[a-z-]+\.pdf$/);
        expect(existsSync(resolve("public", href.slice(1)))).toBe(true);
      }
    },
  );
  it.each([
    [MiningPage, "Ayudante de mina", "operative-ats", "Preparé herramientas"],
    [CleaningPage, "Personal de limpieza de oficinas", "elegance", "Limpié oficinas"],
    [StockPage, "Repositor/a de supermercado", "elegance", "Repuse mercadería"],
    [SecurityPage, "Vigilador/a", "operative-ats", "Controlé el acceso"],
  ] as const)("abre el modelo de %s con sugerencias y sin datos ficticios", (Page, role, template, task) => {
    const page = Page();
    const root = render(page, Boolean(page.props.prioritizeExample));
    const link = root.querySelector<HTMLAnchorElement>('article a[href*="personalize_example_"]')!;
    const url = new URL(link.getAttribute("href")!, "https://vitaespark.com");
    expect(url.pathname).toBe("/crear");
    expect(url.searchParams.get("landing_path")).toBe(page.props.path);
    expect(url.searchParams.get("role")).toBe(role);
    expect(url.searchParams.get("template")).toBe(template);
    expect(url.searchParams.has("experiencia")).toBe(false);
    expect(getCvFormContext(role, "es").taskOptions.join(" ")).toContain(task);
  });
  it.each([MiningPage, OperatorPage])("muestra los tres perfiles por función sin JavaScript: %s", (Page) => {
    const root = render(Page(), true);
    const examples = root.querySelectorAll('article [aria-label="Ejemplos por puesto"] details');
    expect(examples).toHaveLength(3);
    for (const example of examples) {
      expect(example.querySelector("summary")?.textContent).toBeTruthy();
      const href = example.querySelector("a")!.getAttribute("href")!;
      expect(new URL(href, "https://vitaespark.com").searchParams.get("role")).toBe(example.querySelector("summary")!.textContent);
      expect(Array.from(example.querySelectorAll("strong"), el => el.textContent))
        .toEqual(["Perfil profesional", "Experiencia", "Habilidades"]);
    }
  });
  it.each([
    [FirstAdminPage, "Administrativo/a"],
    [FirstSecurityPage, "Personal de seguridad"],
  ] as const)("conserva el puesto y la intención de primer empleo en %s", (Page, role) => {
    const element = Page();
    const root = render(element, true);
    const links = root.querySelectorAll<HTMLAnchorElement>('a[href^="/crear?"]');
    expect(links.length).toBeGreaterThanOrEqual(2);
    for (const link of links) {
      const params = new URL(link.getAttribute("href")!, "https://vitaespark.com").searchParams;
      expect(params.get("intent")).toBe("first-job");
      expect(params.get("role")).toBe(role);
      expect(params.get("landing_path")).toBe(element.props.path);
    }
    expect(existsSync(resolve("public", element.props.exampleImage.src.slice(1)))).toBe(true);
  });
  it("links the public mining example separately from the personalized CV", () => {
    const root = render(MiningPage(), true);
    const sample = root.querySelector<HTMLAnchorElement>("a[download]");
    expect(sample?.getAttribute("href")).toBe("/cv-examples/cv-ayudante-de-mina.pdf");
    expect(existsSync(resolve("public", sample!.getAttribute("href")!.slice(1)))).toBe(true);
    expect(root.querySelector('a[href^="/crear?"]')).not.toBeNull();
  });
  it.each(pages)("prioritizes the example without losing content or tracked CTAs: %s", (Page) => {
    const element = Page();
    expect(element.props.prioritizeExample).toBe(true);
    const current = render(element, true);
    const previousOrder = render(element, false);
    const article = current.querySelector("article")!;
    const exampleHeading = article.querySelector("h2")!;
    expect(exampleHeading.textContent).toBe(element.props.sections[0].title);
    expect(article.firstElementChild?.contains(exampleHeading)).toBe(true);
    expect(current.querySelectorAll(`[id="${exampleHeading.id}"]`)).toHaveLength(1);
    expect(current.querySelector(`a[href="#${exampleHeading.id}"]`)?.textContent)
      .toContain(element.props.exampleLinkLabel ?? "Ver modelo completo en texto");
    expect(current.querySelectorAll("h1")).toHaveLength(1);
    expect(current.querySelectorAll("h2")).toHaveLength(previousOrder.querySelectorAll("h2").length);
    const trackedLinks = (root: Element) => Array.from(root.querySelectorAll('a[href*="cta_label="]'))
      .map(link => ({ href: link.getAttribute("href"), text: link.textContent }))
      // El botón de personalización se mueve junto con su ejemplo.
      .sort((a, b) => a.href!.localeCompare(b.href!));
    expect(trackedLinks(current)).toEqual(trackedLinks(previousOrder));
    for (const section of element.props.sections) {
      for (const paragraph of section.paragraphs) {
        expect(article.textContent).toContain(paragraph);
      }
    }
    expect(previousOrder.querySelector("article")?.firstElementChild?.tagName).toBe("HEADER");
    expect(previousOrder.querySelector('a[href="#guia"]')?.textContent).toContain("Ver la guía");
    expect(previousOrder.querySelector("h2.scroll-mt-24")).toBeNull();
  });
});
