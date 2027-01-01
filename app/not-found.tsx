import type { Metadata } from "next";
import Encabezado from "@/components/Encabezado";
import SiteFooter from "@/components/SiteFooter";
import ToolsNav from "@/components/ToolsNav";

export const metadata: Metadata = { title: "Página no encontrada | Calculadoras Laborales" };

export default function NotFound() {
  return (
    <>
      <Encabezado
        titulo="Esta página no existe"
        bajada="Puede que el enlace esté mal escrito. Estas son las calculadoras del sitio."
      />
      <main className="container">
        <ToolsNav />
      </main>
      <SiteFooter
        nombre="Calculadoras Laborales"
        disclaimer="Este sitio ofrece cálculos estimados con fines informativos. No constituye asesoramiento legal ni contable."
      />
    </>
  );
}
