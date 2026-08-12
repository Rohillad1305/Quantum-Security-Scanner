import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { seedDemoData } from "@/prisma/seed";
import { handleApiError } from "@/lib/utils/errors";

export async function POST() {
  try {
    // Delete all assets, scans, tasks, and re-seed
    await seedDemoData();

    return NextResponse.json({
      success: true,
      message: "Demo environment has been completely reset to baseline.",
    });
  } catch (error) {
    return handleApiError(error);
  }
}
