import { leerFecha, sumarMeses } from "./fechas.ts";
import { redondear } from "./numeros.ts";

// Ley de Contrato de Trabajo, arts. 150 a 155.

export type DatosVacaciones = {
  /** Fecha de ingreso, AAAA-MM-DD */
  ingreso: string;
  /** Año al que corresponden las vacaciones */
  anio: number;
  diasPorSemana: number;
  sueldo: number;
};

/** Art. 150. Los límites dicen "no exceda": con 5 años justos siguen siendo 14 días. */
export function diasPorAntiguedad(ingreso: Date, al: Date): number {
  const supera = (anios: number) => sumarMeses(ingreso, anios * 12) < al;
  if (supera(20)) return 35;
  if (supera(10)) return 28;
  if (supera(5)) return 21;
  return 14;
}

/**
 * Días laborables entre dos fechas, contando las dos. La semana se cuenta desde
 * el lunes: con 5 días es de lunes a viernes. Los feriados suman (art. 151).
 */
export function diasLaborables(desde: Date, hasta: Date, diasPorSemana: number): number {
  let total = 0;
  const dia = new Date(desde);
  while (dia <= hasta) {
    const lunesEsUno = dia.getUTCDay() || 7;
    if (lunesEsUno <= diasPorSemana) total++;
    dia.setUTCDate(dia.getUTCDate() + 1);
  }
  return total;
}

export function calcularVacaciones({ ingreso, anio, diasPorSemana, sueldo }: DatosVacaciones) {
  const fechaIngreso = leerFecha(ingreso);
  const inicioAnio = new Date(Date.UTC(anio, 0, 1));
  const finAnio = new Date(Date.UTC(anio, 11, 31));
  if (!fechaIngreso || fechaIngreso > finAnio || !(sueldo > 0)) return null;

  const desde = fechaIngreso > inicioAnio ? fechaIngreso : inicioAnio;
  const trabajados = diasLaborables(desde, finAnio, diasPorSemana);
  const delAnio = diasLaborables(inicioAnio, finAnio, diasPorSemana);

  // Art. 153: si no llega a la mitad del año, un día cada 20 trabajados
  const proporcional = trabajados < delAnio / 2;
  const dias = proporcional
    ? Math.floor(trabajados / 20)
    : diasPorAntiguedad(fechaIngreso, finAnio);

  // Art. 155: el día de vacaciones es el sueldo dividido 25
  return {
    dias,
    proporcional,
    trabajados,
    valorDia: redondear(sueldo / 25),
    monto: redondear((sueldo / 25) * dias),
  };
}
