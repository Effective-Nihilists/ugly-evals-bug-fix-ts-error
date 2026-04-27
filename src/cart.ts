export interface CartItem {
  sku: string;
  price: number;
  quantity: number;
}

export function computeTotal(items: CartItem[]): number {
  // BUG: returns a string but the signature says number.
  const sum = items.reduce((s, i) => s + i.price * i.quantity, 0);
  return `${sum}`;
}
