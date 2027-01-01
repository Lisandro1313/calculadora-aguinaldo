import { useEffect, useState } from "react";
import { hoyLocal } from "@/lib/fechas";

// Se lee en el navegador: la página se genera al compilar y quedaría con esa fecha
export function useHoy(): string {
  const [hoy, setHoy] = useState("");
  useEffect(() => setHoy(hoyLocal()), []);
  return hoy;
}
