import type { Metadata } from "next";
import CalculadoraIndemnizacion from "@/components/CalculadoraIndemnizacion";
import ToolsNav from "@/components/ToolsNav";
import AdSlot from "@/components/AdSlot";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    "Calculadora de Indemnización por Despido 2026 | Cuánto me corresponde (Argentina)",
  description:
    "Calculá tu indemnización por despido sin causa en Argentina. Actualizada con la Ley 27.802: antigüedad, tope, preaviso e integración del mes. Gratis y con el detalle.",
  keywords: [
    "calculadora de indemnizacion",
    "indemnizacion por despido",
    "cuanto me corresponde de indemnizacion",
    "despido sin causa",
    "art 245 LCT",
    "calcular indemnizacion argentina",
    "preaviso despido",
  ],
  alternates: { canonical: "/calculadora-indemnizacion" },
  openGraph: {
    title: "Calculadora de Indemnización por Despido 2026 (Argentina)",
    description:
      "Calculá cuánto te corresponde por despido sin causa: antigüedad, preaviso, integración y SAC.",
    url: "/calculadora-indemnizacion",
    type: "website",
    locale: "es_AR",
  },
};

const faqs = [
  {
    q: "¿Cómo se calcula la indemnización por despido en Argentina?",
    a: "Por un despido sin causa, pasado el período de prueba, se suman: (1) antigüedad: un mes de tu mejor sueldo bruto por cada año o fracción mayor de 3 meses; (2) preaviso, si no te avisaron: 1 mes hasta los 5 años de antigüedad o 2 meses si los superás; (3) integración: los días que faltan hasta fin de mes; (4) el aguinaldo proporcional sobre el preaviso y la integración.",
  },
  {
    q: "¿Qué cambió con la Ley 27.802?",
    a: "Rige desde el 6 de marzo de 2026. Aclara que el aguinaldo, las vacaciones y los premios que no son mensuales no entran en la base. Un concepto cuenta como habitual si se cobró al menos 6 meses del último año. Los variables, como horas extra y comisiones, se promedian. También fija por ley que el tope del convenio no puede bajar la base a menos del 67% del sueldo, y que no hace falta preaviso durante el período de prueba.",
  },
  {
    q: "¿Cuánto dura el período de prueba?",
    a: "Seis meses desde la Ley 27.742, de 2024. El convenio colectivo puede ampliarlo a 8 meses en empresas de 6 a 100 personas, o a un año en las de hasta 5. Durante ese tiempo el despido no genera indemnización ni preaviso. Si nunca te registraron, se considera que no hubo período de prueba.",
  },
  {
    q: "¿Qué es el tope del convenio?",
    a: "La base no puede superar tres veces el salario promedio de tu convenio colectivo. Aun así, nunca puede quedar por debajo del 67% de tu sueldo. Solo afecta a la indemnización por antigüedad. Si no lo conocés, preguntá en tu sindicato o dejá el campo vacío: el resultado sale sin tope.",
  },
  {
    q: "¿Cobro indemnización si renuncio?",
    a: "No. Corresponde cuando te despiden sin causa justa. Si renunciás, igual te tienen que pagar los días trabajados, el aguinaldo proporcional y las vacaciones no gozadas.",
  },
  {
    q: "¿Este cálculo es exacto?",
    a: "Es una estimación. No incluye los días trabajados, las vacaciones no gozadas ni el aguinaldo del semestre, que se pagan aparte. Tampoco sirve para actividades con régimen propio, como la construcción o las casas particulares. Para un número exacto, consultá a un abogado laboral.",
  },
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="site-header">
        <div className="container">
          <span className="badge">🇦🇷 Argentina · 2026</span>
          <h1>Calculadora de Indemnización por Despido</h1>
          <p>
            Calculá cuánto te corresponde por un despido sin causa. Gratis y al
            instante.
          </p>
        </div>
      </header>

      <main className="container">
        <CalculadoraIndemnizacion />

        <section className="content">
          <h2>¿Cómo se calcula la indemnización por despido?</h2>
          <p>
            Cuando te despiden <strong>sin causa</strong>, la ley argentina (LCT)
            te reconoce varios conceptos. Los principales son:
          </p>
          <h3>1. Indemnización por antigüedad (art. 245)</h3>
          <div className="formula-box">
            <b>Mejor sueldo bruto</b> × años trabajados (con el tope del convenio)
          </div>
          <p>
            Un sueldo por cada año, y uno como mínimo. Las fracciones mayores a 3
            meses cuentan como un año completo. Empieza a corresponder después del
            período de prueba, que es de 6 meses.
          </p>
          <h3>2. Preaviso</h3>
          <p>
            Si no te avisaron con tiempo: 1 mes de sueldo hasta los 5 años de
            antigüedad, o 2 meses si los superás.
          </p>
          <h3>3. Integración del mes de despido</h3>
          <p>
            Si te despiden sin preaviso antes de fin de mes, te pagan también los
            días que faltan para terminarlo.
          </p>
          <h3>4. Aguinaldo sobre el preaviso y la integración</h3>
          <p>Una doceava parte de esos dos conceptos.</p>
          <p>
            Fuente:{" "}
            <a
              href="https://servicios.infoleg.gob.ar/infolegInternet/anexos/25000-29999/25552/texact.htm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ley de Contrato de Trabajo, texto actualizado
            </a>{" "}
            (artículos 92 bis, 231, 232, 233 y 245).
          </p>
        </section>

        <section className="content">
          <h2>Ejemplo práctico</h2>
          <p>
            Imaginá un trabajador con <strong>3 años y 8 meses</strong> de
            antigüedad, despedido sin causa ni aviso el último día del mes, cuyo mejor sueldo bruto fue de{" "}
            <strong>$800.000</strong>:
          </p>
          <ul style={{ margin: "0 0 12px 20px", color: "#334155" }}>
            <li>
              <strong>Antigüedad (art. 245):</strong> 3 años + una fracción mayor
              a 3 meses = 4 sueldos → $800.000 × 4 = <strong>$3.200.000</strong>.
            </li>
            <li>
              <strong>Preaviso:</strong> tiene menos de 5 años, así que es 1
              sueldo = <strong>$800.000</strong>.
            </li>
            <li>
              <strong>SAC sobre el preaviso:</strong> $800.000 ÷ 12 ≈{" "}
              <strong>$66.667</strong>.
            </li>
          </ul>
          <div className="formula-box">
            Total ≈ $3.200.000 + $800.000 + $66.667 = <b>$4.066.667</b>
          </div>
          <p>
            Este es un cálculo orientativo de los conceptos principales; podrían
            sumarse los días trabajados, las vacaciones no gozadas y el aguinaldo
            del semestre.
          </p>
        </section>

        <AdSlot slot="inline" />

        <section className="content faq">
          <h2>Preguntas frecuentes</h2>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>

        <h2 style={{ fontSize: 18, margin: "10px 0 0" }}>Otras calculadoras</h2>
        <ToolsNav actual="/calculadora-indemnizacion" />

        <AdSlot slot="bottom" />
      </main>

      <SiteFooter
        nombre="Calculadora de Indemnización"
        disclaimer="Cálculo estimado con fines informativos. No reemplaza el asesoramiento de un abogado laboral ni la liquidación final oficial."
      />
    </>
  );
}
