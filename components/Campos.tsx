"use client";

import { useId, useState, type ReactNode } from "react";
import { formatearNumero, leerNumero } from "@/lib/numeros";

type CampoProps = {
  etiqueta: string;
  ayuda?: string;
  value: string;
  onChange: (valor: string) => void;
};

// Es de texto porque type="number" lee "850.000" como 850
export function CampoNumero({
  etiqueta,
  ayuda,
  value,
  onChange,
  pesos = false,
  placeholder,
}: CampoProps & { pesos?: boolean; placeholder?: string }) {
  const id = useId();
  const [revisar, setRevisar] = useState(false);
  const numero = leerNumero(value);
  const invalido = revisar && Number.isNaN(numero);
  const mensaje = invalido
    ? `Escribí solo el número, por ejemplo ${pesos ? "850.000" : "7,5"}.`
    : ayuda;

  function alSalir() {
    setRevisar(true);
    if (numero !== null && !Number.isNaN(numero)) onChange(formatearNumero(numero));
  }

  return (
    <div className="field">
      <label htmlFor={id}>{etiqueta}</label>
      <div className={pesos ? "input-money" : undefined}>
        {pesos && <span aria-hidden>$</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            setRevisar(false);
            onChange(e.target.value);
          }}
          onBlur={alSalir}
          aria-invalid={invalido}
          aria-describedby={mensaje ? `${id}-ayuda` : undefined}
        />
      </div>
      {mensaje && (
        <p id={`${id}-ayuda`} className={invalido ? "hint error" : "hint"}>
          {mensaje}
        </p>
      )}
    </div>
  );
}

export function CampoFecha({
  etiqueta,
  ayuda,
  value,
  onChange,
  min = "1940-01-01",
  max,
}: CampoProps & { min?: string; max?: string }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{etiqueta}</label>
      <input
        id={id}
        type="date"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={ayuda ? `${id}-ayuda` : undefined}
      />
      {ayuda && <p id={`${id}-ayuda`} className="hint">{ayuda}</p>}
    </div>
  );
}

export function CampoOpciones({
  etiqueta,
  ayuda,
  value,
  onChange,
  children,
}: CampoProps & { children: ReactNode }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{etiqueta}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={ayuda ? `${id}-ayuda` : undefined}
      >
        {children}
      </select>
      {ayuda && <p id={`${id}-ayuda`} className="hint">{ayuda}</p>}
    </div>
  );
}
