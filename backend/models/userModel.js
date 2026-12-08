const mongoose = require("mongoose");
const phoneNumberSchema = require("./phoneNumberModel");

const UserSchema = mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: () => {
        return this.provider !== "email" ? false : true;
      },
    },
    phoneNumber: phoneNumberSchema,
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    password: {
      type: String,
    },
    isActivated: {
      type: Boolean,
      default: false,
    },
    isFirstTime: {
      type: Boolean,
      default: true,
    },
    token: {
      type: String,
    },
    otp: {
      type: String,
    },
    // used for third party sign-in
    provider: {
      type: String,
      required: true,
      default: "email",
    },

    // googleId: {
    //   type: String,
    // },
    avatar: {
      type: String,
      default: undefined,
    },
    gender: {
      type: String,
    },
    role: {
      type: String,
      default: "ROLE_CUSTOMER",
      enum: ["ROLE_CUSTOMER", "ROLE_MERCHANT", "ROLE_ADMIN", "ROLE_SUPER_ADMIN"],
      index: true,
    },
    // Security trigger
    isBanned: {
      type: Boolean,
      default: false,
    },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", UserSchema);
