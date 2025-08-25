
import { createWalletService } from "../services/walletService.js";
export async function createWallet(req, res, next) { 
   try {
    const userId = req.user.id; // assuming authMiddleware sets req.user

    const wallet = await createWalletService(userId);

    return res.status(201).json({
      success: true,
      wallet
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
 }
export async function getBalance(req, res, next) {  }
