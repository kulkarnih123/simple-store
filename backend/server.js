import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import { z } from 'zod';

const app = express();
app.use(cors());
app.use(express.json());

// Load product data from JSON (in-memory store)
const products = JSON.parse(readFileSync(new URL('./products.json', import.meta.url)));

app.get('/api/products', (req, res) => {
  res.json(products);
});

const orderSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  address: z.string().min(1, 'Address is required'),
  items: z
    .array(
      z.object({
        id: z.number(),
        name: z.string(),
        price: z.number(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, 'Cart cannot be empty'),
});

app.post('/api/orders', (req, res) => {
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: 'Validation failed',
      issues: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
  }

  // Simulate placing order
  const order = parsed.data;
  const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // eslint-disable-next-line no-console
  console.log('Order received:', { ...order, total });

  res.json({ message: 'Order placed successfully', total });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${PORT}`);
});

