import { employeeContributionRate, params } from "@/content/params";
import type { Expr } from "@/content/schema";
import { eur, payslip, round2 } from "./money";

const grossOf = (g: number | "mrz") => (g === "mrz" ? params.minMonthlyWage : g);

/** Изчислява число от съдържанието (Expr) с текущите параметри. */
export function evalExpr(e: Expr): number {
  if (typeof e === "number") return e;
  if (e.ref === "param") return params[e.key];
  if (e.ref === "floor") return Math.floor(evalExpr(e.of as Expr));
  const p = payslip(grossOf(e.gross));
  switch (e.ref) {
    case "net":
      return p.net;
    case "gross":
      return p.gross;
    case "contrib":
      return p.contributions;
    case "tax":
      return p.tax;
    case "deduct":
      return round2(p.contributions + p.tax);
  }
}

const pct = (n: number) => new Intl.NumberFormat("bg-BG", { maximumFractionDigits: 2 }).format(n) + "%";

/**
 * Замества {токени} в текста с числа от params.ts. Непознат токен е грешка:
 * тестовете хващат опечатки преди публикуване.
 */
export function fill(text: string): string {
  return text.replace(/\{([a-zA-Z]+)(?::([^}]+))?\}/g, (whole, name: string, arg?: string) => {
    const args = arg?.split(":") ?? [];
    const g = (s?: string) => (s === "mrz" ? params.minMonthlyWage : Number(s));
    switch (name) {
      case "rate":
        return pct(employeeContributionRate);
      case "mrz":
        return eur(params.minMonthlyWage);
      case "mrzNet":
        return eur(payslip(params.minMonthlyWage).net);
      case "hourly":
        return eur(params.minHourlyWage);
      case "minAge":
        return String(params.minWorkAge);
      case "maxHours":
        return String(params.maxDailyHoursUnder18);
      case "net":
        return eur(payslip(g(args[0])).net);
      case "gross":
        return eur(g(args[0]));
      case "contrib":
        return eur(payslip(g(args[0])).contributions);
      case "tax":
        return eur(payslip(g(args[0])).tax);
      case "deduct": {
        const p = payslip(g(args[0]));
        return eur(p.contributions + p.tax);
      }
      case "pctNet":
        return eur(round2((payslip(g(args[1])).net * Number(args[0])) / 100));
      default:
        throw new Error(`Непознат токен в съдържанието: ${whole}`);
    }
  });
}
