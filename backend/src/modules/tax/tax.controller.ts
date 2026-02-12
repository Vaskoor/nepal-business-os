import { Controller, Get, Query } from '@nestjs/common';
import { invoiceTotals, annualTax, ssfContributions, VAT_RATE } from './tax.service';

@Controller('tax')
export class TaxController {
  @Get('vat-rate')
  vatRate() {
    return { rate: VAT_RATE, act: 'Value Added Tax Act, 2052' };
  }

  @Get('invoice-totals')
  invoiceTotalsEndpoint(
    @Query('quantity') quantity: string,
    @Query('unitPrice') unitPrice: string,
    @Query('taxable') taxable: string,
  ) {
    const lines = [
      {
        quantity: Number(quantity) || 0,
        unitPrice: Number(unitPrice) || 0,
        taxable: taxable !== 'false',
      },
    ];
    return invoiceTotals(lines);
  }

  @Get('salary-tax')
  salaryTax(@Query('taxable') taxable: string) {
    return { fy: '2083-84', tax: annualTax(Number(taxable) || 0) };
  }

  @Get('ssf')
  ssf(@Query('basic') basic: string) {
    return ssfContributions(Number(basic) || 0);
  }
}
