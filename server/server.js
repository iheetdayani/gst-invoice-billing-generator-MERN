import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import Connectdb from "./config/db.js";
import productroutes from "./Routes/ProductRoutes.js";
import Billroutes from "./Routes/BillRoutes.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
Connectdb();
app.use("/api/products",productroutes);
app.use("/api/Invoices",Billroutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is Running on PORT:${PORT}`);
});