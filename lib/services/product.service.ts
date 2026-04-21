import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/prisma-utils";
import type { CreateProductInput, UpdateProductInput } from "@/lib/validations";

export class ProductService {
  /**
   * Get products with filters and pagination
   */
  static async getProducts(params: {
    category?: string;
    search?: string;
    page: number;
    pageSize: number;
  }) {
    const { category, search, page, pageSize } = params;
    const where: any = {};

    // Category filter
    if (category && category !== "all") {
      const categoryData = await prisma.category.findFirst({
        where: { slug: category },
      });
      if (categoryData) {
        where.categoryId = categoryData.id;
      }
    }

    // Search filter
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    // Pagination
    const skip = (page - 1) * pageSize;
    const take = pageSize;

    // Get total count
    const total = await prisma.product.count({ where });

    // Get products
    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take,
    });

    return {
      products: products.map(serializeProduct),
      total,
    };
  }

  /**
   * Get single product by ID
   */
  static async getProductById(id: string) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!product) {
      throw new Error("Ürün bulunamadı");
    }

    return serializeProduct(product);
  }

  /**
   * Create product
   */
  static async createProduct(data: CreateProductInput) {
    const product = await prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        imageUrl: data.imageUrl || null,
        categoryId: data.categoryId,
      },
      include: {
        category: true,
      },
    });

    return serializeProduct(product);
  }

  /**
   * Update product
   */
  static async updateProduct(id: string, data: Partial<CreateProductInput>) {
    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.price !== undefined && { price: data.price }),
        ...(data.stock !== undefined && { stock: data.stock }),
        ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl || null }),
        ...(data.categoryId && { categoryId: data.categoryId }),
      },
      include: {
        category: true,
      },
    });

    return serializeProduct(product);
  }

  /**
   * Delete product
   */
  static async deleteProduct(id: string) {
    await prisma.product.delete({
      where: { id },
    });
  }
}
