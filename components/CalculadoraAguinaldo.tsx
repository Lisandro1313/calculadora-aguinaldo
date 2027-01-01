"use client";

import { useMemo, useState } from "react";
import { CampoFecha, CampoNumero, CampoOpciones } from "./Campos";
import Resultado from "./Resultado";
import { useHoy } from "./useHoy";
import {
  aguinaldoCompleto,
  aguinaldoPorDias,
  aguinaldoPorEgreso,
  crearSemestre,
  diasDesdeIngreso,
} from "@/lib/aguinaldo";
import { formatearPesos, leerNumero } from "@/lib/numeros";
import { calcularSueldoNeto, PORCENTAJE_TOTAL } from "@/lib/sueldo-neto";

type Situacion = "completo" | "ingreso" | "dias" | "egreso";

const AVISOS: Record<Situacion, string> = {
  completo: "Escribí tu mejor sueldo del semestre y aparece acá.",
  ingreso: "Completá el sueldo y la fecha en que entraste.",
  dias: "Completá el sueldo y los días, sin pasarte de los que tiene el semestre.",
  egreso: "Escribí todo lo que ganaste en el semestre y aparece acá.",
};

export default function CalculadoraAguinaldo() {
  const anioActual = Number(useHoy().slice(0, 4));
  const [situacion, setSituacion] = useState<Situacion>("completo");
  const [sueldo, setSueldo] = useState("");
  const [totalGanado, setTotalGanado] = useState("");
  const [ingreso, setIngreso] = useState("");
  const [dias, setDias] = useState("");
  const [semestre, setSemestre] = useState("1");

  const datos = useMemo(() => {
    const mejorSueldo = leerNumero(sueldo) ?? 0;
    const ganado = leerNumero(totalGanado) ?? 0;

    let bruto: number | null = null;
    let aclaracion = "";
    let base = { nombre: "Mejor sueldo bruto", valor: formatearPesos(mejorSueldo) };

    if (situacion === "completo") {
      bruto = aguinaldoCompleto(mejorSueldo);
      aclaracion = "La mitad de tu mejor sueldo del semestre";
    } else if (situacion === "egreso") {
      bruto = aguinaldoPorEgreso(ganado);
      aclaracion = "Un doceavo de lo que ganaste en el semestre";
      base = { nombre: "Ganado en el semestre", valor: formatearPesos(ganado) };
    } else {
      const periodo =
        situacion === "ingreso"
          ? diasDesdeIngreso(ingreso)
          : {
              dias: leerNumero(dias) ?? 0,
              semestre: crearSemestre(anioActual, semestre === "1" ? 1 : 2),
            };
      if (!periodo) return null;
      bruto = aguinaldoPorDias(mejorSueldo, periodo.dias, periodo.semestre);
      aclaracion = `Proporcional a ${periodo.dias} de los ${periodo.semestre.dias} días del semestre`;
    }

    const enMano = calcularSueldoNeto(bruto ?? 0);
    if (!bruto || !enMano) return null;

    return {
      titulo: "Tu aguinaldo bruto",
      importe: formatearPesos(bruto),
      aclaracion,
      filas: [
        base,
        { nombre: "Aguinaldo bruto", valor: formatearPesos(bruto) },
        {
          nombre: "Descuentos",
          nota: `${PORCENTAJE_TOTAL} %: jubilación, PAMI y obra social`,
          valor: formatearPesos(-enMano.descuento),
        },
      ],
      total: { nombre: "En mano, aproximado", valor: formatearPesos(enMano.neto) },
    };
  }, [situacion, sueldo, totalGanado, ingreso, dias, semestre, anioActual]);

  return (
    <div className="calculator">
      <div className="card">
        <CampoOpciones
          etiqueta="Tu situación en el semestre"
          value={situacion}
          onChange={(v) => setSituacion(v as Situacion)}
        >
          <option value="completo">Trabajé todo el semestre</option>
          <option value="ingreso">Entré con el semestre empezado</option>
          <option value="egreso">Dejé o dejo el trabajo antes</option>
          <option value="dias">Sé cuántos días trabajé</option>
        </CampoOpciones>

        {situacion === "egreso" ? (
          <CampoNumero
            pesos
            etiqueta="Total bruto ganado en el semestre"
            ayuda="Sumá cada mes desde enero o julio, más los días del último mes."
            placeholder="2.400.000"
            value={totalGanado}
            onChange={setTotalGanado}
          />
        ) : (
          <CampoNumero
            pesos
            etiqueta="Mejor sueldo bruto del semestre"
            ayuda="El mes en que más ganaste, antes de los descuentos."
            placeholder="850.000"
            value={sueldo}
            onChange={setSueldo}
          />
        )}

        {situacion === "ingreso" && (
          <CampoFecha
            etiqueta="Fecha de ingreso"
            ayuda="Se cuentan los días hasta el final de ese semestre."
            value={ingreso}
            onChange={setIngreso}
          />
        )}

        {situacion === "dias" && (
          <>
            <CampoOpciones etiqueta="Semestre" value={semestre} onChange={setSemestre}>
              <option value="1">Enero a junio</option>
              <option value="2">Julio a diciembre</option>
            </CampoOpciones>
            <CampoNumero
              etiqueta="Días trabajados"
              ayuda="Días corridos, con fines de semana y feriados."
              placeholder="90"
              value={dias}
              onChange={setDias}
            />
          </>
        )}
      </div>
      <Resultado datos={datos} aviso={AVISOS[situacion]} />
    </div>
  );
}
