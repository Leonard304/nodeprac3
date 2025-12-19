import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema({
    userID: {
        type: String,
        required: true
    },
    server: {
        type: String,
        required: false
    },
    email: {
        type: String,
        required: false
    },
    item: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Item',
        required: true
    },
    method: {
        type: String,
        required: true
    }
},{ timestamps: true });
const Purchases = mongoose.model('Purchase', purchaseSchema);
export default Purchases;