import express from 'express';
import Apps from '../../models/Apps.js';

const router = express.Router();

router.post('/add', async (req, res) => {
    try {
        const { name, company, type } = req.body;
        if( !name || !company || !type){
            res.status(400).json({ message: "All fields are required"});
        }
        const app = new Apps({ name, company, type });
        await app.save();
        res.status(201).json({ message: "App successfully added "});
    }catch(error) {
        res.status(500).json({ message: 'Server Error'});
    }
});
router.get('/show', async (req, res) => {
    try {
        const apps = await Apps.find();
        res.status(200).json(apps);
    }catch(error) {
        res.status(500).json({ message: "Server Error"});
    }
});
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const app = await Apps.findById(id);
        res.status(200).json(app);
    }catch(error) {
        res.status(500).json({ message: "Server Error"});
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const app = await Apps.findByIdAndUpdate(id, req.body, { new: true});

        if(!app){
            res.status(404).json({ message: "App not found"});
        }
        const updatedApp = await Apps.findById(id);
        res.status(200).json(updatedApp);
    }catch(error) {
        res.status(500).json({ message: "Server Error"});
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const app = await Apps.findByIdAndDelete(id)
        if(!app){
            res.status(404).json({ message: "App not found"});
        }
        res.status(200).json({ message: "App delete successfully" });
    }catch(error) {
        if(error.message.includes('Cannot delete app: posts exist')){
            res.status(400).json({ message: error.message })
        }
        res.status(500).json({ message: "Server Error"});
    }
});

export default router;