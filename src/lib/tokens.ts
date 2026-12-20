import { employeeContributionRate, params } from "@/content/params";
import type { Expr } from "@/content/schema";
import { compound, eur, loanTotal, monthsToRepay, payment, payslip, realValue, round2, rule72 } from "./money";

const grossOf = (g: number | "mrz") => (g === "mrz" ? params.minMonthlyWage : g);

/** Изчислява число от съдържанието (Expr) с текущите параметри. */
export function evalExpr(e: Expr): number {
  if (typeof e === "number") return e;
  if (e.ref === "param") return params[e.key];
  if (e.ref === "floor") return Math.floor(evalExpr(e.of as Expr));
  if (e.ref === "mul") return round2(e.a * e.b);
  if (e.ref === "compound") return compound(e.principal, e.ratePct, e.periods);
  if (e.ref === "loanTotal") return loanTotal(e.principal, e.annualRatePct, e.months);
  if (e.ref === "monthsToRepay") return monthsToRepay(e.debt, e.annualRatePct, e.monthly);
  if (e.ref === "rule72") return rule72(e.ratePct);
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
      case "mul":
        return eur(round2(Number(args[0]) * Number(args[1])));
      case "comp":
        return eur(compound(Number(args[0]), Number(args[1]), Number(args[2])));
      case "compGain":
        return eur(round2(compound(Number(args[0]), Number(args[1]), Number(args[2])) - Number(args[0])));
      case "pmt":
        return eur(payment(Number(args[0]), Number(args[1]), Number(args[2])));
      case "loanTotal":
        return eur(loanTotal(Number(args[0]), Number(args[1]), Number(args[2])));
      case "loanCost":
        return eur(round2(loanTotal(Number(args[0]), Number(args[1]), Number(args[2])) - Number(args[0])));
      case "repayMonths":
        return String(monthsToRepay(Number(args[0]), Number(args[1]), Number(args[2])));
      case "repayTotal": {
        // приблизително: всички вноски по monthly, последната може да е по-малка
        const n = monthsToRepay(Number(args[0]), Number(args[1]), Number(args[2]));
        return eur(round2(n * Number(args[2])), 0);
      }
      case "rule72":
        return new Intl.NumberFormat("bg-BG", { maximumFractionDigits: 1 }).format(rule72(Number(args[0])));
      case "real":
        return eur(realValue(Number(args[0]), Number(args[1]), Number(args[2])));
      case "dg":
        return eur(params.depositGuarantee, 0);
      case "withdrawDays":
        return String(params.creditWithdrawalDays);
      case "aprCap":
        return String(params.aprCapMultiplier);
      case "pctNet":
        return eur(round2((payslip(g(args[1])).net * Number(args[0])) / 100));
      default:
        throw new Error(`Непознат токен в съдържанието: ${whole}`);
    }
  });
}
