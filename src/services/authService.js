import { Prisma } from "../config/db.js";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";
import { login, signup } from "../controllers/authController.js";
const authService = {
  signup: async (email, password) => {
    const existingUser = await Prisma.user.findUnique({ where: { email } });
    if (existingUser) throw new Error("user already exists");
    const hashedpassword = await argon2.hash(password);
    const user = await Prisma.user.create({
      data: { email, password: hashedpassword },
    });
    return { id: user.id, email: user.email };
  },
  login: async (email, password) => {
    const user = await Prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("Invalid credentials");
    const valid = await argon2.verify(user.password, password);
    if (!valid) throw new Error("Invalid credentials");
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      ENV.JWT_SECRET,
      { expiresIn: "1h" }
    );
    return { user: { id: user.id, email: user.email }, token };
  },
};
export default authService;
