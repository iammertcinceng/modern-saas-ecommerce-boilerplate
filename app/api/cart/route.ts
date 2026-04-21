import { apiHandler, requireAuth, successResponse } from "@/lib/api-utils";
import { CartService } from "@/lib/services/cart.service";
import { serializeOrder } from "@/lib/prisma-utils";

export const GET = apiHandler(async () => {
  const session = await requireAuth();

  // Get or create cart
  const cart = await CartService.getOrCreateCart(session.user.id);

  // Serialize and return
  return successResponse(cart ? serializeOrder(cart) : { items: [] });
});
