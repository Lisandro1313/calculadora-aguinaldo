import { redondear } from "./numeros.ts";

// Ley de Contrato de Trabajo, art. 201: recargo del 50 % en días comunes y del
// 100 % los sábados después de las 13, domingos y feriados.

export type DatosHorasExtra = {
  sueldo: number;
  /** Horas de la jornada normal en un mes */
  horasMes: number;
  horas50: number;
  horas100: number;
};

export function calcularHorasExtra({ sueldo, horasMes, horas50, horas100 }: DatosHorasExtra) {
  const validos = sueldo > 0 && horasMes > 0 && horas50 >= 0 && horas100 >= 0;
  if (!validos || horas50 + horas100 === 0) return null;

  const valorHora = sueldo / horasMes;
  const total50 = redondear(valorHora * 1.5 * horas50);
  const total100 = redondear(valorHora * 2 * horas100);

  return {
    valorHora: redondear(valorHora),
    valor50: redondear(valorHora * 1.5),
    valor100: redondear(valorHora * 2),
    total50,
    total100,
    total: redondear(total50 + total100),
  };
}
