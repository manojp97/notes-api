import express from 'express';
const app = express();

app.use(express.json()); // JSON data read karne ke liye

const PORT = 5000;

let notes = [
  { id: 1, title: "First Note", content: "Hello Manoj" },
  { id: 2, title: "Introduction", content: "My name is Manoj." }
];

// console.log(notes);

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  const newNote = {
    id: notes.length + 1,
    title,
    content
  };

  notes.push(newNote);

  res.json({
    message: "Note added successfully",
    note: newNote
  });
});

app.put("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  note.title = title || note.title;
  note.content = content || note.content;

  res.json({
    message: "Note updated",
    note
  });
});

app.delete("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  notes = notes.filter(n => n.id !== id);

  res.json({
    message: "Note deleted"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});