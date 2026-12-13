import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true,
        trim: true
    },
    productCode: {
        type: String,
        required: true,
        unique: true
    },
    category: {
        type: String,
        required: true
    },
    sellingPrice: {
        type: Number,
        required: true,
        min: 0
    },
    purchasePrice: {
        type: Number,
        required: true,
        min: 0
    },
    gstRate: {
        type: Number,
        required: true,
        enum: [0, 5, 12, 18, 28]
    },
    stockQuantity: {
        type: Number,
        required: true,
        min: 0
    },
    unit: {
        type: String,
        default: "PCS"
    }
}, { timestamps: true });
const Product=mongoose.model("products",productSchema);

export default Product;