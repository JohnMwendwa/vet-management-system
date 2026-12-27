import mongoose from "mongoose";
import { NextResponse } from "next/server";

export function apiError(status: number, error: string) {
  return NextResponse.json({ error }, { status });
}

export function isDuplicateKeyError(error: unknown): boolean {
  if (error instanceof Error && error.message === "Email already exists!") {
    return true;
  }

  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === 11000
  );
}

export function handleApiError(error: unknown) {
  console.error(error);

  if (isDuplicateKeyError(error)) {
    return apiError(409, "Email already exists!");
  }

  if (
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError ||
    error instanceof SyntaxError
  ) {
    return apiError(400, "Please provide valid details");
  }

  return apiError(500, "Something went wrong");
}
