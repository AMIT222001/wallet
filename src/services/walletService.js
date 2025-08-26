// src/services/walletService.js
import { ethers } from "ethers";
import { Prisma } from "../config/db.js"; // Prisma client
import {provider}  from "../config/ethers.js";
// src/services/walletService.js


export async function getWalletBalanceService(userId, address) {
  if (!userId) throw new Error("User ID is required");
  if (!address) throw new Error("Wallet address is required");
console.log(userId);
console.log(address);
  // Verify wallet belongs to user
  const wallet = await Prisma.wallet.findFirst({
    where: { userId, address },
  });
console.log(wallet.address);
  if (!wallet) throw new Error("Wallet not found for this user");

  try {
  const balance = await provider.getBalance(wallet.address);
  console.log("Balance:", ethers.formatEther(balance));
  console.log(wallet.id);
  console.log(wallet.address);
  return {
    id: wallet.id,
    address: wallet.address,
    balance: ethers.formatEther(balance), // ETH balance as string
  };
  
} catch (err) {
  console.error("Error fetching balance:", err);
}

  
}

export async function showWalletsService(userId) {
  if (!userId) throw new Error("User ID is required");

  const wallets = await Prisma.wallet.findMany({
    where: { userId },
    select: {
      id: true,
      address: true,
      createdAt: true,
      // Do NOT include privateKey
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
        userId,
      },
    });

    // 3️⃣ Return wallet info (return mnemonic for the user, do NOT store it)
    return {
      address: savedWallet.address,
      mnemonic: wallet.mnemonic.phrase,
    };
  } catch (err) {
    throw new Error("Failed to create wallet: " + err.message);
  }
}
