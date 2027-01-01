import test from "node:test";
import assert from "node:assert/strict";
import { calcularSueldoNeto, PORCENTAJE_TOTAL } from "../lib/sueldo-neto.ts";

test("descuenta el 17 %", () => {
  assert.equal(PORCENTAJE_TOTAL, 17);
  const r = calcularSueldoNeto(1000000);
  assert.deepEqual(r?.aportes.map((a) => a.monto), [110000, 30000, 30000]);
  assert.equal(r?.descuento, 170000);
  assert.equal(r?.neto, 830000);
});

test("el detalle redondeado suma lo mismo que el total", () => {
  // Con 16,50 cada aporte del 3 % redondea hacia arriba: 1,82 + 0,50 + 0,50
  const r = calcularSueldoNeto(16.5);
  assert.equal(r?.descuento, 2.82);
  assert.equal(r?.neto, 13.68);
});

test("sin un monto válido no hay resultado", () => {
  for (const malo of [0, -1, NaN]) assert.equal(calcularSueldoNeto(malo), null);
});
