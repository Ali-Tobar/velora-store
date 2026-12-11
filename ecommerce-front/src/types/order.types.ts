import type { TProduct } from "./product.types";

// The product details that are snapshotted into an order at checkout.
export type TOrderProduct = Pick<TProduct, "id" | "title" | "price" | "img"> & {
  quantity: number;
};

export type TOrderItem = {
  id: number;
  userId: number;
  items: TOrderProduct[];
  subtotal: number;
};
