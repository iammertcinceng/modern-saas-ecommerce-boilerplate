import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { ZodError } from "zod";

/**
 * Standard API error response
 */
export function errorResponse(message: string, status: number = 500, details?: any) {
  return NextResponse.json(
    { error: message, ...(details && { details }) },
    { status }
  );
}

/**
 * Standard API success response
 */
export function successResponse(data: any, status: number = 200) {
  return NextResponse.json(data, { status });
}

/**
 * Handle Zod validation errors
 */
export function handleValidationError(error: ZodError) {
  const issues = error.issues.map((e: any) => ({
    field: e.path.join('.'),
    message: e.message,
  }));

  // Create user-friendly error message
  const fieldMessages = issues.map(i => i.message).join(', ');
  
  return errorResponse(
    fieldMessages || "Geçersiz veri",
    400,
    issues
  );
}

/**
 * Get and validate session
 */
export async function getSession() {
  const session = await getServerSession(authOptions);
  return session;
}

/**
 * Require authenticated user
 */
export async function requireAuth() {
  const session = await getSession();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  return session;
}

/**
 * Require admin role
 */
export async function requireAdmin() {
  const session = await requireAuth();
  if (session.user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }
  return session;
}

/**
 * API route wrapper with error handling
 */
export function apiHandler(
  handler: (request: Request, context?: any) => Promise<NextResponse>
) {
  return async (request: Request, context?: any) => {
    try {
      return await handler(request, context);
    } catch (error: any) {
      console.error("API Error:", error);

      // Handle specific errors
      if (error.message === "Unauthorized") {
        return errorResponse("Giriş yapmanız gerekiyor", 401);
      }

      if (error.message === "Forbidden") {
        return errorResponse("Bu işlem için yetkiniz yok", 403);
      }

      if (error instanceof ZodError) {
        return handleValidationError(error);
      }

      // Handle Database / Prisma Initialization Errors (Professional catch)
      if (
        error.message?.includes("DATABASE_URL") || 
        error.name?.includes("PrismaClientInitializationError") ||
        error.stack?.includes("Prisma")
      ) {
        return errorResponse(
          "Sistem yapılandırması tamamlanmadı. Veritabanı bağlantısı kurulamıyor.", 
          500,
          { code: "DATABASE_CONFIG_ERROR" }
        );
      }

      // Generic error
      return errorResponse(
        error.message || "Bir hata oluştu",
        error.status || 500
      );
    }
  };
}

/**
 * Parse pagination params
 */
export function parsePaginationParams(searchParams: URLSearchParams) {
  return {
    page: parseInt(searchParams.get("page") || "1"),
    pageSize: Math.min(
      parseInt(searchParams.get("pageSize") || "24"),
      100
    ),
  };
}

/**
 * Create pagination response
 */
export function createPaginationResponse(
  data: any[],
  total: number,
  page: number,
  pageSize: number
) {
  return {
    data,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      hasNext: page * pageSize < total,
      hasPrev: page > 1,
    },
  };
}
