"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BlobProvider } from "@react-pdf/renderer";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";
import type { AppLanguage } from "@/lib/i18n";
import type { CV } from "@/lib/types/cv";
import { loadPdfJs } from "@/lib/load-pdf-js";
import { DocumentoCVW } from "./CVDocument";
import { useCompatibleCvPhoto } from "./useCompatibleCvPhoto";

type Props = { cv: CV; template: string; language: AppLanguage };

export default function MobilePdfPreview({ cv, template, language }: Props) {
  const { compatibleCv, isPreparingPhoto } = useCompatibleCvPhoto(cv);
  const document = useMemo(() => <DocumentoCVW cv={compatibleCv} template={template} />, [compatibleCv, template]);
  const loading = <p role="status" className="p-4 text-center text-sm">{language === "en" ? "Preparing PDF…" : "Preparando PDF…"}</p>;
  if (isPreparingPhoto) return loading;

  return (
    <BlobProvider document={document}>
      {({ blob, error }) => error ? <PreviewError language={language} /> : blob
        ? <PdfPages blob={blob} language={language} />
        : loading}
    </BlobProvider>
  );
}

function PreviewError({ language }: Pick<Props, "language">) {
  return <p role="alert" className="p-4 text-center text-sm">{language === "en"
    ? "Could not display the PDF. Switch back to reading view to review your resume."
    : "No se pudo mostrar el PDF. Volvé a la vista de lectura para revisar tu CV."}</p>;
}

// Render the watermarked PDF as pages in the dialog's single scroll area.
function PdfPages({ blob, language }: { blob: Blob; language: AppLanguage }) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const pages = container.current!;
    let task: PDFDocumentLoadingTask | undefined;
    let disposed = false;
    setStatus("loading");

    async function render() {
      const [pdf, data] = await Promise.all([loadPdfJs(), blob.arrayBuffer()]);
      if (disposed) return;
      task = pdf.getDocument({ data, useSystemFonts: true, useWasm: false });
      const doc = await task.promise;
      for (let i = 1; i <= doc.numPages && !disposed; i++) {
        const page = await doc.getPage(i);
        if (disposed) return;
        const viewport = page.getViewport({ scale: 1.8 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.className = "block h-auto w-full rounded-lg bg-white";
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", language === "en" ? `Page ${i} of ${doc.numPages}` : `Página ${i} de ${doc.numPages}`);
        await page.render({ canvas, viewport }).promise;
        page.cleanup();
        if (disposed) return;
        pages.append(canvas);
        if (i === 1) setStatus("ready");
      }
    }

    void render().catch(() => { if (!disposed) setStatus("error"); });
    return () => {
      disposed = true;
      pages.replaceChildren();
      void task?.destroy().catch(() => undefined);
    };
  }, [blob, language]);

  return (
    <>
      {status === "loading" && <p role="status" className="p-4 text-center text-sm">{language === "en" ? "Loading pages…" : "Cargando páginas…"}</p>}
      <div ref={container} className="mx-auto max-w-3xl space-y-3" />
      {status === "error" && <PreviewError language={language} />}
    </>
  );
}
