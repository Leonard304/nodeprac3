import express from 'express';
import Purchases from '../models/Purchase.js';
import Items from '../models/Item.js';

const router = express.Router();

router.post('/buy', async (req, res) => {
    try {
        const { userID, server, email, item, method } = req.body;
        if(!userID || !item || !method){
            res.status(400).json({ message: "This field must be required"});
        }
        const basedItem = await Items.findById(item);
        if(!basedItem){
            res.status(404).json({ message: "This Item not found"});
        }
        const purchase = new Purchases({ userID, server, email, item: basedItem , method});
        await purchase.save();
        res.status(201).json({ message: "Purchase Successfully" });
    }catch(error) {
        res.status(500).json({ message: "Server Error" });
    }
});

router.get('/show', async (req, res) => {
    try {
        const purchases = await Purchases.find().populate({ path: "item", populate: { path: "app"}});
        res.status(200).json(purchases);
    }catch(error) {
        res.status(500).json({ message: "Server Error" });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const id = req.params;
        const purchase = await Purchases.findById().populate({ path: "item", populate: { path: "app"}});
        res.status(200).json(purchase);
    }catch(error) {
        res.status(500).json({ message: "Server Error" });
    }
});

export default router;