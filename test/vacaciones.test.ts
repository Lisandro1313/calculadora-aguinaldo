import test from "node:test";
import assert from "node:assert/strict";
import { calcularVacaciones, type DatosVacaciones } from "../lib/vacaciones.ts";

const calc = (d: Partial<DatosVacaciones>) => {
  const r = calcularVacaciones({
    ingreso: "2019-03-01",
    anio: 2026,
    diasPorSemana: 5,
    sueldo: 750000,
    ...d,
  });
  assert.ok(r);
  return r;
};

test("el ejemplo de la página: 7 años, 21 días", () => {
  const r = calc({});
  assert.deepEqual([r.dias, r.valorDia, r.monto], [21, 30000, 630000]);
});

test("con los años justos al 31 de diciembre no se pasa de tramo (art. 150)", () => {
  assert.equal(calc({ ingreso: "2021-12-31" }).dias, 14);
  assert.equal(calc({ ingreso: "2021-12-30" }).dias, 21);
  assert.equal(calc({ ingreso: "2016-12-31" }).dias, 21);
  assert.equal(calc({ ingreso: "2016-12-30" }).dias, 28);
  assert.equal(calc({ ingreso: "2006-12-31" }).dias, 28);
  assert.equal(calc({ ingreso: "2006-12-30" }).dias, 35);
});

test("menos de medio año: un día cada 20 trabajados (art. 153)", () => {
  // Del 1/9 al 31/12 de 2026 hay 88 días de lunes a viernes
  const r = calc({ ingreso: "2026-09-01" });
  assert.deepEqual([r.proporcional, r.trabajados, r.dias, r.monto], [true, 88, 4, 120000]);
  // De lunes a sábado son 105
  assert.equal(calc({ ingreso: "2026-09-01", diasPorSemana: 6 }).dias, 5);
});

test("la mitad exacta de los días laborables da la licencia completa (art. 151)", () => {
  // 2026 tiene 261 días de lunes a viernes: la mitad se alcanza con 131
  const justo = calc({ ingreso: "2026-07-01" });
  assert.deepEqual([justo.trabajados, justo.dias], [132, 14]);
  const falta = calc({ ingreso: "2026-07-03" });
  assert.deepEqual([falta.trabajados, falta.dias], [130, 6]);
});

test("quien entró hace menos de 20 días todavía no junta ninguno", () => {
  assert.equal(calc({ ingreso: "2026-12-28" }).dias, 0);
});

test("el año elegido cambia la antigüedad", () => {
  assert.equal(calc({ ingreso: "2021-06-01", anio: 2025 }).dias, 14);
  assert.equal(calc({ ingreso: "2021-06-01", anio: 2026 }).dias, 21);
});

test("rechaza datos imposibles", () => {
  const base = { ingreso: "2019-03-01", anio: 2026, diasPorSemana: 5, sueldo: 750000 };
  for (const malo of [{ ingreso: "" }, { ingreso: "2027-01-01" }, { ingreso: "0201-01-01" }, { sueldo: 0 }, { sueldo: NaN }]) {
    assert.equal(calcularVacaciones({ ...base, ...malo }), null);
  }
});
