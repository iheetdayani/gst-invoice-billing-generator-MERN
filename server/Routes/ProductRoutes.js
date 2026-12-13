import { createProduct,Deleteproduct,GetAllproducts,GetAllproductsById,Updateproduct } from "../controller/productController.js";
import express from "express";
const router=express.Router();

router.get("/",GetAllproducts);
router.post("/",createProduct);
router.delete("/:id",Deleteproduct);
router.put("/:id",Updateproduct);
router.get("/:id",GetAllproductsById);

export default router;