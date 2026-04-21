import { apiHandler, successResponse, createPaginationResponse } from "@/lib/api-utils";
import { ProductService } from "@/lib/services/product.service";
import { productQuerySchema } from "@/lib/validations";

export const GET = apiHandler(async (request: Request) => {
  const { searchParams } = new URL(request.url);
  
  // Parse and validate query params
  const params = productQuerySchema.parse({
    category: searchParams.get("category") || undefined,
    search: searchParams.get("search") || undefined,
    page: parseInt(searchParams.get("page") || "1"),
    pageSize: parseInt(searchParams.get("pageSize") || "24"),
  });

  // Get products from service
  const { products, total } = await ProductService.getProducts(params);

  // Create paginated response
  const response = createPaginationResponse(
    products,
    total,
    params.page,
    params.pageSize
  );

  return successResponse({
    products: response.data,
    pagination: response.pagination,
  });
});

export const POST = apiHandler(async (request: Request) => {
  // Require admin
  const { requireAdmin } = await import("@/lib/api-utils");
  await requireAdmin();

  const body = await request.json();
  
  // Validate input
  const { createProductSchema } = await import("@/lib/validations");
  const validatedData = createProductSchema.parse(body);

  // Create product
  const product = await ProductService.createProduct(validatedData);

  return successResponse(product, 201);
});
