// src/services/walletService.js
import { ethers } from "ethers";
import { Prisma } from "../config/db.js"; // Prisma client
// src/services/walletService.js
import { Prisma } from "../config/db.js";

export async function getUserWalletsService(userId) {
  // Fetch all wallets for this user
  const wallets = await Prisma.wallet.findMany({
    where: { userId },
    select: {
      id: true,
      address: true,
      createdAt: true
      // Do NOT include privateKey here!
    },
  });

  return wallets;
}

export async function createWalletService(userId) {
  try {
    if (!userId) throw new Error("User ID is required");

    // 1️⃣ Create a random Ethereum wallet
    const wallet = ethers.Wallet.createRandom();
    console.log("Wallet created:", wallet.address);

    // 2️⃣ Save wallet in Prisma DB (store private key as plain text, DO NOT store mnemonic)
    const savedWallet = await Prisma.wallet.create({
      data: {
        address: wallet.address,
        privateKey: wallet.privateKey, // plain text
        userId
      }
    });

    // 3️⃣ Return wallet info (return mnemonic for the user, do NOT store it)
    return {
      address: savedWallet.address,
      mnemonic: wallet.mnemonic.phrase
    };
  } catch (err) {
    throw new Error("Failed to create wallet: " + err.message);
  }
}
