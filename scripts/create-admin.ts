import mongoose from "mongoose";

import { hashPassword } from "../src/database/auth";
import connectDB from "../src/database/connection";
import User from "../src/database/models/User";
import {
  isValidPassword,
  normalizeEmail,
  normalizeName,
} from "../src/helpers/validation";

async function createAdmin() {
  const email = normalizeEmail(process.env.ADMIN_EMAIL);
  const password = process.env.ADMIN_PASSWORD;
  const firstName = normalizeName(process.env.ADMIN_FIRST_NAME ?? "Admin");
  const lastName = normalizeName(process.env.ADMIN_LAST_NAME ?? "User");

  if (!email || !firstName || !lastName || !isValidPassword(password)) {
    throw new Error(
      "Set ADMIN_EMAIL, ADMIN_PASSWORD (at least 7 characters), ADMIN_FIRST_NAME and ADMIN_LAST_NAME."
    );
  }

  await connectDB();

  const existing = await User.findOne({ email });

  if (existing) {
    throw new Error(`An account already exists for ${email}.`);
  }

  await User.create({
    firstName,
    lastName,
    email,
    role: "doctor",
    password: await hashPassword(password),
  });

  console.log(`Doctor account created for ${email}.`);
}

createAdmin()
  .catch((error) => {
    console.error((error as Error).message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
