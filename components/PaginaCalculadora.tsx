import type { ReactNode } from "react";
import AdSlot from "./AdSlot";
import Encabezado from "./Encabezado";
import SiteFooter from "./SiteFooter";
import ToolsNav from "./ToolsNav";

type Pregunta = { q: string; a: string };

type Props = {
  ruta: string;
  titulo: string;
  bajada: string;
  calculadora: ReactNode;
  faqs: Pregunta[];
  disclaimer: string;
  children: ReactNode;
};

function datosDePreguntas(faqs: Pregunta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export default function PaginaCalculadora({
  ruta,
  titulo,
  bajada,
  calculadora,
  faqs,
  disclaimer,
  children,
}: Props) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosDePreguntas(faqs)) }}
      />
      <Encabezado titulo={titulo} bajada={bajada} />

      <main className="container">
        {calculadora}
        <AdSlot slot="top" />

        {children}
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

        <ToolsNav actual={ruta} />
        <AdSlot slot="bottom" />
      </main>

      <SiteFooter nombre={titulo} disclaimer={disclaimer} />
    </>
  );
}
