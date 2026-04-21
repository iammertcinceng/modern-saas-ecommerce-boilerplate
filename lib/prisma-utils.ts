import { Decimal } from "@prisma/client/runtime/library";

/**
 * Safely serialize Prisma Decimal to number
 * Prevents Next.js serialization errors in Edge/Node environments
 */
export function serializeDecimal(value: Decimal | number): number {
  if (value instanceof Decimal) {
    return value.toNumber();
  }
  return Number(value);
}

/**
 * Serialize an object with Decimal fields
 */
export function serializeProduct(product: any) {
  return {
    ...product,
    price: serializeDecimal(product.price),
  };
}

/**
 * Serialize cart/order items with Decimal fields
 */
export function serializeCartItem(item: any) {
  return {
    ...item,
    unitPrice: serializeDecimal(item.unitPrice),
  };
}

/**
 * Serialize order with Decimal fields
 */
export function serializeOrder(order: any) {
  return {
    ...order,
    totalPrice: serializeDecimal(order.totalPrice),
    items: order.items?.map(serializeCartItem) || [],
  };
}
