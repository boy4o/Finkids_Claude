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

/** Месечна вноска по кредит с равни вноски (анюитет). */
export function payment(principal: number, annualRatePct: number, months: number) {
  const r = annualRatePct / 100 / 12;
  if (r === 0) return round2(principal / months);
  return round2((principal * r) / (1 - (1 + r) ** -months));
}

/** Общо върнато по кредита за целия срок. */
export const loanTotal = (principal: number, annualRatePct: number, months: number) =>
  round2(payment(principal, annualRatePct, months) * months);

/** Колко месеца отнема изплащането на дълг при фиксирана месечна вноска. */
export function monthsToRepay(debt: number, annualRatePct: number, monthly: number) {
  const r = annualRatePct / 100 / 12;
  if (monthly <= debt * r) return Infinity; // вноската не покрива дори лихвата
  return Math.ceil(-Math.log(1 - (r * debt) / monthly) / Math.log(1 + r));
}

/** Колко години, докато сумата се удвои (правилото на 72, приблизително). */
export const rule72 = (ratePct: number) => Math.round((72 / ratePct) * 10) / 10;

/** Колко струват днешните пари след n години при инфлация rate% (в днешни цени). */
export const realValue = (amount: number, inflationPct: number, years: number) =>
  round2(amount / (1 + inflationPct / 100) ** years);
