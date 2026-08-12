import { NextResponse } from "next/server";
import { ZodError } from "zod";

export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number = 400) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}

export function handleApiError(error: unknown) {
  console.error("[API ERROR]:", error);

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        success: false,
        error: "Validation failed",
        details: error.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        })),
      },
      { status: 400 }
    );
  }

  if (error instanceof AppError) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: error.statusCode }
    );
  }

  const errMessage = error instanceof Error ? error.message : "Internal Server Error";
  return NextResponse.json(
    {
      success: false,
      error: errMessage.includes("connect") 
        ? "Database connection error. Please verify PostgreSQL is running." 
        : "An unexpected server error occurred. Please try again.",
    },
    { status: 500 }
  );
}
