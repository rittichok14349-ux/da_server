const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    fname: {
      type: String,
      default: "",
    },

    lname: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["admin", "technician", "sales", "user"],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

// เข้ารหัส Password ก่อนบันทึก
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

// ตรวจสอบ Password
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);