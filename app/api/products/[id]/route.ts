import { apiHandler, successResponse, requireAdmin } from "@/lib/api-utils";
import { ProductService } from "@/lib/services/product.service";
import { updateProductSchema } from "@/lib/validations";

export const GET = apiHandler(async (
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) => {
  const { id } = await params;
  const product = await ProductService.getProductById(id);
  return successResponse(product);
});

export const PUT = apiHandler(async (
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) => {
  await requireAdmin();
  
  const { id } = await params;
  const body = await request.json();
  
  // Validate input
  const validatedData = updateProductSchema.parse({ ...body, id });
  
  // Update product
  const product = await ProductService.updateProduct(id, validatedData);
  
  return successResponse(product);
});

export const DELETE = apiHandler(async (
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) => {
  await requireAdmin();
  
  const { id } = await params;
  await ProductService.deleteProduct(id);
  
  return successResponse({ success: true });
});
