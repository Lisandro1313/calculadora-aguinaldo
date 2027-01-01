import test from "node:test";
import assert from "node:assert/strict";
import { calcularIndemnizacion, type Datos } from "../lib/indemnizacion.ts";

const calc = (d: Partial<Datos>) => {
  const r = calcularIndemnizacion({ sueldo: 800000, ingreso: "2023-04-30", despido: "2026-12-31", ...d });
  assert.ok(r);
  return r;
};

test("ejemplo de la página: 3 años y 8 meses, fin de mes", () => {
  const r = calc({});
  assert.deepEqual([r.anios, r.meses, r.periodos, r.mesesPreaviso, r.diasIntegracion], [3, 8, 4, 1, 0]);
  assert.equal(Math.round(r.total), 4066667);
});

test("período de prueba: 6 meses, sin indemnización ni preaviso", () => {
  assert.equal(calc({ ingreso: "2026-06-16", despido: "2026-12-15" }).total, 0);
  const r = calc({ ingreso: "2026-06-15", despido: "2026-12-15" });
  assert.deepEqual([r.enPrueba, r.periodos, r.mesesPreaviso, r.diasIntegracion], [false, 1, 1, 16]);
  assert.equal(calc({ ingreso: "2026-06-15", despido: "2026-12-15", mesesPrueba: 8 }).enPrueba, true);
});

test("la fracción cuenta solo si supera los 3 meses", () => {
  assert.equal(calc({ ingreso: "2024-06-10", despido: "2026-09-10" }).periodos, 2);
  assert.equal(calc({ ingreso: "2024-06-10", despido: "2026-09-11" }).periodos, 3);
});

test("preaviso: 2 meses solo si supera los 5 años", () => {
  assert.equal(calc({ ingreso: "2021-09-10", despido: "2026-09-10" }).mesesPreaviso, 1);
  assert.equal(calc({ ingreso: "2021-09-10", despido: "2026-09-11" }).mesesPreaviso, 2);
});

test("con preaviso dado no hay preaviso ni integración", () => {
  const r = calc({ despido: "2026-12-10", huboPreaviso: true });
  assert.deepEqual([r.preaviso, r.integracion, r.sac], [0, 0, 0]);
  assert.equal(r.total, r.antiguedad);
});

test("tope del convenio, con piso del 67 %", () => {
  assert.equal(calc({ sueldo: 1000000, tope: 900000 }).base, 900000);
  assert.equal(calc({ sueldo: 1000000, tope: 100000 }).base, 670000);
  assert.equal(calc({ sueldo: 1000000, tope: 5000000 }).topeAplicado, false);
});

test("rechaza datos imposibles o anteriores a la ley", () => {
  const malos: Partial<Datos>[] = [
    { sueldo: 0 }, { sueldo: NaN }, { ingreso: "" }, { ingreso: "2026-02-31" },
    { ingreso: "2027-01-01" }, { despido: "2026-03-05" },
  ];
  for (const d of malos) {
    assert.equal(calcularIndemnizacion({ sueldo: 1, ingreso: "2020-01-01", despido: "2026-12-31", ...d }), null);
  }
});

test("ingreso a fin de mes", () => {
  assert.equal(calc({ ingreso: "2025-08-31", despido: "2026-09-30" }).meses, 1);
});
