import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import prisma from './lib/prisma.js';


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
}); 

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/menu', async (req, res, next) => {
  try {
    const menuItems = await prisma.menuItem.findMany({
      orderBy: [
        { category: 'asc' },
        { name: 'asc' },
      ],
    });

    res.json(menuItems.map((item) => ({
      ...item,
      price: Number(item.price),
      priceOptions: item.priceOptions ?? [],
    })));
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error('API error:', error);
  res.status(500).json({ message: 'Unable to load the menu.' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
