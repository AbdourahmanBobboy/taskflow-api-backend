const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow');

app.get('/api/ping', (req, res) => res.json({ message: 'Serveur TaskFlow operationnel' }));
app.use('/api/tasks', taskRoutes);

app.listen(5000, () => console.log('Serveur sur port 5000'));