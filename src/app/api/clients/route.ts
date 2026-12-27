import { NextRequest, NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";

import { hashPassword } from "@/database/auth";
import User from "@/database/models/User";
import { apiError, handleApiError } from "@/helpers/api";
import { getCurrentUser } from "@/helpers/auth";
import {
  isValidPassword,
  normalizeEmail,
  normalizeName,
} from "@/helpers/validation";

export async function POST(req: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError(401, "Not Allowed to Access this resource");
    }

    if (currentUser.role !== "doctor") {
      return apiError(403, "Not Allowed to Access this resource");
    }

    const body = await req.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return apiError(400, "Please provide valid details");
    }

    const {
      firstName: firstNameInput,
      lastName: lastNameInput,
      email: emailInput,
      password,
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
        "password should not have less than 7 characters"
      );
    }

    const hashedPassword = await hashPassword(password);

    await User.create({
      firstName,
      lastName,
      email,
      role: "client",
      password: hashedPassword,
    });

    return NextResponse.json(
      {
        message: "Client created successfully",
      },
      {
        status: 201,
      }
    );
  } catch (e) {
    return handleApiError(e);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError(401, "Not Allowed to Access this resource");
    }

    if (currentUser.role !== "doctor") {
      return apiError(403, "Not Allowed to Access this resource");
    }

    const body = await req.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return apiError(400, "Please provide valid details");
    }

    const {
      firstName: firstNameInput,
      lastName: lastNameInput,
      email: emailInput,
      id,
    } = body as Record<string, unknown>;

    if (typeof id !== "string" || !isValidObjectId(id)) {
      return apiError(400, "Provide a valid client id");
    }

    const firstName = normalizeName(firstNameInput);
    const lastName = normalizeName(lastNameInput);
    const email = normalizeEmail(emailInput);

    if (!firstName || !lastName || !email) {
      return apiError(400, "Please provide valid details");
    }

    const client = await User.findById(id);

    if (!client || client.role !== "client") {
      return apiError(404, "Client not found");
    }

    client.firstName = firstName;
    client.lastName = lastName;
    client.email = email;
    await client.save();

    return NextResponse.json(
      {
        message: "Client details updated successfully",
      },
      {
        status: 200,
      }
    );
  } catch (e) {
    return handleApiError(e);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError(401, "Not Allowed to Access this resource");
    }

    if (currentUser.role !== "doctor") {
      return apiError(403, "Not Allowed to Access this resource");
    }

    const body = await req.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return apiError(400, "Please provide valid details");
    }

    const { id } = body as Record<string, unknown>;

    if (typeof id !== "string" || !isValidObjectId(id)) {
      return apiError(400, "Provide a valid client id");
    }

    const client = await User.findById(id);

    if (!client || client.role !== "client") {
      return apiError(404, "Client not found");
    }

    await client.deleteOne();

    return NextResponse.json(
      {
        message: "Client deleted successfully",
      },
      {
        status: 200,
      }
    );
  } catch (e) {
    return handleApiError(e);
  }
}
