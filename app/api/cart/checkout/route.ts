import { apiHandler, requireAuth, successResponse } from "@/lib/api-utils";
import { CartService } from "@/lib/services/cart.service";

export const POST = apiHandler(async () => {
  const session = await requireAuth();

  // Checkout using service
  const cart = await CartService.checkout(session.user.id);

  return successResponse({
    success: true,
    message: "Siparişiniz başarıyla tamamlandı!",
    orderId: cart.id,
  });
});
