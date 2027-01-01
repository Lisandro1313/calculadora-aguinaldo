import type { Metadata } from "next";
import CalculadoraAguinaldo from "@/components/CalculadoraAguinaldo";
import PaginaCalculadora from "@/components/PaginaCalculadora";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: `Calculadora de Aguinaldo ${siteConfig.anio} | Cuánto cobro de SAC (Argentina)`,
  description:
    `Calculá tu aguinaldo (SAC) ${siteConfig.anio} gratis y al instante. Ingresá tu mejor sueldo del semestre y descubrí cuánto te corresponde de aguinaldo en Argentina. Fórmula oficial y aguinaldo proporcional.`,
  keywords: [
    "calculadora de aguinaldo",
    `aguinaldo ${siteConfig.anio}`,
    "como calcular el aguinaldo",
    "SAC",
    "aguinaldo proporcional",
    "cuanto cobro de aguinaldo",
    "sueldo anual complementario",
    "aguinaldo argentina",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `Calculadora de Aguinaldo ${siteConfig.anio} (Argentina) — Gratis y al instante`,
    description:
      "Ingresá tu mejor sueldo del semestre y calculá cuánto cobrás de aguinaldo. Incluye aguinaldo proporcional.",
    url: siteConfig.url,
    siteName: "Calculadora de Aguinaldo",
    locale: "es_AR",
    type: "website",
  },
};

const faqs = [
  {
    q: "¿Cómo se calcula el aguinaldo en Argentina?",
    a: "El aguinaldo (SAC) equivale al 50% de la mejor remuneración mensual bruta que cobraste dentro del semestre. Por ejemplo, si tu mejor sueldo fue de $800.000, tu aguinaldo será de $400.000. Si no trabajaste el semestre completo, se calcula de forma proporcional a los días trabajados.",
  },
  {
    q: `¿Cuándo se paga el aguinaldo ${siteConfig.anio}?`,
    a: "La primera cuota (SAC) se paga hasta el 30 de junio y corresponde al primer semestre (enero–junio). La segunda cuota se paga hasta el 18 de diciembre y corresponde al segundo semestre (julio–diciembre).",
  },
  {
    q: "¿Qué es el aguinaldo proporcional?",
    a: "Si entraste con el semestre empezado, te corresponde la parte proporcional a los días trabajados: (mejor sueldo ÷ 2) × (días trabajados ÷ días del semestre). Si dejás el trabajo antes de que termine, es la doceava parte de todo lo que ganaste en ese semestre (art. 123 LCT).",
  },
  {
    q: "¿El aguinaldo se calcula sobre el sueldo bruto o neto?",
    a: "Se calcula sobre el sueldo BRUTO (antes de los descuentos de jubilación, obra social, etc.). Sobre el monto del aguinaldo sí se aplican luego los descuentos de ley, por eso lo que cobrás en mano es un poco menos.",
  },
  {
    q: "¿Las horas extra y comisiones cuentan para el aguinaldo?",
    a: "Sí. Se toma la mejor remuneración mensual del semestre, e incluye horas extra, comisiones, premios y todo concepto remunerativo. Por eso conviene usar el mes en que más cobraste.",
  },
  {
    q: "¿Los monotributistas cobran aguinaldo?",
    a: "No. El aguinaldo es un derecho de los trabajadores en relación de dependencia (empleados registrados). Los monotributistas y autónomos no perciben SAC.",
  },
];

export default function Home() {
  return (
    <PaginaCalculadora
      ruta="/"
      titulo="Calculadora de Aguinaldo"
      bajada="Cuánto te corresponde de aguinaldo (SAC), en bruto y en mano."
      calculadora={<CalculadoraAguinaldo />}
      faqs={faqs}
      disclaimer="Este sitio ofrece un cálculo estimado con fines informativos. Para tu liquidación final consultá a tu empleador, contador o el recibo de sueldo oficial."
    >
      <section className="content">
        <h2>¿Cómo se calcula el aguinaldo?</h2>
        <p>
          El <strong>aguinaldo</strong> o <strong>SAC</strong> (Sueldo Anual
          Complementario) es un sueldo extra que en Argentina se paga en dos
          cuotas al año. Cada cuota equivale al <strong>50% de la mejor
          remuneración mensual bruta</strong> que cobraste dentro del
          semestre correspondiente.
        </p>
        <div className="formula-box">
          Aguinaldo = <b>Mejor sueldo bruto del semestre</b> ÷ 2
        </div>
        <p>
          Si entraste con el semestre empezado, corresponde el{" "}
          <strong>aguinaldo proporcional</strong>:
        </p>
        <div className="formula-box">
          (<b>Mejor sueldo</b> ÷ 2) × (<b>días trabajados</b> ÷ días del semestre)
        </div>
        <p>
          Y si dejás el trabajo antes de que termine, sea por renuncia o despido, la ley
          toma todo lo que ganaste en ese semestre (art. 123):
        </p>
        <div className="formula-box">
          <b>Total bruto ganado en el semestre</b> ÷ 12
        </div>
        <p>
          Con sueldos parejos, las dos cuentas dan casi lo mismo.
        </p>
      </section>

      <section className="content">
        <h2>Ejemplo práctico</h2>
        <p>
          Supongamos que trabajaste todo el semestre y tu mejor sueldo bruto
          fue de <strong>$900.000</strong>. El aguinaldo se calcula así:
        </p>
        <div className="formula-box">
          $900.000 ÷ 2 = <b>$450.000</b> de aguinaldo bruto
        </div>
        <p>
          Ese es el monto bruto. Como al SAC se le aplican los descuentos de
          ley (17%: jubilación, PAMI y obra social), en mano cobrarías
          aproximadamente <strong>$373.500</strong>:
        </p>
        <div className="formula-box">
          $450.000 − 17% = <b>$373.500</b> aproximados en mano
        </div>
        <p>
          Y si solo trabajaste, por ejemplo, <strong>90 de los 181 días</strong>{" "}
          del semestre, el aguinaldo proporcional sería: ($900.000 ÷ 2) × (90 ÷
          181) = <strong>$223.757</strong> brutos.
        </p>
      </section>

      <section className="content">
        <h2>¿Cuándo se cobra el aguinaldo?</h2>
        <p>
          La ley establece dos pagos al año:
        </p>
        <h3>Primera cuota — hasta el 30 de junio</h3>
        <p>
          Corresponde al primer semestre (enero a junio).
        </p>
        <h3>Segunda cuota — hasta el 18 de diciembre</h3>
        <p>
          Corresponde al segundo semestre (julio a diciembre), justo antes de
          las fiestas.
        </p>
      </section>
    </PaginaCalculadora>
  );
}
