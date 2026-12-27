import { DefaultSession } from "next-auth";

import type { UserRole } from "@/helpers/validation";

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the
   * SessionProvider React Context.
   */
  interface Session {
    user: {
      id: string;
      role: UserRole;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions. */
  interface JWT {
    id?: string;
    user: {
      role: UserRole;
    };
  }
}
