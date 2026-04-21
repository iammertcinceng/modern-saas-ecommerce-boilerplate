import { apiHandler, requireAuth, successResponse, errorResponse } from "@/lib/api-utils";
import { CartService } from "@/lib/services/cart.service";

export const DELETE = apiHandler(async (request: Request) => {
  const session = await requireAuth();
  
  const { searchParams } = new URL(request.url);
  const itemId = searchParams.get("itemId");

  if (!itemId) {
    return errorResponse("Item ID gerekli", 400);
  }

  // Remove item using service
  await CartService.removeItem(session.user.id, itemId);

  return successResponse({ success: true, message: "Ürün sepetten kaldırıldı" });
});
