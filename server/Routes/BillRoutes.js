import { createinvoice,Deleteinvoice,GetAllinvoice,GetAllinvoiceById} from "../controller/invoicecontroller.js";
import express from "express";
const router=express.Router();

router.get("/",GetAllinvoice);
router.post("/",createinvoice);
router.delete("/:id",Deleteinvoice);
router.get("/:id",GetAllinvoiceById);

export default router;