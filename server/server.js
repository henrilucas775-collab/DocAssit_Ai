require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const ragController = require('./controllers/ragController');
const config = require('./config');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Multer config for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Routes
app.post('/api/upload', upload.array('files'), ragController.indexDocuments);
app.post('/api/chat', ragController.chat);
app.post('/api/reset', ragController.reset);
app.post('/api/delete-file', ragController.deleteFile);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
});
