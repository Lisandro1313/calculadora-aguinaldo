import type { Metadata } from "next";
import CalculadoraVacaciones from "@/components/CalculadoraVacaciones";
import PaginaCalculadora from "@/components/PaginaCalculadora";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title:
    `Calculadora de Vacaciones ${siteConfig.anio} | Cuántos días me corresponden (Argentina)`,
  description:
    "Calculá cuántos días de vacaciones te corresponden según tu antigüedad y cuánto cobrás. Según la Ley de Contrato de Trabajo (art. 150). Gratis y al instante.",
  keywords: [
    "calculadora de vacaciones",
    "cuantos dias de vacaciones me corresponden",
    "dias de vacaciones por antiguedad",
    "vacaciones argentina",
    "cuanto cobro de vacaciones",
    "calcular vacaciones",
  ],
  alternates: { canonical: "/calculadora-vacaciones" },
  openGraph: {
    title: `Calculadora de Vacaciones ${siteConfig.anio} (Argentina)`,
    description:
      "Cuántos días de vacaciones te corresponden y cuánto cobrás, según tu antigüedad.",
    url: "/calculadora-vacaciones",
    type: "website",
    locale: "es_AR",
  },
};

const faqs = [
  {
    q: "¿Cuántos días de vacaciones me corresponden en Argentina?",
    a: "Según la Ley de Contrato de Trabajo (art. 150) los días corridos de vacaciones dependen de tu antigüedad: hasta 5 años, 14 días; más de 5 y hasta 10, 21 días; más de 10 y hasta 20, 28 días; y más de 20 años, 35 días. La antigüedad se cuenta al 31 de diciembre del año al que corresponden las vacaciones.",
  },
  {
    q: "¿Cómo se calcula cuánto se cobra de vacaciones?",
    a: "El valor de cada día de vacaciones se obtiene dividiendo tu sueldo mensual por 25 (art. 155 LCT). Después multiplicás ese valor por la cantidad de días que te corresponden. Por eso el día de vacaciones se paga un poco más que un día normal de trabajo.",
  },
  {
    q: "¿Y si trabajé menos de 6 meses?",
    a: "Si no llegaste a la mitad de los días hábiles del año, te corresponden vacaciones proporcionales: 1 día de descanso por cada 20 trabajados (art. 153). La calculadora lo aplica sola según tu fecha de ingreso. Las licencias pagas y los días de enfermedad cuentan como trabajados; si tuviste una licencia larga sin sueldo, el resultado puede ser menor.",
  },
  {
    q: "¿Las vacaciones no gozadas se pagan?",
    a: "Sí, pero solo en caso de extinción del contrato (despido o renuncia): se pagan los días proporcionales no gozados de ese año. Durante la relación laboral las vacaciones deben tomarse, no se pueden cambiar por dinero.",
  },
];

export default function Page() {
  return (
    <PaginaCalculadora
      ruta="/calculadora-vacaciones"
      titulo="Calculadora de Vacaciones"
      bajada="Cuántos días te corresponden y cuánto cobrás por ellos."
      calculadora={<CalculadoraVacaciones />}
      faqs={faqs}
      disclaimer="Cálculo estimado con fines informativos. Para tu liquidación final consultá tu recibo de sueldo oficial."
    >
      <section className="content">
        <h2>¿Cuántos días de vacaciones me corresponden?</h2>
        <p>
          La cantidad de días de vacaciones depende de tu{" "}
          <strong>antigüedad</strong> en el trabajo (art. 150 LCT):
        </p>
        <ul>
          <li>Hasta 5 años: <strong>14 días</strong> corridos</li>
          <li>Más de 5 y hasta 10 años: <strong>21 días</strong></li>
          <li>Más de 10 y hasta 20 años: <strong>28 días</strong></li>
          <li>Más de 20 años: <strong>35 días</strong></li>
        </ul>
        <p>
          Si en el año trabajaste menos de la mitad de los días laborables, es{" "}
          <strong>un día cada 20 trabajados</strong> (art. 153).
        </p>
        <h3>¿Cuánto se cobra?</h3>
        <div className="formula-box">
          Cobro = (<b>Sueldo</b> ÷ 25) × días de vacaciones
        </div>
        <p>
          El día de vacaciones se calcula dividiendo el sueldo por 25 (no por
          30), por eso se paga un poco más que un día normal.
        </p>
      </section>

      <section className="content">
        <h2>Ejemplo práctico</h2>
        <p>
          Supongamos que tenés <strong>7 años de antigüedad</strong> y un
          sueldo de <strong>$750.000</strong>. Como estás en el tramo de 5 a 10
          años, te corresponden <strong>21 días corridos</strong> de
          vacaciones.
        </p>
        <div className="formula-box">
          Valor del día = $750.000 ÷ 25 = <b>$30.000</b>
        </div>
        <div className="formula-box">
          Cobro de vacaciones = $30.000 × 21 = <b>$630.000</b>
        </div>
        <p>
          Esos mismos 21 días de sueldo común serían $525.000 ($750.000 ÷ 30 × 21).
          La diferencia, $105.000, es el "plus vacacional".
        </p>
      </section>
    </PaginaCalculadora>
  );
}
