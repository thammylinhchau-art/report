require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fami_report');

const Note = mongoose.model('Note', { content: String, date: { type: Date, default: Date.now } });

app.get('/api/notes', async (req, res) => res.json(await Note.find().sort({ date: -1 })));
app.post('/api/notes', async (req, res) => res.json(await new Note(req.body).save()));
app.delete('/api/notes/:id', async (req, res) => res.json(await Note.findByIdAndDelete(req.params.id)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));