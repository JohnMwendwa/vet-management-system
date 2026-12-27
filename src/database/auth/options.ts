import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import connectDB from "@/database/connection";
import User, { UserProps } from "@/database/models/User";
import { normalizeEmail } from "@/helpers/validation";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 60 * 60,
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      type: "credentials",
      credentials: {
        email: { label: "Username", type: "text", placeholder: "username" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          throw new Error("Invalid Credentials!");
        }

        const email = normalizeEmail(credentials.email);

        if (!email) {
          throw new Error("Invalid Credentials!");
        }

        await connectDB();

        const user = await User.findByCredentials(
          email,
          credentials.password
        );

        return {
          email: user.email,
          image: "",
          name: `${user.firstName} ${user.lastName}`,
          id: user._id.toString(),
          role: user.role,
        };
      },
    }),
  ],

  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.user = {
          ...token.user,
          role: (user as unknown as UserProps).role,
        };
      }
      return token;
    },
    session: async ({ session, token }) => {
      if (session.user) {
        session.user.id = token.id ?? token.sub ?? "";
        session.user.role = token.user?.role ?? "client";
      }
      return session;
    },
  },

  pages: {
    signIn: "/",
    error: "/",
  },
};
