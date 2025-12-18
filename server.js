const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary Data Store (Array)
let notes = [
    { id: 1, title: "First Note", content: "This is a sample note." }
];

// 1. GET API - Fetch all notes
app.get('/api/notes', (req, res) => {
    res.json(notes);
});

// 2. POST API - Create a new note
app.post('/api/notes', (req, res) => {
    const newNote = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// --- DAY 4 TASKS START HERE ---

// 3. PUT API - Update an existing note
app.put('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;

    let noteFound = false;
    notes = notes.map(note => {
        if (note.id === parseInt(id)) {
            noteFound = true;
            return { ...note, title, content };
        }
        return note;
    });

    if (noteFound) {
        res.json({ message: "Note updated successfully!", updatedNotes: notes });
    } else {
        res.status(404).json({ message: "Note not found" });
    }
});

// 4. DELETE API - Remove a note
app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = notes.length;
    
    notes = notes.filter(note => note.id !== parseInt(id));

    if (notes.length < initialLength) {
        res.json({ message: "Note deleted successfully!", updatedNotes: notes });
    } else {
        res.status(404).json({ message: "Note not found" });
    }
});

// --- DAY 4 TASKS END HERE ---

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});