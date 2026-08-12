import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { handleApiError } from "@/lib/utils/errors";
import { getSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const organizationId = searchParams.get("organizationId");

    const where = organizationId ? { organizationId } : {};

    const certificates = await prisma.certificate.findMany({
      where,
      orderBy: { validUntil: "asc" },
    });

    return NextResponse.json({ certificates });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();

    const {
      organizationId,
      name,
      subject,
      issuer,
      validFrom,
      validUntil,
      algorithm,
      keySize,
      signatureAlgorithm,
      keyUsage,
      serialNumber,
      rawPem,
      isPqcReady,
    } = body;

    if (!organizationId || !name || !subject || !issuer) {
      return NextResponse.json(
        { error: "Missing required certificate metadata fields." },
        { status: 400 }
      );
    }

    const cert = await prisma.certificate.create({
      data: {
        organizationId,
        name,
        subject,
        issuer,
        validFrom: new Date(validFrom),
        validUntil: new Date(validUntil),
        algorithm,
        keySize: Number(keySize),
        signatureAlgorithm,
        keyUsage,
        serialNumber,
        rawPem,
        isPqcReady: !!isPqcReady,
      },
    });

    await prisma.auditLog.create({
      data: {
        organizationId,
        userEmail: session?.email || "system@demo.com",
        action: "CERTIFICATE_SAVED",
        entity: "Certificate",
        entityId: cert.id,
        metadata: { subject: cert.subject, algorithm: cert.algorithm },
      },
    });

    return NextResponse.json({ certificate: cert }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
