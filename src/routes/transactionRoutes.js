import {Router} from "express";
import {getTransactionByUser,sendTransaction} from "../controllers/transactionsController.js"
const router=Router();
router.post("/send",sendTransaction);
router.get("/history/:userId",getTransactionByUser);
export default router;
