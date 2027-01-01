"use client";

import { useMemo, useState } from "react";
import { CampoFecha, CampoNumero, CampoOpciones } from "./Campos";
import Resultado from "./Resultado";
import { useHoy } from "./useHoy";
import {
  calcularIndemnizacion,
  VIGENCIA,
  type Resultado as Indemnizacion,
} from "@/lib/indemnizacion";
import { formatearPesos, leerNumero } from "@/lib/numeros";

const EN_PRUEBA = "no corresponde en el período de prueba";

function contar(n: number, singular: string, plural: string): string {
  return `${n} ${n === 1 ? singular : plural}`;
}

function notaAntiguedad(r: Indemnizacion): string {
  if (r.enPrueba) return EN_PRUEBA;
  return `${r.periodos} × ${formatearPesos(r.base)}${r.topeAplicado ? ", con tope" : ""}`;
}

function notaPreaviso(r: Indemnizacion, huboPreaviso: boolean): string {
  if (r.enPrueba) return EN_PRUEBA;
  if (huboPreaviso) return "ya te avisaron con tiempo";
  return r.mesesPreaviso === 1 ? "1 mes, hasta 5 años" : "2 meses, más de 5 años";
}

export default function CalculadoraIndemnizacion() {
  const hoy = useHoy();
  const [sueldo, setSueldo] = useState("");
  const [ingreso, setIngreso] = useState("");
  const [despidoElegido, setDespidoElegido] = useState<string | null>(null);
  const [mesesPrueba, setMesesPrueba] = useState("6");
  const [preaviso, setPreaviso] = useState("no");
  const [tope, setTope] = useState("");

  const despido = despidoElegido ?? hoy;
  const huboPreaviso = preaviso === "si";

  const datos = useMemo(() => {
    const r = calcularIndemnizacion({
      sueldo: leerNumero(sueldo) ?? 0,
      ingreso,
      despido,
      mesesPrueba: Number(mesesPrueba) as 6 | 8 | 12,
      huboPreaviso,
      tope: leerNumero(tope) ?? undefined,
    });
    if (!r) return null;

    return {
      titulo: "Indemnización estimada",
      importe: formatearPesos(r.total),
      aclaracion: `Antigüedad: ${contar(r.anios, "año", "años")} y ${contar(r.meses, "mes", "meses")}`,
      filas: [
        { nombre: "Por antigüedad", nota: notaAntiguedad(r), valor: formatearPesos(r.antiguedad) },
        {
          nombre: "Preaviso",
          nota: notaPreaviso(r, huboPreaviso),
          valor: formatearPesos(r.preaviso),
        },
        {
          nombre: "Integración del mes",
          nota: `${contar(r.diasIntegracion, "día", "días")} hasta fin de mes`,
          valor: formatearPesos(r.integracion),
        },
        {
          nombre: "Aguinaldo",
          nota: "un doceavo del preaviso y la integración",
          valor: formatearPesos(r.sac),
        },
      ],
      total: { nombre: "Total", valor: formatearPesos(r.total) },
    };
  }, [sueldo, ingreso, despido, mesesPrueba, huboPreaviso, tope]);

  let aviso = "Completá tu sueldo y la fecha en que entraste.";
  if (despido && despido < VIGENCIA) {
    aviso = "Para despidos anteriores al 6/3/2026 regían otras reglas: esta calculadora no los cubre.";
  } else if (ingreso && despido && despido < ingreso) {
    aviso = "La fecha de despido no puede ser anterior a la de ingreso.";
  }

  return (
    <div className="calculator">
      <div className="card">
        <CampoNumero
          pesos
          etiqueta="Mejor sueldo bruto mensual"
          ayuda="Del último año, sin contar aguinaldo ni vacaciones."
          placeholder="850.000"
          value={sueldo}
          onChange={setSueldo}
        />
        <div className="row">
          <CampoFecha
            etiqueta="Fecha de ingreso"
            value={ingreso}
            max={despido}
            onChange={setIngreso}
          />
          <CampoFecha
            etiqueta="Fecha del despido"
            value={despido}
            min={VIGENCIA}
            onChange={setDespidoElegido}
          />
        </div>
        <CampoOpciones
          etiqueta="¿Te avisaron con la anticipación que marca la ley?"
          value={preaviso}
          onChange={setPreaviso}
        >
          <option value="no">No, fue sin aviso previo</option>
          <option value="si">Sí, 1 o 2 meses antes</option>
        </CampoOpciones>

        <details className="optional">
          <summary>Datos de tu convenio (opcional)</summary>
          <CampoOpciones
            etiqueta="Período de prueba"
            ayuda="El convenio puede ampliarlo: 8 meses en empresas de 6 a 100 personas, 1 año en las de hasta 5."
            value={mesesPrueba}
            onChange={setMesesPrueba}
          >
            <option value="6">6 meses (lo general)</option>
            <option value="8">8 meses</option>
            <option value="12">1 año</option>
          </CampoOpciones>
          <CampoNumero
            pesos
            etiqueta="Tope del convenio"
            ayuda="Tres veces su salario promedio. Si no lo sabés, dejalo vacío."
            value={tope}
            onChange={setTope}
          />
        </details>
      </div>
      <Resultado datos={datos} aviso={aviso} />
    </div>
  );
}
