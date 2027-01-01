import Link from "next/link";
import { TOOLS } from "@/lib/tools";

export default function ToolsNav({ actual }: { actual?: string }) {
  return (
    <nav className="tools-nav" aria-labelledby="otras">
      <h2 id="otras">{actual ? "Otras calculadoras" : "Calculadoras"}</h2>
      {TOOLS.filter((t) => t.href !== actual).map((t) => (
        <Link key={t.href} href={t.href} className="tool-link">
          <strong>{t.short}</strong>
          <span>{t.desc}</span>
        </Link>
      ))}
    </nav>
  );
}
