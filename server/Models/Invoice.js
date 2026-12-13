import mongoose from "mongoose";
// Invoice Item Schema
const invoiceItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    productName: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    gstRate: {
        type: Number,
        required: true
    },

    taxableAmount: {
        type: Number,
        required: true
    },

    gstAmount: {
        type: Number,
        required: true
    },

    totalAmount: {
        type: Number,
        required: true
    }

}, { _id: false });


// Main Invoice Schema
const invoiceSchema = new mongoose.Schema({

    invoiceNumber: {
        type: String,
        required: true,
        unique: true
    },

    customerName: {
        type: String,
        required: true,
        trim: true
    },

    customerPhone: {
        type: String,
        required: true
    },

    customerGSTIN: {
        type: String,
        default: ""
    },

    customerState: {
        type: String,
        required: true
    },

    sellerState: {
        type: String,
        required: true
    },

    items: {
        type: [invoiceItemSchema],
        required: true
    },

    subtotal: {
        type: Number,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    taxableAmount: {
        type: Number,
        required: true
    },

    cgst: {
        type: Number,
        default: 0
    },

    sgst: {
        type: Number,
        default: 0
    },

    igst: {
        type: Number,
        default: 0
    },

    grandTotal: {
        type: Number,
        required: true
    },

    paymentStatus: {
        type: String,
        enum: ["Paid", "Pending", "Partial"],
        default: "Pending"
    }

}, { timestamps: true });

const Invoice=mongoose.model("invoices",invoiceSchema);

export default Invoice;
