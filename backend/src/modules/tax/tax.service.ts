import { Injectable } from '@nestjs/common';

// Nepal tax computations used across invoicing and reporting.
// VAT standard rate 13% (Value Added Tax Act, 2052).

export const VAT_RATE = 0.13;

export function roundPaisa(n: number): number {
  return Math.round(n * 100) / 100;
}

export function splitVatInclusive(gross: number, rate = VAT_RATE) {
  const net = roundPaisa(gross / (1 + rate));
  const vat = roundPaisa(gross - net);
  return { net, vat, gross: roundPaisa(gross) };
}

export function vatFromNet(net: number, rate = VAT_RATE): number {
  return roundPaisa(net * rate);
}

export type InvoiceLine = { quantity: number; unitPrice: number; taxable: boolean };

export function invoiceTotals(lines: InvoiceLine[]) {
  let taxable = 0;
  let exempt = 0;
  for (const line of lines) {
    const amount = roundPaisa(line.quantity * line.unitPrice);
    if (line.taxable) taxable = roundPaisa(taxable + amount);
    else exempt = roundPaisa(exempt + amount);
  }
  const vat = vatFromNet(taxable);
  return { taxable, exempt, vat, total: roundPaisa(taxable + exempt + vat) };
}

// FY 2083/84 salary slabs (Economic Act 2083): 1% to Rs 10 lakh, then
// 10%, 20%, 27%, 29%. The first band is social security tax.
const SLABS: { upTo: number; rate: number }[] = [
  { upTo: 1000000, rate: 0.01 },
  { upTo: 1500000, rate: 0.10 },
  { upTo: 2500000, rate: 0.20 },
  { upTo: 4000000, rate: 0.27 },
  { upTo: Number.POSITIVE_INFINITY, rate: 0.29 },
];

export function annualTax(taxable: number): number {
  let lower = 0;
  let tax = 0;
  for (const band of SLABS) {
    if (taxable <= lower) break;
    tax += (Math.min(taxable, band.upTo) - lower) * band.rate;
    lower = band.upTo;
  }
  return roundPaisa(tax);
}

// SSF: 11% employee + 20% employer on basic (SSF Act, 2074).
export function ssfContributions(basic: number) {
  return {
    employee: roundPaisa(basic * 0.11),
    employer: roundPaisa(basic * 0.20),
    total: roundPaisa(basic * 0.31),
  };
}
