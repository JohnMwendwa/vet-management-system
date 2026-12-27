import { NextRequest, NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";

import { hashPassword } from "@/database/auth";
import User from "@/database/models/User";
import { apiError, handleApiError } from "@/helpers/api";
import { getCurrentUser } from "@/helpers/auth";
import {
  isEmployeeRole,
  isValidPassword,
  normalizeEmail,
  normalizeName,
} from "@/helpers/validation";

// Add new employee in the database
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
      role,
    } = body as Record<string, unknown>;

    const firstName = normalizeName(firstNameInput);
    const lastName = normalizeName(lastNameInput);
    const email = normalizeEmail(emailInput);

    if (!firstName || !lastName || !email || !isEmployeeRole(role)) {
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
      role,
      password: hashedPassword,
    });

    return NextResponse.json(
      {
        message: "New employee added successfully",
      },
      {
        status: 201,
      }
    );
  } catch (e) {
    return handleApiError(e);
  }
}

// Change employee details in the database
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
      role,
    } = body as Record<string, unknown>;

    if (typeof id !== "string" || !isValidObjectId(id)) {
      return apiError(400, "Provide a valid employee id");
    }

    const firstName = normalizeName(firstNameInput);
    const lastName = normalizeName(lastNameInput);
    const email = normalizeEmail(emailInput);

    if (!firstName || !lastName || !email || !isEmployeeRole(role)) {
      return apiError(400, "Please provide valid details");
    }

    const employee = await User.findById(id);

    if (!employee || employee.role === "client") {
      return apiError(404, "Employee not found");
    }

    const isSelf = employee._id.equals(currentUser._id);

    if (isSelf && employee.role !== role) {
      return apiError(400, "You cannot change your own role");
    }

    if (employee.role === "doctor" && role !== "doctor") {
      const doctorCount = await User.countDocuments({ role: "doctor" });

      if (doctorCount <= 1) {
        return apiError(400, "The last doctor cannot be demoted");
      }
    }

    employee.firstName = firstName;
    employee.lastName = lastName;
    employee.email = email;
    employee.role = role;
    await employee.save();

    return NextResponse.json(
      {
        message: "Employee details updated successfully",
      },
      {
        status: 200,
      }
    );
  } catch (e) {
    return handleApiError(e);
  }
}

// Delete employee from database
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
      return apiError(400, "Provide a valid employee id");
    }

    const employee = await User.findById(id);

    if (!employee || employee.role === "client") {
      return apiError(404, "Employee not found");
    }

    if (employee._id.equals(currentUser._id)) {
      return apiError(400, "You cannot delete your own account");
    }

    if (employee.role === "doctor") {
      const doctorCount = await User.countDocuments({ role: "doctor" });

      if (doctorCount <= 1) {
        return apiError(400, "The last doctor cannot be deleted");
      }
    }

    await employee.deleteOne();

    return NextResponse.json(
      {
        message: "Employee deleted successfully",
      },
      {
        status: 200,
      }
    );
  } catch (e) {
    return handleApiError(e);
  }
}
