import test from "node:test";
import assert from "node:assert/strict";
import { calcularHorasExtra } from "../lib/horas-extra.ts";

const base = { sueldo: 800000, horasMes: 200, horas50: 0, horas100: 0 };

test("recargos del 50 y del 100 % juntos", () => {
  const r = calcularHorasExtra({ ...base, horas50: 10, horas100: 5 });
  assert.deepEqual([r?.valorHora, r?.valor50, r?.valor100], [4000, 6000, 8000]);
  assert.deepEqual([r?.total50, r?.total100, r?.total], [60000, 40000, 100000]);
});

test("un solo recargo y medias horas", () => {
  assert.equal(calcularHorasExtra({ ...base, horas50: 2.5 })?.total, 15000);
  assert.equal(calcularHorasExtra({ ...base, horas100: 1 })?.total, 8000);
});

test("multiplica antes de redondear el valor de la hora", () => {
  // 1.000.000 / 192 = 5208,333…
  const r = calcularHorasExtra({ ...base, sueldo: 1000000, horasMes: 192, horas50: 30 });
  assert.equal(r?.total, 234375);
});

test("rechaza datos inválidos", () => {
  // Antes, unas horas negativas al 100 % se restaban de las del 50 %
  assert.equal(calcularHorasExtra({ ...base, horas50: 10, horas100: -5 }), null);
  // Antes, una jornada en 0 se tomaba como 200
  assert.equal(calcularHorasExtra({ ...base, horasMes: 0, horas50: 10 }), null);
  assert.equal(calcularHorasExtra({ ...base, sueldo: NaN, horas50: 10 }), null);
  assert.equal(calcularHorasExtra({ ...base, horas50: NaN }), null);
  assert.equal(calcularHorasExtra(base), null);
});
