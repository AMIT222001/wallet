import express from "express";
import { createWallet, getBalance } from "../controllers/walletController.js"; // make sure names match exports

const router = express.Router();

router.post("/create", createWallet);           // POST /api/wallet/create
router.get("/balance/:address", getBalance);   // GET /api/wallet/balance/:address

export default router;  // fixed typo from 'routaer' → 'router'
