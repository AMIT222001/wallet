import { provider } from "../config/ethers.js";
import { Prisma as prisma } from "../config/db.js";
import { ethers } from "ethers";

export async function sendTransactionService(userId, walletId, to, amount) {
  try {
    // 1. Find wallet and ensure it belongs to current user
    const walletRecord = await prisma.wallet.findFirst({
      where: { id: walletId, userId },
    });
    if (!ethers.isAddress(to)) {
      throw new Error("Invalid Ethereum address");
    }
    if (!walletRecord) throw new Error("Wallet not found or not owned by user");

    // 2. Create ethers wallet
    const wallet = new ethers.Wallet(walletRecord.privateKey, provider);

    // 3. Send transaction
    const tx = await wallet.sendTransaction({
      to,
      value: ethers.parseEther(amount.toString()),
    });

    // 4. Save transaction as pending
    const transaction = await prisma.transaction.create({
      data: {
        fromWalletId: walletRecord.id,
        userId,
        toAddress: to,
        amount: parseFloat(amount),
        txHash: tx.hash,
        status: "pending",
      },
    });

    // 5. Wait for confirmation
    const receipt = await tx.wait();

    // 6. Update transaction status
    const updatedTransaction = await prisma.transaction.update({
      where: { id: transaction.id },
      data: {
        status: receipt.status === 1 ? "confirmed" : "failed",
        gasUsed: Number(receipt.gasUsed),
      },
    });

    return updatedTransaction;
  } catch (error) {
    console.error("Transaction service error:", error);
    throw error;
  }
}

export async function getTransactions(userId) {
  try {
  console.log(userId);
  let id = parseInt(userId); // safer to avoid reassigning input directly
  const transactions = await prisma.transaction.findMany({
    where: { userId: id },
    orderBy: { createdAt: "desc" },
  });
  if(transactions)console.log("fetched successfully");
  return transactions; // will return [] if no records found
} catch (error) {
  console.error(error);
  throw error; // or handle as needed
}

}
