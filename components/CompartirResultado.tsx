"use client";

import { useEffect, useState } from "react";
import { textoResultado, type DatosResultado } from "@/lib/texto-resultado";

const MENSAJES = {
  listo: "Incluye los montos. El sitio no los guarda ni los envía.",
  copiado: "Listo. Ya lo podés pegar donde quieras.",
  fallo: "El navegador no dejó copiar. Seleccioná este texto y copialo:",
};

export default function CompartirResultado({ datos }: { datos: DatosResultado }) {
  const [estado, setEstado] = useState<keyof typeof MENSAJES>("listo");
  const [puedeCompartir, setPuedeCompartir] = useState(false);

  useEffect(() => setPuedeCompartir("share" in navigator), []);
  useEffect(() => setEstado("listo"), [datos]);

  // La dirección va sin parámetros: los montos viajan solo en el texto
  const armarTexto = () => textoResultado(datos, location.origin + location.pathname);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(armarTexto());
      setEstado("copiado");
    } catch {
      setEstado("fallo");
    }
  }

  async function compartir() {
    try {
      await navigator.share({ text: armarTexto() });
    } catch {
      // También llega acá cuando la persona cierra el menú
    }
  }

  return (
    <div className="share">
      <button type="button" onClick={copiar}>
        {estado === "copiado" ? "Copiado" : "Copiar resultado"}
      </button>
      {puedeCompartir && (
        <button type="button" className="secondary" onClick={compartir}>
          Compartir
        </button>
      )}
      <p className="hint" role="status">{MENSAJES[estado]}</p>
      {estado === "fallo" && (
        <textarea readOnly rows={6} value={armarTexto()} aria-label="Resultado para copiar" />
      )}
    </div>
  );
}
