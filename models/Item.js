import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    app: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Apps',
        required: true
    }
});

const Items = mongoose.model('Item', itemSchema);
export default Items;