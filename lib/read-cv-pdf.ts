import { MAX_CV_BYTES, MAX_CV_LENGTH } from "./cv-analysis";

export async function readCvPdf(file: File) {
  if (file.size > MAX_CV_BYTES) throw new Error("El PDF supera los 5 MB. Pegá el texto o elegí un archivo más chico.");
  const data = new Uint8Array(await file.arrayBuffer());
  if (!new TextDecoder().decode(data.subarray(0, 1024)).includes("%PDF-")) {
    throw new Error("Elegí un PDF válido o pegá el texto de tu CV.");
  }

  const pdf = await import("pdfjs-dist");
  pdf.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  const task = pdf.getDocument({ data, disableFontFace: true, useSystemFonts: true, useWorkerFetch: false, useWasm: false });
  async function extractText() {
    const doc = await task.promise;
    if (doc.numPages > 10) throw new Error("El PDF tiene más de 10 páginas. Pegá solo las secciones del CV.");
    let text = "";
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      for (const item of content.items) {
        if (!("str" in item)) continue;
        text += item.str + (item.hasEOL ? "\n" : " ");
        if (text.length > MAX_CV_LENGTH) throw new Error("El documento es muy largo. Pegá una versión más corta.");
      }
      text += "\n";
      page.cleanup();
    }
    return { text: text.replace(/[ \t]+/g, " ").trim(), pages: doc.numPages };
  }

  let timeout: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => reject(new Error("El PDF tardó demasiado en abrirse. Pegá el texto para continuar.")), 20000);
  });
  try {
    return await Promise.race([extractText(), deadline]);
  } finally {
    clearTimeout(timeout);
    void task.destroy().catch(() => undefined);
  }
}
