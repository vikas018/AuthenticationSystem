import Mongoose from "mongoose";

const userSchema = Mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isVerified: { type: Boolean, default: false },
    verifyToken: { type: String },
  },
  { timestamps: true }
);

const User = Mongoose.model("User", userSchema);

export default User;
