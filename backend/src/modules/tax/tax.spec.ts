import { invoiceTotals, splitVatInclusive, annualTax, ssfContributions } from './tax.service';

describe('Nepal tax service', () => {
  it('splits a VAT-inclusive gross', () => {
    expect(splitVatInclusive(1130)).toEqual({ net: 1000, vat: 130, gross: 1130 });
  });

  it('totals an invoice with exempt lines', () => {
    const t = invoiceTotals([
      { quantity: 2, unitPrice: 500, taxable: true },
      { quantity: 1, unitPrice: 300, taxable: false },
    ]);
    expect(t.taxable).toBe(1000);
    expect(t.exempt).toBe(300);
    expect(t.vat).toBe(130);
    expect(t.total).toBe(1430);
  });

  it('applies FY 2083/84 slabs marginally', () => {
    expect(annualTax(1000000)).toBe(10000);
    expect(annualTax(1200000)).toBe(30000);
  });

  it('splits SSF 11/20 on basic', () => {
    const s = ssfContributions(20000);
    expect(s.employee).toBe(2200);
    expect(s.employer).toBe(4000);
  });
});
