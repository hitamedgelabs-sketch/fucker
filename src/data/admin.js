export const shops = [
  {
    id: 'shop-01',
    name: 'Bodega Central',
    address: '123 Market St, Brooklyn, NY',
    contact: 'alex@bodegacentral.com',
    addedAt: '2024-02-01',
    expiresInDays: 120,
    customers: 42,
  },
  {
    id: 'shop-02',
    name: 'Fresh Fields',
    address: '88 Sunset Ave, Austin, TX',
    contact: 'hello@freshfields.io',
    addedAt: '2024-02-18',
    expiresInDays: 32,
    customers: 58,
  },
  {
    id: 'shop-03',
    name: 'Urban Grind',
    address: '501 Pike St, Seattle, WA',
    contact: 'support@urbangrind.coffee',
    addedAt: '2024-03-04',
    expiresInDays: 9,
    customers: 16,
  },
];

export const kpis = [
  { label: 'Total shops', value: '128', delta: '+12.4% vs last month' },
  { label: 'New shops (30d)', value: '18', delta: '+4 activated' },
  { label: 'Pending renewals', value: '7', delta: 'Keys expiring < 14d' },
];

export const trends = [
  { label: 'New shops', values: [4, 6, 7, 12, 18, 17, 19] },
  { label: 'Active orders', values: [34, 28, 42, 51, 46, 58, 63] },
];
