import { z } from "zod";

// Auth Schemas
export const registerSchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalıdır").max(50, "İsim en fazla 50 karakter olabilir"),
  email: z.string().email("Geçerli bir e-posta adresi giriniz"),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır").max(100, "Şifre en fazla 100 karakter olabilir"),
});

export const loginSchema = z.object({
  email: z.string().email("Geçerli bir e-posta adresi giriniz"),
  password: z.string().min(1, "Şifre gereklidir"),
});

// Product Schemas
export const createProductSchema = z.object({
  name: z.string().min(3, "Ürün adı en az 3 karakter olmalıdır").max(200, "Ürün adı en fazla 200 karakter olabilir"),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Fiyat 0'dan küçük olamaz").max(1000000, "Fiyat çok yüksek"),
  stock: z.coerce.number().int("Stok tam sayı olmalıdır").min(0, "Stok 0'dan küçük olamaz").max(100000, "Stok çok yüksek"),
  categoryId: z.string().min(1, "Kategori seçilmelidir"),
  imageUrl: z.string().url("Geçerli bir URL giriniz").optional().or(z.literal("")),
});

export const updateProductSchema = z.object({
  id: z.string().min(1, "Ürün ID gereklidir"),
  name: z.string().min(3, "Ürün adı en az 3 karakter olmalıdır").max(200, "Ürün adı en fazla 200 karakter olabilir").optional(),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Fiyat 0'dan küçük olamaz").max(1000000, "Fiyat çok yüksek").optional(),
  stock: z.coerce.number().int("Stok tam sayı olmalıdır").min(0, "Stok 0'dan küçük olamaz").max(100000, "Stok çok yüksek").optional(),
  categoryId: z.string().min(1, "Kategori seçilmelidir").optional(),
  imageUrl: z.string().url("Geçerli bir URL giriniz").optional().or(z.literal("")),
});

// Category Schemas
export const createCategorySchema = z.object({
  name: z.string().min(2, "Kategori adı en az 2 karakter olmalıdır").max(50, "Kategori adı en fazla 50 karakter olabilir"),
  slug: z.string().min(2, "Slug en az 2 karakter olmalıdır").max(50, "Slug en fazla 50 karakter olabilir").regex(/^[a-z0-9-]+$/, "Slug sadece küçük harf, rakam ve tire içerebilir"),
});

// Cart Schemas
export const addToCartSchema = z.object({
  productId: z.string().min(1, "Ürün ID gereklidir"),
  quantity: z.number().int("Miktar tam sayı olmalıdır").min(1, "Miktar en az 1 olmalıdır").max(100, "Miktar en fazla 100 olabilir").default(1),
});

// Pagination Schema
export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(100).default(24),
});

// Query Schemas
export const productQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(100).default(24),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type ProductQueryInput = z.infer<typeof productQuerySchema>;
