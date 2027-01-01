# Calculadoras Laborales

Five calculators that tell workers in Argentina how much they should be paid: yearly bonus (aguinaldo), take-home salary, severance pay, vacations and overtime. The site is in Spanish.

**Try it:** https://calculadora-aguinaldo.vercel.app

![Yearly bonus, severance pay and vacations (dark mode)](docs/capturas.png)

## What it calculates

- **Yearly bonus:** half of the best salary in the semester, the part for the days worked, or the rule for people leaving the job.
- **Take-home salary:** gross salary minus pension (11%), PAMI (3%) and health insurance (3%).
- **Severance pay:** seniority with the union agreement cap, notice, rest of the month and bonus, under Law 27.802 (2026).
- **Vacations:** days by seniority, or one day every 20 worked for people with less than half a year.
- **Overtime:** hours paid at 50% and at 100% extra.

The rules come from the [Labour Contract Law](https://servicios.infoleg.gob.ar/infolegInternet/anexos/25000-29999/25552/texact.htm), and the code cites the article behind each one. Results are estimates, not legal advice.

## Privacy

The math runs in the browser. Salaries are not sent to a server, stored, or added to the URL. They only leave the page if the person copies or shares the result. The site loads the Google AdSense script.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm test
npm run typecheck
```

## Structure

```
app/             one page per calculator
components/      forms and result panel
lib/             the math, as pure functions
test/            tests for lib/
site.config.ts   site address and ads
```

Built with Next.js, React and TypeScript. Tests use the Node test runner.
