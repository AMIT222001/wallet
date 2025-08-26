
import { createWalletService } from "../services/walletService.js";
import { showWalletsService,getWalletBalanceService } from "../services/walletService.js";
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
 // src/controllers/walletController.js


export async function showWallets(req, res, next) {
  try {
    const userId = req.user.id; // set by authMiddleware
    const wallets = await showWalletsService(userId);

    return res.status(200).json({
      success: true,
      wallets
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
}

export async function getBalance(req, res, next) { 
    try {
    const userId = req.user.id; // set by authMiddleware
    const {address} = req.params
const balance=await getWalletBalanceService(userId,address);
console.log(balance);
    return res.status(200).json({
      success: true,
      balance:balance
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
 }
