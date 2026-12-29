"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCvExample({ channel, text }: { channel: string; text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={copy}
        onBlur={() => setStatus("idle")}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-[#C4B5FD] hover:border-white/30 hover:text-white"
      >
        {status === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        <span aria-live="polite">
          {status === "copied" ? "Copiado" : `Copiar CV de ${channel}`}
        </span>
      </button>
      {status === "error" && (
        <p role="status" className="mt-2 text-sm text-white/75">
          Selecciona el texto del modelo y usa la opción Copiar de tu dispositivo.
        </p>
      )}
    </div>
  );
}
