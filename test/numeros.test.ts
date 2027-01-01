import test from "node:test";
import assert from "node:assert/strict";
import { leerNumero, redondear } from "../lib/numeros.ts";

test("lee montos escritos a la argentina", () => {
  assert.equal(leerNumero("850000"), 850000);
  assert.equal(leerNumero("850.000"), 850000);
  assert.equal(leerNumero("$ 1.250.000,50"), 1250000.5);
  assert.equal(leerNumero("7,5"), 7.5);
  assert.equal(leerNumero("7.5"), 7.5);
});

test("distingue un campo vacío de uno mal escrito", () => {
  assert.equal(leerNumero("  "), null);
  for (const malo of ["abc", "-5", "1.2.3", "85.00.00", "1e5", "999999999999"]) {
    assert.ok(Number.isNaN(leerNumero(malo)), malo);
  }
});

test("redondea a centavos", () => {
  assert.equal(redondear(1.005), 1.01);
  assert.equal(redondear(0.1 + 0.2), 0.3);
});
