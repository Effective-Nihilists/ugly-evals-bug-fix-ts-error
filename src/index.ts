import { computeTotal, type CartItem } from './cart.js';

const cart: CartItem[] = [
  { sku: 'A', price: 5, quantity: 2 },
  { sku: 'B', price: 3, quantity: 1 },
];

const total: number = computeTotal(cart);
console.log(`Total: $${total.toFixed(2)}`);
