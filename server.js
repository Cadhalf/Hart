import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const usersDir = path.join(__dirname, 'users');

app.use(express.json());
app.use(express.static('./'));

// Create users directory if it doesn't exist
await fs.mkdir(usersDir, { recursive: true });

app.post('/api/users', async (req, res) => {
    const { name, username, email, bio } = req.body;

    if (!name || !username || !email) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const userFile = path.join(usersDir, `${username}.js`);

    try {
        // Check if file exists
        await fs.access(userFile);
        return res.status(400).json({ error: 'Username already exists' });
    } catch {
        // File doesn't exist, proceed
    }

    const userData = {
        name,
        username,
        email,
        bio,
        createdAt: new Date().toISOString()
    };

    const fileContent = `export const user = ${JSON.stringify(userData, null, 2)};`;

    try {
        await fs.writeFile(userFile, fileContent);
        res.json({ success: true, message: 'User created successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create user' });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});

