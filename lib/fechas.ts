// Las fechas se manejan como texto AAAA-MM-DD y se calculan en UTC.
// Con `new Date("2021-12-31")` en hora argentina, el día local sería el 30.

export function leerFecha(texto: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  // Mientras se escribe el año, el navegador puede entregar "0202-01-01"
  if (!m || +m[1] < 1900) return null;
  const fecha = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  // Descarta fechas inexistentes, como el 31 de febrero
  return fecha.toISOString().slice(0, 10) === texto ? fecha : null;
}

export function diasDelMes(anio: number, mes: number): number {
  return new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();
}

/** Si el día no existe en el mes de destino, usa el último de ese mes. */
export function sumarMeses(fecha: Date, meses: number): Date {
  const total = fecha.getUTCMonth() + meses;
  const anio = fecha.getUTCFullYear() + Math.floor(total / 12);
  const mes = total % 12;
  return new Date(Date.UTC(anio, mes, Math.min(fecha.getUTCDate(), diasDelMes(anio, mes))));
}

/** Días corridos entre dos fechas, contando las dos. */
export function diasEntre(desde: Date, hasta: Date): number {
  return Math.round((hasta.getTime() - desde.getTime()) / 86_400_000) + 1;
}

/** La fecha de hoy en la zona horaria de la persona. */
export function hoyLocal(): string {
  const d = new Date();
  const dos = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}
