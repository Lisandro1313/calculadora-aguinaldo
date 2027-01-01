// Despido sin causa, según la Ley de Contrato de Trabajo (20.744) con los cambios
// de las leyes 27.742 (2024) y 27.802 (vigente desde el 6/3/2026).
// Texto oficial: https://servicios.infoleg.gob.ar/infolegInternet/anexos/25000-29999/25552/texact.htm

export const VIGENCIA = "2026-03-06";

export type Datos = {
  /** Mejor remuneración mensual, normal y habitual, sin aguinaldo ni vacaciones */
  sueldo: number;
  /** Fechas como AAAA-MM-DD */
  ingreso: string;
  despido: string;
  /** 6 por ley; 8 o 12 si lo amplía el convenio (art. 92 bis) */
  mesesPrueba?: 6 | 8 | 12;
  huboPreaviso?: boolean;
  /** Tope del convenio: tres veces su salario promedio (art. 245) */
  tope?: number;
};

export type Resultado = {
  anios: number;
  meses: number;
  enPrueba: boolean;
  base: number;
  topeAplicado: boolean;
  periodos: number;
  antiguedad: number;
  mesesPreaviso: number;
  preaviso: number;
  diasIntegracion: number;
  integracion: number;
  sac: number;
  total: number;
};

// Se trabaja en UTC para que la zona horaria no corra las fechas un día
function leerFecha(texto: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  if (!m) return null;
  const fecha = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return fecha.toISOString().slice(0, 10) === texto ? fecha : null;
}

function diasDelMes(anio: number, mes: number): number {
  return new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();
}

function sumarMeses(fecha: Date, meses: number): Date {
  const total = fecha.getUTCMonth() + meses;
  const anio = fecha.getUTCFullYear() + Math.floor(total / 12);
  const mes = total % 12;
  return new Date(Date.UTC(anio, mes, Math.min(fecha.getUTCDate(), diasDelMes(anio, mes))));
}

export function calcularIndemnizacion(datos: Datos): Resultado | null {
  const { sueldo, mesesPrueba = 6, huboPreaviso = false, tope } = datos;
  const ingreso = leerFecha(datos.ingreso);
  const despido = leerFecha(datos.despido);
  if (!(sueldo > 0) || !ingreso || !despido || despido < ingreso || datos.despido < VIGENCIA) return null;

  let mesesTotales = 0;
  while (sumarMeses(ingreso, mesesTotales + 1) <= despido) mesesTotales++;
  const anios = Math.floor(mesesTotales / 12);
  const enPrueba = mesesTotales < mesesPrueba;

  // Art. 245: el tope nunca puede dejar la base por debajo del 67 % del sueldo
  const base = tope && tope > 0 ? Math.min(sueldo, Math.max(tope, sueldo * 0.67)) : sueldo;

  // Art. 245: un sueldo por año o fracción mayor de 3 meses, y uno como mínimo
  const fraccionCuenta = despido > sumarMeses(ingreso, anios * 12 + 3);
  const periodos = enPrueba ? 0 : Math.max(1, anios + (fraccionCuenta ? 1 : 0));
  const antiguedad = base * periodos;

  // Art. 231: sin preaviso en la prueba; 1 mes hasta 5 años y 2 si los supera
  const sinAviso = !enPrueba && !huboPreaviso;
  const mesesPreaviso = sinAviso ? (despido > sumarMeses(ingreso, 60) ? 2 : 1) : 0;
  const preaviso = sueldo * mesesPreaviso;

  // Art. 233: los días que faltan hasta fin de mes
  const delMes = diasDelMes(despido.getUTCFullYear(), despido.getUTCMonth());
  const diasIntegracion = sinAviso ? delMes - despido.getUTCDate() : 0;
  const integracion = (sueldo / delMes) * diasIntegracion;

  const sac = (preaviso + integracion) / 12;

  return {
    anios,
    meses: mesesTotales % 12,
    enPrueba,
    base,
    topeAplicado: base < sueldo,
    periodos,
    antiguedad,
    mesesPreaviso,
    preaviso,
    diasIntegracion,
    integracion,
    sac,
    total: antiguedad + preaviso + integracion + sac,
  };
}
