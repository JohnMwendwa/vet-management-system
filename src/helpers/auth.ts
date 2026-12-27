import { isValidObjectId } from "mongoose";
import { getServerSession } from "next-auth";

import { authOptions } from "@/database/auth/options";
import connectDB from "@/database/connection";
import User from "@/database/models/User";

/**
 * Resolve the signed-in user from the database on every request. Role checks
 * must not trust a potentially stale JWT claim after an account is edited,
 * demoted or deleted.
 */
export async function getCurrentUser() {
  const session = await getServerSession(authOptions);

  if (!session?.user) return null;

  // Older tokens have no custom id claim, but NextAuth still stores the user
  // id in `sub`; the session callback copies that into session.user.id.
  if (!session.user.id || !isValidObjectId(session.user.id)) return null;

  await connectDB();

  return User.findById(session.user.id);
}
