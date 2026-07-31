const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const DocSchema = new mongoose.Schema({
    fullName: String,
    contact: String,
    docType: String,
    purok: String,
    purpose: String,
    status; { type: String, default: 'Pending'}
});

const Document = mongoose.model('Document', DocSchema);

app.post('/api/documents', async (req, res) => {
    try {
        const newDocument = new Document(req.body);
        await newDoc.save();
        res.status(201).json({message: "Request Received", id:: newDoc._id});
    } catch (error) {
        res.status(500).json({message: "Error creating document", error: error.message});
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
}
