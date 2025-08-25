import authService from "../services/authService.js";
import {z} from "zod";

export async function signup(req, res) {
  try {
    const { email, password } = req.body;
    const user = await authService.signup(email, password);
    res.status(201).json({ message: "User created", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);
    res.status(200).json({ message: "Login successful", user, token });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
