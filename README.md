# 🧮 Calculadoras Laborales

Cinco calculadoras para saber cuánto corresponde cobrar en Argentina: aguinaldo, sueldo en mano, indemnización, vacaciones y horas extra.

**Probar:** https://calculadora-aguinaldo.vercel.app

![Aguinaldo, sueldo neto y horas extra](docs/capturas.png)

## Qué calcula

- **Aguinaldo:** la mitad del mejor sueldo del semestre, o la parte proporcional a los días trabajados.
- **Sueldo neto:** el sueldo en mano, con el detalle de jubilación, PAMI y obra social.
- **Indemnización:** antigüedad con el tope del convenio, preaviso, integración del mes y aguinaldo, según la Ley 27.802 de 2026.
- **Vacaciones:** los días según la antigüedad y cuánto se cobra por ellos.
- **Horas extra:** el total de las horas al 50% y al 100%.

El resultado aparece mientras se escribe. Las cuentas se hacen en el navegador: el sueldo no se envía a ningún servidor.

## Tecnologías

Next.js 16, React 19 y TypeScript. Son páginas estáticas, con sitemap y metadatos para buscadores.

## Cómo correrla

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

## Estructura

```
app/               una página por calculadora
components/        los formularios y las cuentas
lib/tools.ts       lista de calculadoras del menú
site.config.ts     dirección del sitio y anuncios
```

> Los resultados son orientativos. La ley cambia y cada convenio tiene sus reglas: ante una duda, consultá a un profesional.
