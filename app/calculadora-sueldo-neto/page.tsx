import type { Metadata } from "next";
import CalculadoraSueldoNeto from "@/components/CalculadoraSueldoNeto";
import PaginaCalculadora from "@/components/PaginaCalculadora";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: `Calculadora de Sueldo Neto ${siteConfig.anio} | De Bruto a En Mano (Argentina)`,
  description:
    "Calculá tu sueldo neto (en mano) a partir del bruto. Descuentos de ley: jubilación 11%, PAMI 3% y obra social 3%. Gratis, al instante y para Argentina.",
  keywords: [
    "calculadora de sueldo neto",
    "sueldo bruto a neto",
    "cuanto cobro en mano",
    "calcular sueldo neto",
    "descuentos del sueldo",
    "sueldo en mano argentina",
  ],
  alternates: { canonical: "/calculadora-sueldo-neto" },
  openGraph: {
    title: `Calculadora de Sueldo Neto ${siteConfig.anio} (Argentina)`,
    description:
      "De sueldo bruto a sueldo en mano en segundos. Descuentos de ley incluidos.",
    url: "/calculadora-sueldo-neto",
    type: "website",
    locale: "es_AR",
  },
};

const faqs = [
  {
    q: "¿Cómo se calcula el sueldo neto a partir del bruto?",
    a: "Al sueldo bruto se le restan los descuentos obligatorios de ley: 11% de jubilación, 3% de Ley 19.032 (PAMI) y 3% de obra social. En total un 17%. Lo que queda es tu sueldo neto o 'de bolsillo'. Por ejemplo, sobre un bruto de $1.000.000 te descuentan $170.000 y cobrás $830.000.",
  },
  {
    q: "¿Qué descuentos tiene el sueldo en Argentina?",
    a: "Para un empleado en relación de dependencia los descuentos de ley son: Jubilación (11%), Ley 19.032 / INSSJP-PAMI (3%) y Obra social (3%). Suman 17% del sueldo bruto remunerativo.",
  },
  {
    q: "¿Este cálculo incluye el Impuesto a las Ganancias?",
    a: "No. Esta calculadora muestra los descuentos de ley (17%) que tienen todos los empleados. El Impuesto a las Ganancias solo lo pagan los sueldos más altos que superan un mínimo no imponible, y varía según tu situación familiar y deducciones. Tampoco incluye la cuota sindical ni otros descuentos de tu convenio: mirá tu recibo.",
  },
  {
    q: "¿El aguinaldo también tiene descuentos?",
    a: "Sí. Al aguinaldo se le aplican los mismos descuentos de ley (17%), por eso el aguinaldo que cobrás en mano es un poco menor al 50% de tu sueldo. Podés calcular el aguinaldo bruto con nuestra Calculadora de Aguinaldo.",
  },
];

export default function Page() {
  return (
    <PaginaCalculadora
      ruta="/calculadora-sueldo-neto"
      titulo="Calculadora de Sueldo Neto"
      bajada="Cuánto te queda en mano de tu sueldo bruto."
      calculadora={<CalculadoraSueldoNeto />}
      faqs={faqs}
      disclaimer="Cálculo estimado con fines informativos. No incluye Impuesto a las Ganancias. Para tu liquidación final consultá tu recibo de sueldo oficial."
    >
      <section className="content">
        <h2>¿Cómo paso de sueldo bruto a neto?</h2>
        <p>
          El <strong>sueldo bruto</strong> es el total que figura arriba en tu
          recibo. El <strong>sueldo neto</strong> (o "en mano") es lo que
          realmente cobrás después de los descuentos obligatorios de ley.
        </p>
        <div className="formula-box">
          Sueldo neto = <b>Sueldo bruto</b> − 17% (descuentos de ley)
        </div>
        <p>Esos descuentos se reparten así:</p>
        <ul>
          <li>Jubilación: <strong>11%</strong></li>
          <li>Ley 19.032 (PAMI / INSSJP): <strong>3%</strong></li>
          <li>Obra social: <strong>3%</strong></li>
        </ul>
      </section>

      <section className="content">
        <h2>Ejemplo práctico</h2>
        <p>
          Si tu sueldo bruto es de <strong>$1.000.000</strong>, los descuentos
          de ley se calculan sobre ese monto:
        </p>
        <table className="breakdown">
          <tbody>
            <tr>
              <th scope="row">Sueldo bruto</th>
              <td>$1.000.000</td>
            </tr>
            <tr>
              <th scope="row">Jubilación</th>
              <td>11%</td>
            </tr>
            <tr>
              <th scope="row">Ley 19.032 (PAMI)</th>
              <td>3%</td>
            </tr>
            <tr>
              <th scope="row">Obra social</th>
              <td>3%</td>
            </tr>
            <tr>
              <th scope="row">Total descontado</th>
              <td>− $170.000</td>
            </tr>
            <tr className="total-row">
              <th scope="row">Sueldo neto (en mano)</th>
              <td>$830.000</td>
            </tr>
          </tbody>
        </table>
        <p>
          Es decir, sobre un bruto de un millón cobrás{" "}
          <strong>$830.000 en mano</strong>, siempre que tu sueldo no supere el
          mínimo del Impuesto a las Ganancias.
        </p>
      </section>
    </PaginaCalculadora>
  );
}
