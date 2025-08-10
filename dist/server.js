import 'dotenv/config'; // Load environment variables from .env file
import express from 'express';
import { getItems, createItem, getItemById } from './src/server/api.js';
import connectToDatabase from './src/server/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const app = express();
app.use(express.json());
app.get('/api/items', async (req, res) => {
    try {
        const items = await getItems();
        res.json(items);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching items' });
    }
});
app.post('/api/items', async (req, res) => {
    try {
        const newItem = req.body;
        const itemId = await createItem(newItem);
        res.status(201).json({ id: itemId });
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating item' });
    }
});
app.get('/api/items/:id', async (req, res) => {
    try {
        const item = await getItemById(req.params.id);
        if (item) {
            res.json(item);
        }
        else {
            res.status(404).json({ message: 'Item not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching item' });
    }
});
app.post('/api/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const db = await connectToDatabase();
        const existingUser = await db.collection('users').findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const password_hash = await bcrypt.hash(password, 10);
        const newUser = { username, email, password_hash };
        const result = await db.collection('users').insertOne(newUser);
        res.status(201).json({ id: result.insertedId });
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating user' });
    }
});
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const db = await connectToDatabase();
        const user = await db.collection('users').findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        if (!process.env.JWT_SECRET) {
            return res.status(500).json({ message: 'JWT secret not configured' });
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    }
    catch (error) {
        res.status(500).json({ message: 'Error logging in' });
    }
});
const port = 3001; // Different from the Vite dev server port
app.listen(port, () => {
    console.log(`API server listening on http://localhost:${port}`);
});
