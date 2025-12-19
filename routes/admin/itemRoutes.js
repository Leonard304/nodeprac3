import express from 'express';
import Items from '../../models/Item.js';
import Apps from '../../models/Apps.js';

const router = express.Router();

router.post('/add', async (req, res) => {
    try {
        const { name, quantity, price, app } = req.body;
        if( !name || !quantity || !price || !app){
            res.status(400).json({ message: "All fields are required" });
        }
        const basedApp = await Apps.findById(app);
        if( !basedApp ){
            res.status(404).json({ message: "This App not found" });
        }
        const item = new Items({ name, quantity, price, app: basedApp._id });
        await item.save();
        res.status(201).json({ message: "Item successfully added"});

    }catch(error) {
        res.status(500).json({ message: "Server Error" });
    }
});
router.get('/show', async (req, res) => {
    try {
        const items = await Items.find();
        res.status(200).json(items);
    }catch(error) {
        res.status(500).json({ message: "Server Error" });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const item = await Items.findById(id);
        res.status(200).json(item);
    }catch(error) {
        res.status(500).json({ message: "Server Error" });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const item = await Items.findByIdAndUpdate(id);
        if(!item) {
            res.status(404).json({ message: "Item not found"});
        }
        const updatedItem = await Items.findById(id);
        res.status(200).json(updatedItem);
    }catch(error) {
        res.status(500).json({ message: "Server Error" });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const item = await Items.findByIdAndDelete(id);
        if(!item) {
            res.status(404).json({ message: "Item not found"});
        }
        res.status(200).json({ message: "Item delete successfully"})
    }catch(error) {
        res.status(500).json({ message: "Server Error"});
    }
});

export default router;