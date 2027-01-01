"use client";

import { useMemo, useState } from "react";
import { CampoFecha, CampoNumero, CampoOpciones } from "./Campos";
import Resultado from "./Resultado";
import { useHoy } from "./useHoy";
import { formatearPesos, leerNumero } from "@/lib/numeros";
import { calcularVacaciones } from "@/lib/vacaciones";

// Las vacaciones de un año se toman hasta el 30 de abril del siguiente (art. 154)
function anioDeVacaciones(hoy: string): number {
  const [anio, mes] = hoy.split("-").map(Number);
  return mes <= 4 ? anio - 1 : anio;
}

export default function CalculadoraVacaciones() {
  const hoy = useHoy();
  const [sueldo, setSueldo] = useState("");
  const [ingreso, setIngreso] = useState("");
  const [diasPorSemana, setDiasPorSemana] = useState("5");
  const [anioElegido, setAnioElegido] = useState("");

  const anioActual = Number(hoy.slice(0, 4));
  const anio = Number(anioElegido) || anioDeVacaciones(hoy);

  const datos = useMemo(() => {
    const r = calcularVacaciones({
      ingreso,
      anio,
      diasPorSemana: Number(diasPorSemana),
      sueldo: leerNumero(sueldo) ?? 0,
    });
    if (!r) return null;

    return {
      titulo: `Tus vacaciones de ${anio}`,
      importe: r.dias === 1 ? "1 día" : `${r.dias} días`,
      aclaracion: r.proporcional
        ? `Uno cada 20 trabajados: son ${r.trabajados} hasta el 31 de diciembre`
        : "Días corridos, según tu antigüedad al 31 de diciembre",
      filas: [
        { nombre: "Valor de cada día", nota: "sueldo ÷ 25", valor: formatearPesos(r.valorDia) },
      ],
      total: { nombre: "Cobrás por esos días, en bruto", valor: formatearPesos(r.monto) },
    };
  }, [sueldo, ingreso, diasPorSemana, anio]);

  const aviso =
    ingreso > `${anio}-12-31`
      ? `Entraste después de ${anio}: elegí otro año.`
      : "Completá tu sueldo y la fecha en que entraste.";

  return (
    <div className="calculator">
      <div className="card">
        <CampoNumero
          pesos
          etiqueta="Sueldo bruto mensual"
          ayuda="El que cobrás al salir de vacaciones."
          placeholder="850.000"
          value={sueldo}
          onChange={setSueldo}
        />
        <CampoFecha
          etiqueta="Fecha de ingreso al trabajo"
          value={ingreso}
          max={hoy && `${anioActual}-12-31`}
          onChange={setIngreso}
        />
        <div className="row">
          <CampoOpciones
            etiqueta="Vacaciones del año"
            ayuda="Se toman entre octubre y abril del año siguiente."
            value={hoy && String(anio)}
            onChange={setAnioElegido}
          >
            {hoy && (
              <>
                <option value={anioActual - 1}>{anioActual - 1}</option>
                <option value={anioActual}>{anioActual}</option>
              </>
            )}
          </CampoOpciones>
          <CampoOpciones
            etiqueta="Días de trabajo por semana"
            ayuda="Cuenta solo si trabajaste menos de medio año."
            value={diasPorSemana}
            onChange={setDiasPorSemana}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </CampoOpciones>
        </div>
      </div>
      <Resultado datos={datos} aviso={aviso} />
    </div>
  );
}
