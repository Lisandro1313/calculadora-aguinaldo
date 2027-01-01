// Lista central de calculadoras. La usan el menú de arriba (SiteNav)
// y el bloque "Otras calculadoras" del pie (ToolsNav).

export type Tool = {
  href: string;
  short: string;
  desc: string;
};

export const TOOLS: Tool[] = [
  {
    href: "/",
    short: "Aguinaldo",
    desc: "Cuánto cobrás de SAC (aguinaldo)",
  },
  {
    href: "/calculadora-sueldo-neto",
    short: "Sueldo neto",
    desc: "De sueldo bruto a sueldo en mano",
  },
  {
    href: "/calculadora-indemnizacion",
    short: "Indemnización",
    desc: "Cuánto te corresponde por despido",
  },
  {
    href: "/calculadora-vacaciones",
    short: "Vacaciones",
    desc: "Días que te corresponden y cuánto cobrás",
  },
  {
    href: "/calculadora-horas-extra",
    short: "Horas extra",
    desc: "Cuánto cobrás al 50% y al 100%",
  },
];
