import test from "node:test";
import assert from "node:assert/strict";
import { textoResultado } from "../lib/texto-resultado.ts";

test("arma el texto para copiar con el detalle y la dirección", () => {
  const texto = textoResultado(
    {
      titulo: "Tu sueldo en mano",
      importe: "$ 830.000,00",
      aclaracion: "Te descuentan un 17 %",
      filas: [{ nombre: "Jubilación", nota: "11 %", valor: "-$ 110.000,00" }],
      total: { nombre: "En mano", valor: "$ 830.000,00" },
    },
    "https://ejemplo.com/neto"
  );
  assert.equal(
    texto,
    "Tu sueldo en mano: $ 830.000,00\nTe descuentan un 17 %\n\n" +
      "- Jubilación (11 %): -$ 110.000,00\n- En mano: $ 830.000,00\n\n" +
      "Estimación hecha en https://ejemplo.com/neto"
  );
});
