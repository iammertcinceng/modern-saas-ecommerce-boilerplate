import { apiHandler, requireAuth, successResponse } from "@/lib/api-utils";
import { CartService } from "@/lib/services/cart.service";
import { addToCartSchema } from "@/lib/validations";
import { serializeOrder } from "@/lib/prisma-utils";

export const POST = apiHandler(async (request: Request) => {
  const session = await requireAuth();
  const body = await request.json();
  
  // Validate input
  const { productId, quantity } = addToCartSchema.parse(body);

  // Add item to cart using service
  const cart = await CartService.addItem(session.user.id, productId, quantity);

  // Serialize and return
  return successResponse({ 
    success: true, 
    cart: serializeOrder(cart!) 
  });
});
