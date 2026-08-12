import { NextRequest, NextResponse } from "next/server";
import { authenticateUser } from "@/lib/auth";
import { createSession } from "@/lib/session";
import { userLoginSchema } from "@/lib/validations";
import { handleApiError } from "@/lib/utils/errors";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = userLoginSchema.parse(body);

    const user = await authenticateUser(email, password);
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid email address or password." },
        { status: 401 }
      );
    }

    await createSession(user);

    // Record audit log
    if (user.organizationId) {
      await prisma.auditLog.create({
        data: {
          organizationId: user.organizationId,
          userId: user.id,
          userEmail: user.email,
          action: "USER_LOGGED_IN",
          entity: "User",
          entityId: user.id,
        },
      });
    }

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
