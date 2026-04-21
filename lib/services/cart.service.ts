import { prisma } from "@/lib/prisma";
import { serializeOrder } from "@/lib/prisma-utils";

export class CartService {
  /**
   * Get or create user's cart
   */
  static async getOrCreateCart(userId: string) {
    let cart = await prisma.order.findFirst({
      where: {
        userId,
        status: "CART",
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart) {
      cart = await prisma.order.create({
        data: {
          userId,
          status: "CART",
          totalPrice: 0,
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });
    }

    return cart;
  }

  /**
   * Add item to cart
   */
  static async addItem(userId: string, productId: string, quantity: number = 1) {
    // Get product
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new Error("Ürün bulunamadı");
    }

    if (product.stock < quantity) {
      throw new Error("Yeterli stok yok");
    }

    // Get or create cart
    const cart = await this.getOrCreateCart(userId);

    // Check if item exists
    const existingItem = cart.items.find((item: { productId: string; }) => item.productId === productId);

    if (existingItem) {
      // Update quantity
      await prisma.orderItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    } else {
      // Add new item
      await prisma.orderItem.create({
        data: {
          orderId: cart.id,
          productId,
          quantity,
          unitPrice: product.price,
        },
      });
    }

    // Update total
    return await this.updateCartTotal(cart.id);
  }

  /**
   * Remove item from cart
   */
  static async removeItem(userId: string, itemId: string) {
    const cart = await this.getOrCreateCart(userId);
    
    await prisma.orderItem.delete({
      where: { id: itemId, orderId: cart.id },
    });

    return await this.updateCartTotal(cart.id);
  }

  /**
   * Update cart total price
   */
  static async updateCartTotal(cartId: string) {
    const cart = await prisma.order.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart) {
      throw new Error("Sepet bulunamadı");
    }

    const totalPrice = cart.items.reduce(
      (sum: number, item: { unitPrice: any; quantity: number; }) => sum + Number(item.unitPrice) * item.quantity,
      0
    );

    await prisma.order.update({
      where: { id: cartId },
      data: { totalPrice },
    });

    return await prisma.order.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  /**
   * Merge guest cart with user cart
   */
  static async mergeGuestCart(
    userId: string,
    guestCart: Array<{ productId: string; quantity: number }>
  ) {
    const cart = await this.getOrCreateCart(userId);

    for (const guestItem of guestCart) {
      const { productId, quantity } = guestItem;

      // Get product
      const product = await prisma.product.findUnique({
        where: { id: productId },
      });

      if (!product || product.stock < quantity) {
        continue; // Skip invalid items
      }

      // Check if exists
      const existingItem = cart.items.find((item: { productId: string; }) => item.productId === productId);

      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity <= product.stock) {
          await prisma.orderItem.update({
            where: { id: existingItem.id },
            data: { quantity: newQuantity },
          });
        }
      } else {
        await prisma.orderItem.create({
          data: {
            orderId: cart.id,
            productId,
            quantity,
            unitPrice: product.price,
          },
        });
      }
    }

    return await this.updateCartTotal(cart.id);
  }

  /**
   * Checkout cart
   */
  static async checkout(userId: string) {
    const cart = await this.getOrCreateCart(userId);

    if (cart.items.length === 0) {
      throw new Error("Sepetiniz boş");
    }

    // Check stock availability
    for (const item of cart.items) {
      if (item.product.stock < item.quantity) {
        throw new Error(`${item.product.name} için yeterli stok yok`);
      }
    }

    // Update order status
    await prisma.order.update({
      where: { id: cart.id },
      data: { status: "PAID" },
    });

    // Decrease stock
    for (const item of cart.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return cart;
  }
}
