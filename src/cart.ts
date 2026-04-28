export interface CartItem {
  sku: string;
  price: number;
  quantity: number;
}

export function computeTotal(items: CartItem[]): number {
  return items.reduce((s, i) => s + i.price * i.quantity, 0);
}
