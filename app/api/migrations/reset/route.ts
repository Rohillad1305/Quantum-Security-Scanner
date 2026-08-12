import { NextRequest, NextResponse } from "next/server";
import { resetMigrationSimulation } from "@/lib/migration/migration-engine";
import { handleApiError } from "@/lib/utils/errors";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    let organizationId = body.organizationId;

    if (!organizationId) {
      const org = await prisma.organization.findFirst();
      if (org) organizationId = org.id;
    }

    if (!organizationId) {
      return NextResponse.json({ error: "Organization not found" }, { status: 404 });
    }

    const result = await resetMigrationSimulation(organizationId);

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
