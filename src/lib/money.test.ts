import { describe, expect, it } from "vitest";
import { employeeContributionRate } from "@/content/params";
import { compound, payslip, simple } from "./money";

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
