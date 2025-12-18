import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/api/notes";

  // 1. Fetch Notes (READ)
  const fetchNotes = async () => {
    try {
      const response = await axios.get(API_URL);
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // 2. Add or Update Note (CREATE / UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      // Update logic
      try {
        await axios.put(`${API_URL}/${editId}`, { title, content });
        alert("Note updated successfully!");
        setEditId(null);
      } catch (error) {
        console.error("Error updating note:", error);
      }
    } else {
      // Create logic
      try {
        await axios.post(API_URL, { title, content });
        alert("Note added successfully!");
      } catch (error) {
        console.error("Error adding note:", error);
      }
    }
    setTitle("");
    setContent("");
    fetchNotes();
  };

  // 3. Delete Note (DELETE)
  const deleteNote = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        alert("Note deleted successfully!");
        fetchNotes();
      } catch (error) {
        console.error("Error deleting note:", error);
      }
    }
  };

  // 4. Set Note to Edit Mode
  const startEdit = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Day 4 - Notes App (CRUD)</h1>

      {/* Form for Add/Edit */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", width: "300px", padding: "8px" }}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", width: "300px", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>
          {editId ? "Update Note" : "Add Note"}
        </button>
        {editId && <button onClick={() => {setEditId(null); setTitle(""); setContent("");}} style={{marginLeft: "10px"}}>Cancel</button>}
      </form>

      {/* List of Notes */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {notes.map((note) => (
          <div key={note.id} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", width: "250px" }}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => startEdit(note)} style={{ marginRight: "10px", cursor: "pointer" }}>Edit</button>
            <button 
              onClick={() => deleteNote(note.id)} 
              style={{ backgroundColor: "red", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;