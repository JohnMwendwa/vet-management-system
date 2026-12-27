import { Schema, model, models, Model, Types } from "mongoose";
import { compare } from "bcrypt";

import { USER_ROLES, UserRole } from "@/helpers/validation";

export interface UserProps {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
  role: UserRole;
}

interface UserModel extends Model<UserProps> {
  findByCredentials(
    email: string,
    password: string
  ): Promise<Omit<UserProps, "password">>;
}

const userSchema = new Schema<UserProps, UserModel>(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
    },
    email: {
      type: String,
      unique: true,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    role: {
      type: String,
      enum: USER_ROLES,
      default: "client",
    },
  },
  { timestamps: true }
);

// Hide private and sensitive data
userSchema.methods.toJSON = function () {
  const user = this;
  const userObject = user.toObject();
  const { password, ...rest } = userObject;

  return rest;
};

// Create a custom function for verifying user credentials
userSchema.statics.findByCredentials = async function (email, pass) {
  const user = await this.findOne({ email })
    .select("+password")
    .collation({ locale: "en", strength: 2 });

  // If user doesn't exist, throw an error
  if (!user) {
    throw new Error("Invalid Credentials!");
  }

  // compare the password with the one in the DB
  const isMatch = await compare(pass, user.password);

  // If passwords don't match, throw an error
  if (!isMatch) {
    throw new Error("Invalid Credentials!");
  }

  const { password, ...userInfo } = user.toObject();

  return userInfo;
};

userSchema.post("save", { errorHandler: true }, function (error, doc, next) {
  if (error.name === "MongoServerError" && (error as any).code === 11000) {
    next(new Error("Email already exists!"));
  } else {
    next();
  }
});

userSchema.post(
  "updateOne",
  { errorHandler: true },
  function (error, doc, next) {
    if (error.name === "MongoServerError" && (error as any).code === 11000) {
      next(new Error("Email already exists!"));
    } else {
      next();
    }
  }
);

const User =
  (models.User as unknown as UserModel) ||
  model<UserProps, UserModel>("User", userSchema);

export default User;
