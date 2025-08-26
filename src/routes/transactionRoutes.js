import {Router} from "express";
import {getTransactionByUser,sendTransaction} from "../controllers/transactionsController.js"
import authMiddleware from "../middleware/authMiddleware.js";
const router=Router();
router.post("/send",authMiddleware,sendTransaction);
router.get("/history/:userId",getTransactionByUser);
export default router;
