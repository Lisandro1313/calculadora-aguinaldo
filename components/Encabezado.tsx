export default function Encabezado({ titulo, bajada }: { titulo: string; bajada: string }) {
  return (
    <header className="site-header">
      <div className="container">
        <h1>{titulo}</h1>
        <p>{bajada}</p>
      </div>
    </header>
  );
}
