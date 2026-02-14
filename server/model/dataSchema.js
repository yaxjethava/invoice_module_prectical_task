const mongoose = require("mongoose");

const schema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true
    },
    customerNumber: {
        type: String,
        required: true
    },
    grandTotal: {
        type: Number,
        required: true
    },
    gstAmount: {
        type: Number,
        required: true
    },
    gstPercentage: {
        type: Number,
        required: true
    },
    invoiceDate: {
        type: String,
        required: true
    },
    invoiceNumber: {
        type: String,
        required: true
    },
    items: {
        type: Array,
        required: true
    }
});

const dataSchema = mongoose.model("Invoice_module", schema)

module.exports = dataSchema