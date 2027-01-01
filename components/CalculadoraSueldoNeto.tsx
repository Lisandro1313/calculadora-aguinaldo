"use client";

import { useMemo, useState } from "react";
import { CampoNumero } from "./Campos";
import Resultado from "./Resultado";
import { formatearPesos, leerNumero } from "@/lib/numeros";
import { calcularSueldoNeto, PORCENTAJE_TOTAL } from "@/lib/sueldo-neto";

export default function CalculadoraSueldoNeto() {
  const [bruto, setBruto] = useState("");

  const datos = useMemo(() => {
    const monto = leerNumero(bruto) ?? 0;
    const r = calcularSueldoNeto(monto);
    if (!r) return null;

    return {
      titulo: "Tu sueldo en mano",
      importe: formatearPesos(r.neto),
      aclaracion: `Te descuentan ${formatearPesos(r.descuento)}, el ${PORCENTAJE_TOTAL} % del bruto`,
      filas: [
        { nombre: "Sueldo bruto", valor: formatearPesos(monto) },
        ...r.aportes.map((a) => ({
          nombre: a.nombre,
          nota: `${a.porcentaje} %`,
          valor: formatearPesos(-a.monto),
        })),
      ],
      total: { nombre: "En mano", valor: formatearPesos(r.neto) },
    };
  }, [bruto]);

  return (
    <div className="calculator">
      <div className="card">
        <CampoNumero
          pesos
          etiqueta="Sueldo bruto mensual"
          ayuda="El total del recibo, antes de los descuentos."
          placeholder="850.000"
          value={bruto}
          onChange={setBruto}
        />
      </div>
      <Resultado datos={datos} aviso="Escribí tu sueldo bruto y aparece acá." />
    </div>
  );
}
