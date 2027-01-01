import { diasEntre, leerFecha } from "./fechas.ts";
import { redondear } from "./numeros.ts";

// Ley de Contrato de Trabajo, arts. 121 a 123.

export type Semestre = { anio: number; numero: 1 | 2; dias: number; fin: Date };

export function crearSemestre(anio: number, numero: 1 | 2): Semestre {
  const inicio = new Date(Date.UTC(anio, numero === 1 ? 0 : 6, 1));
  const fin = new Date(Date.UTC(anio, numero === 1 ? 5 : 11, numero === 1 ? 30 : 31));
  return { anio, numero, dias: diasEntre(inicio, fin), fin };
}

/** Art. 122: la mitad de la mayor remuneración mensual del semestre. */
export function aguinaldoCompleto(mejorSueldo: number): number | null {
  return mejorSueldo > 0 ? redondear(mejorSueldo / 2) : null;
}

/** Parte proporcional a los días trabajados en el semestre. */
export function aguinaldoPorDias(
  mejorSueldo: number,
  dias: number,
  semestre: Semestre
): number | null {
  if (!(mejorSueldo > 0) || !(dias > 0) || dias > semestre.dias) return null;
  return redondear(((mejorSueldo / 2) * dias) / semestre.dias);
}

/** Días que se trabajan desde el ingreso hasta el final de ese semestre. */
export function diasDesdeIngreso(ingreso: string): { dias: number; semestre: Semestre } | null {
  const fecha = leerFecha(ingreso);
  if (!fecha) return null;
  const semestre = crearSemestre(fecha.getUTCFullYear(), fecha.getUTCMonth() < 6 ? 1 : 2);
  return { dias: diasEntre(fecha, semestre.fin), semestre };
}

/** Art. 123: al terminar el contrato, la doceava parte de lo ganado en el semestre. */
export function aguinaldoPorEgreso(totalGanado: number): number | null {
  return totalGanado > 0 ? redondear(totalGanado / 12) : null;
}
