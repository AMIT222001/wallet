
import { sendTransactionService ,getTransactions} from "../services/transactionsService.js";
export async function sendTransaction(req,res,next){
 try {
    const userId = req.user.id; // assuming userId comes from auth middleware
    const { walletId, to, amount } = req.body;

    if (!walletId || !to || !amount) {
      return res.status(400).json({ error: "walletId, to, amount required" });
    }

    const transaction = await sendTransactionService(userId, walletId, to, amount);

    res.status(200).json({
      message: "Transaction initiated",
      transaction,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
export async function getTransactionByUser(req,res,next)
{
  try{
    const user= req.params.userId;
    console.log(user);
    const transaction=await getTransactions(user);
res.status(200).json({
  message:"success",
  transaction
})
  }catch(error)
  {
    res.status(500).json({ error: error.message });
  }
  
}