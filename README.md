# Nepal Business OS

A multi-tenant business operating system for Nepali SMEs: accounting,
billing, inventory, purchases, expenses, HR with payroll, reporting,
notifications and an audit trail. NestJS + Prisma + PostgreSQL.

## Modules

- Accounting (chart of accounts, journal), Billing (invoices), Inventory,
  Purchases, Expenses, Dashboard, HR, Payroll, Reports, Notifications, Audit
- Multi-tenancy enforced by guard and middleware, JWT auth with strategies

## Nepal compliance (this release)

- **Tax service** (`backend/src/modules/tax`) — VAT 13% math with
  inclusive/exclusive splits, invoice totals with exempt lines, FY 2083/84
  salary slabs (1/10/20/27/29%) and SSF 11%/20% contributions
- Endpoints: `GET /tax/vat-rate`, `GET /tax/invoice-totals`,
  `GET /tax/salary-tax`, `GET /tax/ssf`
- Unit tests pin the statutory numbers (VAT splits, slab marginals, SSF)

## Running

```bash
cd backend
npm install
npx prisma migrate dev
npm run start:dev
```

## Tests

```bash
cd backend && npx jest src/modules/tax
```

## License

MIT — see [LICENSE](LICENSE).
