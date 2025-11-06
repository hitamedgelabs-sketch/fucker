export const productUnits = ['Piece', 'Gram', 'Kilogram', 'Liter'];

export const products = [
  {
    id: 'prod-01',
    name: 'Cold Brew Concentrate',
    basePrice: 18,
    offerPrice: 15,
    unit: 'Liter',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-02',
    name: 'House Granola',
    basePrice: 12,
    offerPrice: null,
    unit: 'Kilogram',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-03',
    name: 'Matcha Pack',
    basePrice: 8,
    offerPrice: 7,
    unit: 'Piece',
    image: 'https://images.unsplash.com/photo-1527169402691-feff5539e52c?auto=format&fit=crop&w=400&q=80',
  },
];

export const customers = [
  { id: 'cust-01', name: 'Jessie Rivera', since: '2023-10-12', orders: 18 },
  { id: 'cust-02', name: 'Taylor Adams', since: '2023-12-04', orders: 9 },
  { id: 'cust-03', name: 'Morgan Lee', since: '2024-01-19', orders: 4 },
];

export const pendingOrders = [
  {
    id: 'order-01',
    customer: 'Jessie Rivera',
    status: 'PENDING',
    placedAt: '09:24 AM',
    items: [
      { name: 'Cold Brew Concentrate', quantity: '750 ml', total: '$11.25' },
      { name: 'Matcha Pack', quantity: '2 pcs', total: '$14.00' },
    ],
    subtotal: '$25.25',
  },
  {
    id: 'order-02',
    customer: 'Morgan Lee',
    status: 'PENDING',
    placedAt: '10:05 AM',
    items: [{ name: 'House Granola', quantity: '500 g', total: '$6.00' }],
    subtotal: '$6.00',
  },
];

export const approvedOrders = [
  {
    id: 'order-09',
    customer: 'Taylor Adams',
    status: 'APPROVED',
    placedAt: 'Yesterday',
    items: [{ name: 'Cold Brew Concentrate', quantity: '1 L', total: '$15.00' }],
    subtotal: '$15.00',
  },
];

export const rejectedOrders = [
  {
    id: 'order-12',
    customer: 'Jessie Rivera',
    status: 'REJECTED',
    placedAt: 'Yesterday',
    items: [{ name: 'Matcha Pack', quantity: '5 pcs', total: '$35.00' }],
    subtotal: '$35.00',
  },
];

export const notifications = [
  {
    id: 'notif-01',
    kind: 'ORDER_CREATED',
    message: 'New order from Jessie Rivera for $25.25',
    timestamp: '2m ago',
  },
  {
    id: 'notif-02',
    kind: 'ORDER_STATUS_CHANGED',
    message: 'Order #1043 approved',
    timestamp: '12m ago',
  },
  {
    id: 'notif-03',
    kind: 'ORDER_CREATED',
    message: 'New order from Morgan Lee for $6.00',
    timestamp: '20m ago',
  },
];
