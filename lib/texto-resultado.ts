export type Fila = { nombre: string; nota?: string; valor: string };

export type DatosResultado = {
  titulo: string;
  importe: string;
  aclaracion: string;
  filas: Fila[];
  total?: Fila;
};

export function textoResultado(r: DatosResultado, direccion: string): string {
  const filas = r.total ? [...r.filas, r.total] : r.filas;
  return [
    `${r.titulo}: ${r.importe}`,
    r.aclaracion,
    "",
    ...filas.map((f) => `- ${f.nombre}${f.nota ? ` (${f.nota})` : ""}: ${f.valor}`),
    "",
    `Estimación hecha en ${direccion}`,
  ].join("\n");
}
