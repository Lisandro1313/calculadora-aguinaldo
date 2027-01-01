"use client";

import { useMemo, useState } from "react";
import { CampoNumero } from "./Campos";
import Resultado from "./Resultado";
import { calcularHorasExtra } from "@/lib/horas-extra";
import { formatearNumero, formatearPesos, leerNumero } from "@/lib/numeros";

export default function CalculadoraHorasExtra() {
  const [sueldo, setSueldo] = useState("");
  const [horasMes, setHorasMes] = useState("200");
  const [hs50, setHs50] = useState("");
  const [hs100, setHs100] = useState("");

  const datos = useMemo(() => {
    const horas50 = leerNumero(hs50) ?? 0;
    const horas100 = leerNumero(hs100) ?? 0;
    const r = calcularHorasExtra({
      sueldo: leerNumero(sueldo) ?? 0,
      horasMes: leerNumero(horasMes) ?? 0,
      horas50,
      horas100,
    });
    if (!r) return null;

    return {
      titulo: "Tus horas extra",
      importe: formatearPesos(r.total),
      aclaracion: `En bruto. Tu hora normal vale ${formatearPesos(r.valorHora)}`,
      filas: [
        {
          nombre: "Al 50 %",
          nota: `${formatearNumero(horas50)} h × ${formatearPesos(r.valor50)}`,
          valor: formatearPesos(r.total50),
        },
        {
          nombre: "Al 100 %",
          nota: `${formatearNumero(horas100)} h × ${formatearPesos(r.valor100)}`,
          valor: formatearPesos(r.total100),
        },
      ],
      total: { nombre: "Total", valor: formatearPesos(r.total) },
    };
  }, [sueldo, horasMes, hs50, hs100]);

  return (
    <div className="calculator">
      <div className="card">
        <CampoNumero
          pesos
          etiqueta="Sueldo bruto mensual"
          ayuda="Con los adicionales que cobrás siempre, sin horas extra."
          placeholder="850.000"
          value={sueldo}
          onChange={setSueldo}
        />
        <CampoNumero
          etiqueta="Horas de tu jornada normal por mes"
          ayuda="Unas 200 en jornada completa. Algunos convenios usan otro número."
          value={horasMes}
          onChange={setHorasMes}
        />
        <div className="row">
          <CampoNumero
            etiqueta="Horas al 50 %"
            ayuda="Días comunes y sábado hasta las 13."
            placeholder="10"
            value={hs50}
            onChange={setHs50}
          />
          <CampoNumero
            etiqueta="Horas al 100 %"
            ayuda="Sábado desde las 13, domingo y feriados."
            placeholder="5"
            value={hs100}
            onChange={setHs100}
          />
        </div>
      </div>
      <Resultado datos={datos} aviso="Completá el sueldo y las horas que hiciste de más." />
    </div>
  );
}
