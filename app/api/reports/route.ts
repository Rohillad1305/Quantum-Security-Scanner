import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { handleApiError } from "@/lib/utils/errors";
import { getSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const organizationId = searchParams.get("organizationId");
    const where = organizationId ? { organizationId } : {};

    const reports = await prisma.report.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ reports });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();
    const { organizationId, title, reportType, summaryData } = body;

    const report = await prisma.report.create({
      data: {
        organizationId,
        title,
        reportType: reportType || "EXECUTIVE_SECURITY_SUMMARY",
        generatedBy: session?.name || "SecOps Lead",
        summaryData: summaryData || {},
      },
    });

    await prisma.auditLog.create({
      data: {
        organizationId,
        userEmail: session?.email || "system@demo.com",
        action: "SECURITY_REPORT_GENERATED",
        entity: "Report",
        entityId: report.id,
        metadata: { title },
      },
    });

    return NextResponse.json({ report }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
