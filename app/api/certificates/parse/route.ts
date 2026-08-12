import { NextRequest, NextResponse } from "next/server";
import { parseX509Certificate } from "@/lib/scanner/certificate-parser";
import { handleApiError } from "@/lib/utils/errors";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { certificateData } = body;

    if (!certificateData) {
      return NextResponse.json(
        { error: "certificateData string is required" },
        { status: 400 }
      );
    }

    const parsed = parseX509Certificate(certificateData);

    return NextResponse.json({
      certificate: parsed,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
