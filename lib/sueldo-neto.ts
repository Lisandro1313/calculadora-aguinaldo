import { redondear } from "./numeros.ts";

// Aportes de una persona en relación de dependencia, en porcentaje del bruto
export const APORTES = [
  { nombre: "Jubilación", porcentaje: 11 },
  { nombre: "Ley 19.032 (PAMI)", porcentaje: 3 },
  { nombre: "Obra social", porcentaje: 3 },
];

export const PORCENTAJE_TOTAL = APORTES.reduce((suma, a) => suma + a.porcentaje, 0);

export function calcularSueldoNeto(bruto: number) {
  if (!(bruto > 0)) return null;
  const aportes = APORTES.map((a) => ({ ...a, monto: redondear((bruto * a.porcentaje) / 100) }));
  const descuento = redondear(aportes.reduce((suma, a) => suma + a.monto, 0));
  return { aportes, descuento, neto: redondear(bruto - descuento) };
}
