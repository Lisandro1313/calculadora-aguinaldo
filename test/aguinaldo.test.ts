import test from "node:test";
import assert from "node:assert/strict";
import {
  aguinaldoCompleto,
  aguinaldoPorDias,
  aguinaldoPorEgreso,
  crearSemestre,
  diasDesdeIngreso,
} from "../lib/aguinaldo.ts";

test("semestre completo: la mitad del mejor sueldo", () => {
  assert.equal(aguinaldoCompleto(900000), 450000);
});

test("el primer semestre tiene un día más en año bisiesto", () => {
  assert.equal(crearSemestre(2026, 1).dias, 181);
  assert.equal(crearSemestre(2028, 1).dias, 182);
  assert.equal(crearSemestre(2026, 2).dias, 184);
});

test("proporcional por días: el ejemplo de la página", () => {
  assert.equal(aguinaldoPorDias(900000, 90, crearSemestre(2026, 1)), 223756.91);
});

test("los días no pueden superar los del semestre", () => {
  const semestre = crearSemestre(2026, 1);
  assert.equal(aguinaldoPorDias(900000, 181, semestre), 450000);
  assert.equal(aguinaldoPorDias(900000, 182, semestre), null);
});

test("cuenta desde el día de ingreso inclusive", () => {
  assert.equal(diasDesdeIngreso("2026-01-01")?.dias, 181);
  assert.equal(diasDesdeIngreso("2026-06-30")?.dias, 1);
  assert.equal(diasDesdeIngreso("2026-07-01")?.dias, 184);
  assert.equal(diasDesdeIngreso("2026-12-31")?.dias, 1);
  assert.equal(diasDesdeIngreso("2026-02-30"), null);
});

test("al terminar el contrato es un doceavo de lo ganado (art. 123)", () => {
  assert.equal(aguinaldoPorEgreso(2400000), 200000);
  // Con seis sueldos iguales coincide con el aguinaldo completo
  assert.equal(aguinaldoPorEgreso(900000 * 6), aguinaldoCompleto(900000));
});

test("sin un monto válido no hay resultado", () => {
  for (const malo of [0, -1, NaN]) {
    assert.equal(aguinaldoCompleto(malo), null);
    assert.equal(aguinaldoPorEgreso(malo), null);
    assert.equal(aguinaldoPorDias(malo, 10, crearSemestre(2026, 1)), null);
    assert.equal(aguinaldoPorDias(900000, malo, crearSemestre(2026, 1)), null);
  }
});
