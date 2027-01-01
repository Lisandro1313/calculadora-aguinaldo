"use client";

import { useEffect, useMemo, useState } from "react";
import AdSlot from "./AdSlot";
import { calcularIndemnizacion, VIGENCIA } from "@/lib/indemnizacion";

function formatARS(n: number): string {
  return n.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function hoyLocal(): string {
  const d = new Date();
  const dos = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

export default function CalculadoraIndemnizacion() {
  const [sueldo, setSueldo] = useState<string>("");
  const [ingreso, setIngreso] = useState<string>("");

  const [despido, setDespido] = useState<string>("");
  const [mesesPrueba, setMesesPrueba] = useState<6 | 8 | 12>(6);
  const [huboPreaviso, setHuboPreaviso] = useState(false);
  const [tope, setTope] = useState<string>("");

  // La fecha de hoy se carga en el navegador, no al compilar la página
  useEffect(() => setDespido(hoyLocal()), []);

  const r = useMemo(
    () =>
      calcularIndemnizacion({
        sueldo: parseFloat(sueldo),
        ingreso,
        despido,
        mesesPrueba,
        huboPreaviso,
        tope: parseFloat(tope) || undefined,
      }),
    [sueldo, ingreso, despido, mesesPrueba, huboPreaviso, tope]
  );

  const aviso =
    despido && despido < VIGENCIA
      ? "Para despidos anteriores al 6/3/2026 regían otras reglas: esta calculadora no los cubre."
      : ingreso && despido && despido < ingreso
        ? "La fecha de despido no puede ser anterior a la de ingreso."
        : "Ingresá tu sueldo y la fecha de ingreso";

  return (
    <>
      <div className="card">
        <div className="field">
          <label htmlFor="sueldo">
            Mejor sueldo BRUTO mensual
            <span className="hint"> — el mejor mes del último año, sin contar aguinaldo ni vacaciones</span>
          </label>
          <div className="input-money">
            <span>$</span>
            <input
              id="sueldo"
              type="number"
              inputMode="decimal"
              placeholder="Ej: 850000"
              value={sueldo}
              onChange={(e) => setSueldo(e.target.value)}
              min="0"
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="ingreso">Fecha de ingreso al trabajo</label>
          <input
            id="ingreso"
            type="date"
            value={ingreso}
            max={despido || undefined}
            onChange={(e) => setIngreso(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="despido">Fecha del despido</label>
          <input
            id="despido"
            type="date"
            value={despido}
            min={VIGENCIA}
            onChange={(e) => setDespido(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="preaviso">¿Te avisaron con la anticipación que marca la ley?</label>
          <select
            id="preaviso"
            value={huboPreaviso ? "si" : "no"}
            onChange={(e) => setHuboPreaviso(e.target.value === "si")}
          >
            <option value="no">No, fue sin aviso previo</option>
            <option value="si">Sí, con 1 o 2 meses de anticipación</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="prueba">
            Período de prueba
            <span className="hint"> — cambia solo si tu convenio lo amplía</span>
          </label>
          <select
            id="prueba"
            value={mesesPrueba}
            onChange={(e) => setMesesPrueba(Number(e.target.value) as 6 | 8 | 12)}
          >
            <option value={6}>6 meses (lo general)</option>
            <option value={8}>8 meses (convenio, empresas de 6 a 100 personas)</option>
            <option value={12}>1 año (convenio, empresas de hasta 5 personas)</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="tope">
            Tope de tu convenio
            <span className="hint"> — opcional: tres veces su salario promedio</span>
          </label>
          <div className="input-money">
            <span>$</span>
            <input
              id="tope"
              type="number"
              inputMode="decimal"
              placeholder="Si no lo sabés, dejalo vacío"
              value={tope}
              onChange={(e) => setTope(e.target.value)}
              min="0"
            />
          </div>
        </div>

        {r ? (
          <>
            <div className="result">
              <div className="label">Indemnización estimada total</div>
              <div className="amount">{formatARS(r.total)}</div>
              <div className="detail">
                Antigüedad: {r.anios} año(s) y {r.meses} mes(es)
              </div>
            </div>

            <table className="breakdown">
              <tbody>
                <tr>
                  <td>
                    Indemnización por antigüedad
                    <br />
                    <span style={{ color: "var(--muted)", fontSize: 13 }}>
                      {r.enPrueba
                        ? "No corresponde (período de prueba)"
                        : `${r.periodos} × ${formatARS(r.base)}${r.topeAplicado ? " (con tope)" : ""} — art. 245 LCT`}
                    </span>
                  </td>
                  <td className="amt">{formatARS(r.antiguedad)}</td>
                </tr>
                <tr>
                  <td>
                    Preaviso
                    <br />
                    <span style={{ color: "var(--muted)", fontSize: 13 }}>
                      {r.enPrueba
                        ? "No corresponde (período de prueba)"
                        : huboPreaviso
                          ? "Ya te avisaron con tiempo"
                          : r.mesesPreaviso === 1
                            ? "1 mes (hasta 5 años de antigüedad)"
                            : "2 meses (más de 5 años de antigüedad)"}
                    </span>
                  </td>
                  <td className="amt">{formatARS(r.preaviso)}</td>
                </tr>
                <tr>
                  <td>
                    Integración del mes de despido
                    <br />
                    <span style={{ color: "var(--muted)", fontSize: 13 }}>
                      {r.diasIntegracion} día(s) hasta fin de mes — art. 233 LCT
                    </span>
                  </td>
                  <td className="amt">{formatARS(r.integracion)}</td>
                </tr>
                <tr>
                  <td>
                    Aguinaldo sobre esos conceptos
                    <br />
                    <span style={{ color: "var(--muted)", fontSize: 13 }}>
                      Una doceava parte del preaviso y la integración
                    </span>
                  </td>
                  <td className="amt">{formatARS(r.sac)}</td>
                </tr>
                <tr className="total-row">
                  <td>Total estimado</td>
                  <td className="amt">{formatARS(r.total)}</td>
                </tr>
              </tbody>
            </table>
          </>
        ) : (
          <div className="result empty">
            <div className="amount">Completá los datos 👆</div>
            <div className="detail">
              {aviso}
            </div>
          </div>
        )}
      </div>

      <AdSlot slot="top" />
    </>
  );
}
