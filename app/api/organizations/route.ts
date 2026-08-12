import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { organizationSchema } from "@/lib/validations";
import { handleApiError } from "@/lib/utils/errors";
import { getSession } from "@/lib/session";

export async function GET() {
  try {
    const orgs = await prisma.organization.findMany({
      include: {
        _count: {
          select: {
            assets: true,
            certificates: true,
            scans: true,
            users: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ organizations: orgs });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
    }

    const body = await req.json();
    const data = organizationSchema.parse(body);

    const org = await prisma.organization.create({
      data,
    });

    await prisma.auditLog.create({
      data: {
        organizationId: org.id,
        userEmail: session.email,
        action: "ORGANIZATION_CREATED",
        entity: "Organization",
        entityId: org.id,
      },
    });

    return NextResponse.json({ organization: org }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
