import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });
    }

    // Get total products count
    const totalProducts = await prisma.product.count();

    // Get total users count (excluding admins)
    const totalUsers = await prisma.user.count({
      where: {
        role: "USER",
      },
    });

    // Get total orders count
    const totalOrders = await prisma.order.count();

    // Calculate total revenue from PAID orders
    const paidOrders = await prisma.order.findMany({
      where: {
        status: "PAID",
      },
      select: {
        totalPrice: true,
      },
    });

    const revenue = paidOrders.reduce((sum, order) => sum + Number(order.totalPrice), 0);

    return NextResponse.json({
      totalProducts,
      totalUsers,
      totalOrders,
      revenue,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { error: "İstatistikler yüklenirken hata oluştu" },
      { status: 500 }
    );
  }
}
