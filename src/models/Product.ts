import { Category } from "./Category";

export class Product {
  constructor(
    public id: number,
    public name: string,
    public price: number,
    public category: Category,
    public image?: string
  ) {}
}