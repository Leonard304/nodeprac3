import mongoose from "mongoose";
import Items from "./Item.js";

const appSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    }
});

appSchema.pre('remove', async function(next) {
    const appId = this._id;
    const existingPost = await Items.findById(appId);
    if(existingPost){
        return next(new Error('Cannot delete app: posts exist'))
    }
    next();
})

const Apps = mongoose.model('Apps', appSchema);
export default Apps;
