import express from 'express';
import 'dotenv/config';
import { connectDB } from './lib/db.js';
import itemRoutes from './routes/admin/itemRoutes.js';
import appRoutes from './routes/admin/appRoutes.js';
import purchaseRoutes from './routes/purchaseRoutes.js';

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/items', itemRoutes);
app.use('/api/apps', appRoutes);
app.use('/api/purchases', purchaseRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
});

