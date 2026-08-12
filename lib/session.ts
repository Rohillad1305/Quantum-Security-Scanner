import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { UserRole, UserSession } from "@/types/organization";

const SECRET_KEY = process.env.AUTH_SECRET || "quantum_super_secure_auth_secret_key_2026_change_in_production";
const encodedKey = new TextEncoder().encode(SECRET_KEY);
const COOKIE_NAME = "quantum_session_token";

export async function createSession(payload: UserSession) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  });

  return token;
}

export async function getSession(): Promise<UserSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as unknown as UserSession;
  } catch {
    return null;
  }
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export function hasPermission(
  currentRole: UserRole,
  minimumRole: UserRole
): boolean {
  const roleHierarchy: Record<UserRole, number> = {
    ADMIN: 3,
    SECURITY_ANALYST: 2,
    VIEWER: 1,
  };

  return roleHierarchy[currentRole] >= roleHierarchy[minimumRole];
}
