import { apiHandler, requireAuth, successResponse } from "@/lib/api-utils";
import { CartService } from "@/lib/services/cart.service";
import { serializeOrder } from "@/lib/prisma-utils";

export const POST = apiHandler(async (request: Request) => {
  const session = await requireAuth();
  const { guestCart } = await request.json();

  if (!guestCart || !Array.isArray(guestCart) || guestCart.length === 0) {
    return successResponse({ message: "No guest cart to merge" });
  }

  // Merge guest cart using service
  const cart = await CartService.mergeGuestCart(session.user.id, guestCart);

  return successResponse({ 
    success: true, 
    message: "Guest cart merged successfully",
    cart: serializeOrder(cart!) 
  });
});
