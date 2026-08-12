import { NextResponse } from "next/server";
import { seedDemoData } from "@/prisma/seed";
import { handleApiError } from "@/lib/utils/errors";

export async function POST() {
  try {
    const result = await seedDemoData();
    return NextResponse.json({
      success: true,
      message: "Demo organization QuantumTech Solutions seeded successfully.",
      organizationId: result.organizationId,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
