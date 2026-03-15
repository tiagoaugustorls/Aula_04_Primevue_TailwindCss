import { Product } from "./Product";
import type { CartItem } from "./CartItem";

export class Cart {
  public items: CartItem[] = [];

  addItem(product: Product): void {
    const existingItem = this.items.find(
      (item) => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        product,
        quantity: 1
      });
    }

    this.items = [...this.items];
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.items.find((entry) => entry.product.id === productId);

    if (!item) return;

    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    item.quantity = quantity;
    this.items = [...this.items];
  }

  removeOne(productId: number): void {
    const existingItem = this.items.find(
      (item) => item.product.id === productId
    );

    if (!existingItem) return;

    if (existingItem.quantity > 1) {
      existingItem.quantity -= 1;
      this.items = [...this.items];
    } else {
      this.removeItem(productId);
    }
  }

  removeItem(productId: number): void {
    this.items = this.items.filter((item) => item.product.id !== productId);
  }

  clear(): void {
    this.items = [];
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getFinalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }
}