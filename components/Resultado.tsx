import type { DatosResultado, Fila } from "@/lib/texto-resultado";
import CompartirResultado from "./CompartirResultado";

function FilaDetalle({ fila, className }: { fila: Fila; className?: string }) {
  return (
    <tr className={className}>
      <th scope="row">
        {fila.nombre}
        {fila.nota && <small>{fila.nota}</small>}
      </th>
      <td>{fila.valor}</td>
    </tr>
  );
}

// datos es null mientras falte completar algo; aviso dice qué falta
export default function Resultado({
  datos,
  aviso,
}: {
  datos: DatosResultado | null;
  aviso: string;
}) {
  return (
    <section className="result" aria-label="Resultado">
      <div className="result-main" role="status">
        <h2>{datos ? datos.titulo : "Resultado"}</h2>
        {datos && <strong>{datos.importe}</strong>}
        <p>{datos ? datos.aclaracion : aviso}</p>
      </div>

      {datos && (
        <div className="result-detail">
          <table className="breakdown">
            <tbody>
              {datos.filas.map((fila) => (
                <FilaDetalle key={fila.nombre} fila={fila} />
              ))}
              {datos.total && <FilaDetalle fila={datos.total} className="total-row" />}
            </tbody>
          </table>
          <CompartirResultado datos={datos} />
        </div>
      )}
    </section>
  );
}
