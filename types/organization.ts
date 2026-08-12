export interface Organization {
  id: string;
  name: string;
  industry: string;
  description?: string | null;
  complianceFramework: string;
  createdAt: Date | string;
  updatedAt: Date | string;
  _count?: {
    assets: number;
    certificates: number;
    scans: number;
    users: number;
  };
}

export type UserRole = "ADMIN" | "SECURITY_ANALYST" | "VIEWER";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId?: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId?: string | null;
}
