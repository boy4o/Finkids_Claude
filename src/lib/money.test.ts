import { describe, expect, it } from "vitest";
import { employeeContributionRate } from "@/content/params";
import { compound, loanTotal, monthsToRepay, payment, payslip, realValue, rule72, simple } from "./money";

describe("заплата", () => {
  it("осигуровките на работника са 13,78%", () => {
    expect(employeeContributionRate).toBeCloseTo(13.78, 5);
  });

  it("от 1000 € бруто остават 775,98 € нето", () => {
    const p = payslip(1000);
    expect(p.contributions).toBe(137.8);
    expect(p.tax).toBe(86.22);
    expect(p.net).toBe(775.98);
  });

  it("минималната заплата 620,20 € дава 481,27 € нето", () => {
    expect(payslip(620.2).net).toBe(481.27);
  });
});

describe("лихва", () => {
  it("100 монети при 2% за 10 седмици", () => {
    expect(compound(100, 2, 10)).toBe(121.9);
    expect(simple(100, 2, 10)).toBe(120);
  });
});

describe("кредит", () => {
  it("3 000 € за 24 месеца при 12% годишно", () => {
    expect(payment(3000, 12, 24)).toBe(141.22);
    expect(loanTotal(3000, 12, 24)).toBe(3389.28);
  });
  it("без лихва вноската е равна част", () => {
    expect(payment(1200, 0, 12)).toBe(100);
  });
  it("дълг 1 000 € по карта при 24% и вноска 50 € се изплаща за 26 месеца", () => {
    expect(monthsToRepay(1000, 24, 50)).toBe(26);
  });
  it("вноска под лихвата никога не изплаща дълга", () => {
    expect(monthsToRepay(1000, 24, 20)).toBe(Infinity);
  });
});

describe("правилото на 72 и инфлация", () => {
  it("при 6% парите се удвояват за около 12 години", () => {
    expect(rule72(6)).toBe(12);
  });
  it("1 000 € при 3% инфлация за 10 години", () => {
    expect(realValue(1000, 3, 10)).toBe(744.09);
  });
});
