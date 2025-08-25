import express from "express";
import { createWallet, getBalance,showWallets } from "../controllers/walletController.js"; // make sure names match exports
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", authMiddleware,createWallet);           // POST /api/wallet/create
router.get("/show", authMiddleware,showWallets);           // POST /api/wallet/create
router.get("/balance/:address",authMiddleware, getBalance);   // GET /api/wallet/balance/:address

export default router;  // fixed typo from 'routaer' → 'router'
