import jwt from "jsonwebtoken";
import {ENV} from "../config/env.js";
import { email } from "zod";



export default function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer "))
    return res.status(401).json({ error: "Unauthorized" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    req.user = {
      id:decoded.id||decoded.userId,
      email:decoded.email
    }; // { userId, email }
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
}
