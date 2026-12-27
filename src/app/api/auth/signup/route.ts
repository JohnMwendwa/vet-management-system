import { NextRequest, NextResponse } from "next/server";

import connectDB from "@/database/connection";
import User from "@/database/models/User";
import { hashPassword } from "@/database/auth";
import { apiError, handleApiError } from "@/helpers/api";
import {
  isValidPassword,
  normalizeEmail,
  normalizeName,
} from "@/helpers/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return apiError(400, "Please provide valid details");
    }

    const {
      firstName: firstNameInput,
      lastName: lastNameInput,
      email: emailInput,
      password,
      confirmPassword,
    } = body as Record<string, unknown>;

    const firstName = normalizeName(firstNameInput);
    const lastName = normalizeName(lastNameInput);
    const email = normalizeEmail(emailInput);

    if (!firstName || !lastName || !email) {
      return apiError(400, "Please provide valid details");
    }

    if (!isValidPassword(password)) {
      return apiError(
        400,
        "Password should not be less than 7 characters"
      );
    }

    if (password !== confirmPassword) {
      return apiError(400, "Passwords don't match!");
    }

    await connectDB();

    const hashedPassword = await hashPassword(password);

    await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    return NextResponse.json(
      {
        message: "Account created successfully",
      },
      { status: 201 }
    );
  } catch (err) {
    return handleApiError(err);
  }
}
