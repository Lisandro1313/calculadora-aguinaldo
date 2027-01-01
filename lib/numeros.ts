const MAXIMO = 1e11;

/**
 * Lee un número escrito a la argentina: "850.000", "850.000,50" o "850000".
 * Devuelve null si está vacío y NaN si no se entiende.
 */
export function leerNumero(texto: string): number | null {
  const limpio = texto.replace(/[$\s]/g, "");
  if (limpio === "") return null;

  const conMiles = /^\d{1,3}(\.\d{3})+(,\d{1,2})?$/;
  const sinMiles = /^\d+([.,]\d{1,2})?$/;

  let numero = NaN;
  if (conMiles.test(limpio)) numero = Number(limpio.replaceAll(".", "").replace(",", "."));
  else if (sinMiles.test(limpio)) numero = Number(limpio.replace(",", "."));

  return numero < MAXIMO ? numero : NaN;
}

/** Redondea a centavos, para que el detalle sume lo mismo que el total. */
export function redondear(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function formatearNumero(n: number): string {
  return n.toLocaleString("es-AR", { maximumFractionDigits: 2 });
}

export function formatearPesos(n: number): string {
  return n.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}
