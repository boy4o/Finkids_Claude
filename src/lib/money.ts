import { employeeContributionRate, params } from "@/content/params";

/** Закръгля до цент, без грешки при плаваща запетая. */
export const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Форматира сума в евро по български: 1 234,56 € */
export const eur = (n: number, digits = 2) =>
  new Intl.NumberFormat("bg-BG", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n) + " €";

export type Payslip = {
  gross: number;
  contributions: number;
  taxBase: number;
  tax: number;
  net: number;
};

/**
 * Нето заплата по трудов договор: първо осигуровките върху брутото,
 * после 10% данък върху остатъка. Валидно под максималния осигурителен доход.
 */
export function payslip(gross: number): Payslip {
  const contributions = round2((gross * employeeContributionRate) / 100);
  const taxBase = round2(gross - contributions);
  const tax = round2((taxBase * params.incomeTax) / 100);
  const net = round2(taxBase - tax);
  return { gross, contributions, taxBase, tax, net };
}

/** Сложна лихва: сума след n периода при лихва rate% на период. */
export function compound(principal: number, ratePct: number, periods: number) {
  return round2(principal * (1 + ratePct / 100) ** periods);
}

/** Проста лихва за сравнение. */
export function simple(principal: number, ratePct: number, periods: number) {
  return round2(principal * (1 + (ratePct / 100) * periods));
}
